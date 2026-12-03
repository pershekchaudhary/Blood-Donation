<?php

namespace Tests\Feature;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class DonorDashboardTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();

        $this->withoutVite();
    }

    private function donor(array $attrs = []): User
    {
        return User::factory()->create(array_merge([
            'role' => User::ROLE_DONOR,
            'blood_group' => 'O+',
            'city' => 'Itahari',
            'is_available' => true,
            'last_donated_at' => '2026-09-01',
        ], $attrs));
    }

    public function test_donor_dashboard_shows_dynamic_donation_fields(): void
    {
        $donor = $this->donor();

        $this->actingAs($donor)
            ->get(route('donor.dashboard'))
            ->assertOk()
            ->assertInertia(fn ($page) => $page
                ->component('Donor/Dashboard')
                ->where('bloodGroup', 'O+')
                ->where('lastDonationDisplay', '01 Sep 2026')
                ->where('nextEligibleDisplay', 'Eligible now')
                ->where('isAvailable', true));
    }

    public function test_next_eligible_date_is_90_days_after_last_donation(): void
    {
        $donor = $this->donor(['last_donated_at' => now()->subDays(10)->toDateString()]);

        $expected = $donor->nextEligibleAt()->format('d M Y');

        $this->actingAs($donor)
            ->get(route('donor.dashboard'))
            ->assertInertia(fn ($page) => $page
                ->where('nextEligibleDisplay', $expected)
                ->where('lastDonationDisplay', $donor->last_donated_at->format('d M Y')));
    }

    public function test_donor_can_toggle_availability(): void
    {
        $donor = $this->donor(['is_available' => true]);

        $this->actingAs($donor)
            ->patch(route('donor.availability.update'), ['is_available' => false])
            ->assertRedirect();

        $this->assertFalse($donor->fresh()->is_available);
    }

    public function test_never_donated_shows_eligible_now(): void
    {
        $donor = $this->donor(['last_donated_at' => null]);

        $this->actingAs($donor)
            ->get(route('donor.dashboard'))
            ->assertInertia(fn ($page) => $page
                ->where('lastDonationDisplay', '—')
                ->where('nextEligibleDisplay', 'Eligible now'));
    }

    public function test_placeholder_pages_are_donor_only(): void
    {
        $donor = $this->donor();
        $requester = User::factory()->create(['role' => User::ROLE_REQUESTER]);

        $this->actingAs($donor)
            ->get(route('donor.search'))
            ->assertOk()
            ->assertInertia(fn ($page) => $page
                ->component('Donor/Placeholder')
                ->where('message', 'Welcome to Search donors page'));

        $this->actingAs($donor)
            ->get(route('donor.requests'))
            ->assertOk()
            ->assertInertia(fn ($page) => $page
                ->component('Donor/Placeholder')
                ->where('message', 'Welcome to My request page'));

        $this->actingAs($requester)->get(route('donor.search'))->assertRedirect(route('dashboard'));
        $this->actingAs($requester)->patch(route('donor.availability.update'), [
            'is_available' => false,
        ])->assertRedirect(route('dashboard'));
    }
}
