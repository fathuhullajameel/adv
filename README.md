# Citizen Portal

A comprehensive PHP-based citizen services application built with **Laravel**, **Inertia.js**, and **React**.

## Features
- **Modern Material Dashboard UI:** Built with Tailwind CSS for a professional look.
- **Service Categories:**
  - Public Works & Utilities (Road work permissions, Utility installations).
  - DNR Services (National ID cards, Birth/Death/Marriage certificates).
  - Emergency & Special Requests.
- **Workflow Management System:**
  - Submission -> Moderator Review (Request Correction) -> Payment -> Supervisor Approval.
- **Advanced Authentication:** Integrated with **Clerk** for robust, third-party authentication.
- **Role-Based Access Control:** Distinct interfaces for Citizens, Moderators, Supervisors, and Admins.
- **Simulated Payment:** Integrated workflow with BML payment simulation.

## Setup
1. `composer install`
2. `npm install`
3. `npm run build`
4. Configure Clerk keys in `.env`.
5. `php artisan migrate`

## Tech Stack
- Backend: Laravel 11
- Frontend: React + Inertia.js
- Styling: Tailwind CSS
- Auth: Clerk
