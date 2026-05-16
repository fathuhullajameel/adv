<?php

namespace App\Http\Controllers;

use App\Models\Application;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Support\Facades\Storage;
use App\Models\Attachment;

class ApplicationController extends Controller
{
    public function index(Request $request)
    {
        $clerkUserId = $request->header('X-Clerk-User-Id');
        $applications = Application::where('clerk_user_id', $clerkUserId)->latest()->get();

        return Inertia::render('Applications/Index', [
            'applications' => $applications
        ]);
    }

    public function create()
    {
        return Inertia::render('Applications/Create');
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'service_type' => 'required|string',
            'form_data' => 'required|array',
            'attachments.*' => 'nullable|file|max:10240', // 10MB limit
        ]);

        $clerkUserId = $request->header('X-Clerk-User-Id');

        $application = Application::create([
            'clerk_user_id' => $clerkUserId,
            'service_type' => $validated['service_type'],
            'form_data' => $validated['form_data'],
            'status' => 'submitted',
        ]);

        if ($request->hasFile('attachments')) {
            foreach ($request->file('attachments') as $file) {
                $path = $file->store('attachments');
                Attachment::create([
                    'application_id' => $application->id,
                    'file_path' => $path,
                    'file_name' => $file->getClientOriginalName(),
                    'file_type' => $file->getClientMimeType(),
                ]);
            }
        }

        return redirect()->route('applications.index')->with('success', 'Application submitted successfully.');
    }

    public function show(Application $application)
    {
        $application->load('attachments', 'payment');
        return Inertia::render('Applications/Show', [
            'application' => $application
        ]);
    }

    public function edit(Application $application)
    {
        // Only allow edit if status is pending_correction
        if ($application->status !== 'pending_correction') {
             return redirect()->route('applications.show', $application)->with('error', 'This application cannot be edited at this time.');
        }

        return Inertia::render('Applications/Edit', [
            'application' => $application
        ]);
    }

    public function update(Request $request, Application $application)
    {
        if ($application->status !== 'pending_correction') {
            return redirect()->route('applications.show', $application)->with('error', 'This application cannot be updated.');
        }

        $validated = $request->validate([
            'form_data' => 'required|array',
        ]);

        $application->update([
            'form_data' => $validated['form_data'],
            'status' => 'submitted', // Reset to submitted for re-review
        ]);

        return redirect()->route('applications.show', $application)->with('success', 'Application updated and resubmitted.');
    }
}
