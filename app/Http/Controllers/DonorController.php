<?php

namespace App\Http\Controllers;

use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class DonorController extends Controller
{
    public function dashboard(Request $request): Response
    {
        $user = $request->user();
        $nextEligible = $user->nextEligibleAt();

        return Inertia::render('Donor/Dashboard', [
            'bloodGroup' => $user->blood_group,
            'lastDonationDisplay' => $user->last_donated_at?->format('d M Y') ?? '—',
            'nextEligibleDisplay' => $user->isEligibleToDonate()
                ? 'Eligible now'
                : $nextEligible->format('d M Y'),
            'isAvailable' => (bool) $user->is_available,
            'requests' => [
                [
                    'id' => 1,
                    'blood' => $user->blood_group ?: 'O+',
                    'hospital' => 'Itahari City Hospital',
                    'urgency' => 'Urgent',
                ],
            ],
            'history' => [
                [
                    'id' => 1,
                    'date' => '12 Sep 2026',
                    'hospital' => 'Itahari City Hospital',
                    'status' => 'Completed',
                ],
            ],
        ]);
    }

    public function searchDonors(): Response
    {
        return Inertia::render('Donor/Placeholder', [
            'title' => 'Search Donors',
            'message' => 'Welcome to Search donors page',
        ]);
    }

    public function myRequests(): Response
    {
        return Inertia::render('Donor/Placeholder', [
            'title' => 'My Requests',
            'message' => 'Welcome to My request page',
        ]);
    }

    public function updateAvailability(Request $request): RedirectResponse
    {
        $data = $request->validate([
            'is_available' => ['required', 'boolean'],
        ]);

        $request->user()->update([
            'is_available' => $data['is_available'],
        ]);

        return back();
    }
}
