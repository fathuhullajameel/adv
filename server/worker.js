import { Worker } from 'bullmq';
import axios from 'axios';
import Redis from 'ioredis';

// Redis connection
const redis = new Redis({
  host: process.env.REDIS_HOST || 'localhost',
  port: process.env.REDIS_PORT || 6379,
  db: process.env.REDIS_DB || 0,
});

// Cost Calculation Function
const calculateCost = (baseCost) => {
  // Business Logic: 70% profit margin target after 3.5% BML tax
  // Formula: Final Price = BaseCost / (1 - 0.035) / 0.7
  // Ensures: 1 MVR = 1 Credit, with 70% margin and 3.5% tax deduction
  const afterTax = baseCost / (1 - 0.035); // Add back 3.5% tax
  const withMargin = afterTax / 0.7; // Ensure 70% margin
  return parseFloat(withMargin.toFixed(4));
};

// AI Service Router
const generateAIImage = async (prompt, tier, imageUrl) => {
  try {
    if (tier === 'standard') {
      // Together AI - SDXL
      return await callTogetherAI(prompt, imageUrl);
    } else if (tier === 'premium') {
      // Fal.ai - FLUX.1 Dev
      return await callFalAI(prompt, imageUrl);
    } else {
      throw new Error(`Unknown tier: ${tier}`);
    }
  } catch (error) {
    console.error(`AI Generation failed for tier ${tier}:`, error.message);
    throw new Error(`AI generation failed: ${error.message}`);
  }
};

// Together AI Integration (SDXL)
const callTogetherAI = async (prompt, imageUrl) => {
  const response = await axios.post('https://api.together.xyz/inference', {
    model: 'stabilityai/stable-diffusion-xl-base-1.0',
    prompt: prompt,
    image_url: imageUrl || null,
    negative_prompt: 'blur, distortion, low quality',
    steps: 30,
    height: 1024,
    width: 1024,
  }, {
    headers: {
      'Authorization': `Bearer ${process.env.TOGETHER_AI_KEY}`,
      'Content-Type': 'application/json',
    },
  });

  if (!response.data || !response.data.output) {
    throw new Error('Invalid response from Together AI');
  }

  return {
    imageUrl: response.data.output.choices[0].image_url,
    provider: 'together-ai',
    model: 'sdxl',
    cost: calculateCost(0.02), // SDXL base cost ~$0.02
  };
};

// Fal.ai Integration (FLUX.1 Dev)
const callFalAI = async (prompt, imageUrl) => {
  const response = await axios.post('https://api.fal.ai/v1/flux-dev', {
    prompt: prompt,
    image_url: imageUrl || null,
    num_inference_steps: 28,
    strength: 0.9,
    guidance_scale: 7.5,
  }, {
    headers: {
      'Authorization': `Key ${process.env.FAL_AI_KEY}`,
      'Content-Type': 'application/json',
    },
  });

  if (!response.data || !response.data.images) {
    throw new Error('Invalid response from Fal.ai');
  }

  return {
    imageUrl: response.data.images[0].url,
    provider: 'fal-ai',
    model: 'flux-dev',
    cost: calculateCost(0.05), // FLUX.1 Dev base cost ~$0.05
  };
};

// BullMQ Worker
const worker = new Worker('ad-generation', async (job) => {
  console.log(`[Job ${job.id}] Processing ad-generation for user ${job.data.userId}`);
  
  const { userId, productImage, prompt, tier, batchId } = job.data;

  try {
    // Update job progress
    await job.updateProgress(10);

    // Validate tier
    if (!['standard', 'premium'].includes(tier)) {
      throw new Error(`Invalid tier: ${tier}`);
    }

    // Generate AI image based on tier
    await job.updateProgress(30);
    const aiResult = await generateAIImage(prompt, tier, productImage);
    await job.updateProgress(70);

    // Store result in Redis with TTL (24 hours)
    const resultKey = `ad-generation:${job.id}:${batchId}`;
    await redis.setex(
      resultKey,
      86400, // 24 hours
      JSON.stringify({
        jobId: job.id,
        batchId: batchId,
        userId: userId,
        imageUrl: aiResult.imageUrl,
        provider: aiResult.provider,
        model: aiResult.model,
        cost: aiResult.cost,
        tier: tier,
        generatedAt: new Date().toISOString(),
        status: 'completed',
      })
    );

    await job.updateProgress(100);

    console.log(`[Job ${job.id}] Completed successfully. Cost: ${aiResult.cost} MVR`);

    return {
      success: true,
      imageUrl: aiResult.imageUrl,
      cost: aiResult.cost,
      provider: aiResult.provider,
    };
  } catch (error) {
    console.error(`[Job ${job.id}] Failed:`, error.message);
    
    // Store failure in Redis
    const failureKey = `ad-generation:${job.id}:${job.data.batchId}`;
    await redis.setex(
      failureKey,
      86400,
      JSON.stringify({
        jobId: job.id,
        batchId: job.data.batchId,
        userId: userId,
        status: 'failed',
        error: error.message,
        failedAt: new Date().toISOString(),
      })
    );

    throw error;
  }
}, {
  connection: redis,
  concurrency: 5, // Process 5 jobs in parallel
});

// Worker event handlers
worker.on('completed', (job) => {
  console.log(`✅ Job ${job.id} completed`);
});

worker.on('failed', (job, err) => {
  console.error(`❌ Job ${job.id} failed: ${err.message}`);
});

worker.on('error', (err) => {
  console.error(`Worker error:`, err);
});

// Graceful shutdown
process.on('SIGTERM', async () => {
  console.log('Shutting down worker...');
  await worker.close();
  await redis.quit();
  process.exit(0);
});

export default worker;
