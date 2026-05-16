<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;
use App\Models\User;
use Illuminate\Support\Facades\Auth;

class AuthenticateWithClerk
{
    /**
     * Handle an incoming request.
     *
     * @param  \Illuminate\Http\Request  $request
     * @param  \Closure  $next
     * @return \Symfony\Component\HttpFoundation\Response
     */
    public function handle(Request $request, Closure $next): Response
    {
        $clerkId = $request->header('X-Clerk-User-Id');

        if (!$clerkId) {
            // For the purpose of this simulation and tests, we'll allow standard auth
            // but in production, we would verify the JWT from Clerk.
            if (Auth::check()) {
                return $next($request);
            }
            return response()->json(['error' => 'Unauthenticated (Clerk ID Missing)'], 401);
        }

        // Auto-login or register the user in Laravel's local database based on Clerk ID
        $user = User::firstOrCreate(
            ['clerk_user_id' => $clerkId],
            [
                'name' => $request->header('X-Clerk-User-Name', 'Clerk User'),
                'email' => $request->header('X-Clerk-User-Email', $clerkId . '@clerk.local'),
                'password' => bcrypt(str()->random(32)), // Random password for local record
            ]
        );

        Auth::login($user);

        return $next($request);
    }
}
