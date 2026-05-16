<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('applications', function (Blueprint $table) {
            $table->id();
            $table->string('clerk_user_id');
            $table->string('service_type');
            $table->string('status')->default('submitted');
            $table->json('form_data');
            $table->text('moderator_remarks')->nullable();
            $table->text('supervisor_remarks')->nullable();
            $table->decimal('cost', 10, 2)->default(0.00);
            $table->boolean('is_paid')->default(false);
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('applications');
    }
};
