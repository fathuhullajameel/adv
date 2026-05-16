<?php

namespace App\Http\Controllers;

use App\Models\Application;
use Illuminate\Http\Request;
use Inertia\Inertia;

class AdminController extends Controller
{
    public function index()
    {
        $applications = Application::latest()->get();
        return Inertia::render('Admin/Dashboard', [
            'applications' => $applications
        ]);
    }

    public function show(Application $application)
    {
        $application->load('attachments', 'payment');
        return Inertia::render('Admin/ApplicationDetails', [
            'application' => $application
        ]);
    }

    public function review(Request $request, Application $application)
    {
        $validated = $request->validate([
            'status' => 'required|in:under_review,pending_correction,pending_approval,rejected',
            'moderator_remarks' => 'nullable|string',
            'cost' => 'nullable|numeric|min:0',
        ]);

        $application->update($validated);

        return redirect()->back()->with('success', 'Application status updated.');
    }

    public function approve(Request $request, Application $application)
    {
        // Only supervisors or admins can approve
        $validated = $request->validate([
            'status' => 'required|in:approved,rejected',
            'supervisor_remarks' => 'nullable|string',
        ]);

        $application->update($validated);

        return redirect()->back()->with('success', 'Final decision recorded.');
    }
}
