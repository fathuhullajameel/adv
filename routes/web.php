<?php

use App\Http\Controllers\ApplicationController;
use App\Http\Controllers\AdminController;
use App\Http\Controllers\PaymentController;
use App\Http\Controllers\ProfileController;
use Illuminate\Foundation\Application;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', function () {
    return Inertia::render('Welcome', [
        'canLogin' => Route::has('login'),
        'canRegister' => Route::has('register'),
        'laravelVersion' => Application::VERSION,
        'phpVersion' => PHP_VERSION,
    ]);
});

Route::middleware(['clerk'])->group(function () {
    Route::get('/dashboard', function () {
        return Inertia::render('Dashboard');
    })->name('dashboard');

    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');

    // Citizen Routes
    Route::get('/services', function () {
        return Inertia::render('Services');
    })->name('services');

    Route::resource('applications', ApplicationController::class);
    Route::post('applications/{application}/pay', [PaymentController::class, 'store'])->name('applications.pay');

    // Admin/Staff Routes (Moderator, Supervisor, Admin)
    Route::prefix('admin')->name('admin.')->middleware(['role:admin|moderator|supervisor'])->group(function () {
        Route::get('/', [AdminController::class, 'index'])->name('dashboard');
        Route::get('/applications/{application}', [AdminController::class, 'show'])->name('applications.show');

        // Specific Moderator actions
        Route::patch('/applications/{application}/review', [AdminController::class, 'review'])
            ->middleware('role:admin|moderator')
            ->name('applications.review');

        // Specific Supervisor actions
        Route::patch('/applications/{application}/approve', [AdminController::class, 'approve'])
            ->middleware('role:admin|supervisor')
            ->name('applications.approve');
    });
});
