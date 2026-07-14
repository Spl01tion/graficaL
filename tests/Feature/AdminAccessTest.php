<?php

use App\Models\User;
use Inertia\Testing\AssertableInertia;

test('a guest is sent to the login page', function (string $route) {
    $this->get(route($route))->assertRedirect(route('login'));
})->with([
    'admin.dashboard',
    'admin.products.index',
    'admin.orders.index',
    'admin.settings',
]);

test('a customer is forbidden from the admin panel', function (string $route) {
    $this->actingAs(User::factory()->create())
        ->get(route($route))
        ->assertForbidden();
})->with([
    'admin.dashboard',
    'admin.products.index',
    'admin.categories.index',
    'admin.brands.index',
    'admin.orders.index',
    'admin.sliders.index',
    'admin.coupons.index',
    'admin.users.index',
    'admin.settings',
]);

test('an admin can open every admin page', function (string $route, string $component) {
    $this->actingAs(User::factory()->admin()->create())
        ->get(route($route))
        ->assertOk()
        ->assertInertia(fn (AssertableInertia $page) => $page->component($component));
})->with([
    ['admin.dashboard', 'admin/dashboard'],
    ['admin.products.index', 'admin/products'],
    ['admin.categories.index', 'admin/categories'],
    ['admin.brands.index', 'admin/brands'],
    ['admin.orders.index', 'admin/orders'],
    ['admin.sliders.index', 'admin/sliders'],
    ['admin.coupons.index', 'admin/coupons'],
    ['admin.users.index', 'admin/users'],
    ['admin.settings', 'admin/settings'],
]);
