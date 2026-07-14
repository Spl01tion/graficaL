<?php

use App\Models\User;
use Illuminate\Support\Facades\Hash;

test('a visitor can register and is logged in', function () {
    $this->post(route('register.store'), [
        'name' => 'Ana Cossa',
        'email' => 'ana@exemplo.com',
        'phone' => '+258 84 000 0000',
        'password' => 'password123',
        'password_confirmation' => 'password123',
    ])->assertRedirect(route('home'));

    $user = User::query()->where('email', 'ana@exemplo.com')->firstOrFail();

    expect($user->is_admin)->toBeFalse()
        ->and(Hash::check('password123', $user->password))->toBeTrue();

    $this->assertAuthenticatedAs($user);
});

test('registering requires a confirmed password of at least eight characters', function () {
    $this->post(route('register.store'), [
        'name' => 'Ana Cossa',
        'email' => 'ana@exemplo.com',
        'password' => 'curta',
        'password_confirmation' => 'outra',
    ])->assertSessionHasErrors('password');

    $this->assertGuest();
});

test('a customer logging in lands on the home page', function () {
    $user = User::factory()->create(['password' => 'password']);

    $this->post(route('login.store'), ['email' => $user->email, 'password' => 'password'])
        ->assertRedirect(route('home'));

    $this->assertAuthenticatedAs($user);
});

test('an admin logging in lands on the admin dashboard', function () {
    $admin = User::factory()->admin()->create(['password' => 'password']);

    $this->post(route('login.store'), ['email' => $admin->email, 'password' => 'password'])
        ->assertRedirect(route('admin.dashboard'));
});

test('logging in with the wrong password fails', function () {
    $user = User::factory()->create(['password' => 'password']);

    $this->post(route('login.store'), ['email' => $user->email, 'password' => 'errada'])
        ->assertSessionHasErrors('email');

    $this->assertGuest();
});

test('a user can log out', function () {
    $user = User::factory()->create();

    $this->actingAs($user)->post(route('logout'))->assertRedirect(route('home'));

    $this->assertGuest();
});
