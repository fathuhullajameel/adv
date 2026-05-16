<?php

namespace App\Http\Controllers;

use App\Models\Application;
use App\Models\Payment;
use Illuminate\Http\Request;
use Illuminate\Support\Str;

class PaymentController extends Controller
{
    public function store(Request $request, Application $application)
    {
        if ($application->status !== 'approved' || $application->is_paid) {
             return redirect()->back()->with('error', 'Payment not required or already paid.');
        }

        // Simulate BML Payment process
        $transactionId = 'SIM-' . strtoupper(Str::random(10));

        Payment::create([
            'application_id' => $application->id,
            'transaction_id' => $transactionId,
            'amount' => $application->cost,
            'status' => 'completed',
            'payment_method' => 'bml_simulated',
        ]);

        $application->update([
            'is_paid' => true,
            'status' => 'completed',
        ]);

        return redirect()->back()->with('success', 'Payment successful. Your application is now complete.');
    }
}
