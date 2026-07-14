<?php

use App\Models\Product;
use App\Models\User;
use App\Models\Wishlist;
use Inertia\Testing\AssertableInertia;

test('a guest cannot open the wishlist', function () {
    $this->get(route('wishlist'))->assertRedirect(route('login'));
});

test('a user sees their own wishlist', function () {
    $user = User::factory()->create();
    $product = Product::factory()->create(['name' => 'Stickers Vinil']);
    Wishlist::factory()->create(['user_id' => $user->id, 'product_id' => $product->id]);
    Wishlist::factory()->create();

    $this->actingAs($user)->get(route('wishlist'))
        ->assertOk()
        ->assertInertia(fn (AssertableInertia $page) => $page
            ->component('shop/wishlist')
            ->has('items', 1)
            ->where('items.0.product.name', 'Stickers Vinil')
        );
});

test('toggling adds a product to the wishlist and then removes it', function () {
    $user = User::factory()->create();
    $product = Product::factory()->create();

    $this->actingAs($user)
        ->post(route('wishlist.toggle'), ['product_id' => $product->id])
        ->assertRedirect();

    expect(Wishlist::query()->where('user_id', $user->id)->count())->toBe(1);

    $this->actingAs($user)
        ->post(route('wishlist.toggle'), ['product_id' => $product->id])
        ->assertRedirect();

    expect(Wishlist::query()->where('user_id', $user->id)->count())->toBe(0);
});

test('the shared wishlist count reflects the current user', function () {
    $user = User::factory()->create();
    Wishlist::factory()->count(2)->create(['user_id' => $user->id]);

    $this->actingAs($user)->get(route('home'))
        ->assertInertia(fn (AssertableInertia $page) => $page->where('wishlistCount', 2));
});

test('a guest cannot toggle the wishlist', function () {
    $product = Product::factory()->create();

    $this->post(route('wishlist.toggle'), ['product_id' => $product->id])
        ->assertRedirect(route('login'));

    expect(Wishlist::query()->count())->toBe(0);
});
