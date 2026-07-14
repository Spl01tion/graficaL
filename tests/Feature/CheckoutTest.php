<?php

use App\Models\Coupon;
use App\Models\Order;
use App\Models\Product;
use App\Models\User;
use Inertia\Testing\AssertableInertia;

test('placing an order stores the order with its items', function () {
    $product = Product::factory()->create(['price' => 500, 'sale_price' => null, 'sold_count' => 0]);

    $this->post(route('checkout.store'), [
        'customer_name' => 'Ana Cossa',
        'customer_email' => 'ana@exemplo.com',
        'customer_phone' => '+258 84 000 0000',
        'payment_method' => 'mpesa',
        'items' => [['id' => $product->id, 'qty' => 3]],
    ])->assertOk()->assertInertia(fn (AssertableInertia $page) => $page->component('shop/order-success'));

    $order = Order::query()->firstOrFail();

    expect($order->customer_name)->toBe('Ana Cossa')
        ->and($order->subtotal)->toBe(1500.0)
        ->and($order->discount)->toBe(0.0)
        ->and($order->total)->toBe(1500.0)
        ->and($order->status)->toBe('pendente')
        ->and($order->items)->toHaveCount(1)
        ->and($order->items->first()->qty)->toBe(3)
        ->and($order->items->first()->price)->toBe(500.0);

    expect($product->fresh()->sold_count)->toBe(3);
});

test('an order is priced from the sale price, not the client-sent price', function () {
    $product = Product::factory()->create(['price' => 1000, 'sale_price' => 400]);

    $this->post(route('checkout.store'), [
        'customer_name' => 'Ana Cossa',
        'customer_email' => 'ana@exemplo.com',
        'customer_phone' => '840000000',
        'payment_method' => 'mpesa',
        'items' => [['id' => $product->id, 'qty' => 2]],
    ])->assertOk();

    expect(Order::query()->firstOrFail()->total)->toBe(800.0);
});

test('a percentage coupon is applied to the order', function () {
    $product = Product::factory()->create(['price' => 2000, 'sale_price' => null]);
    $coupon = Coupon::factory()->create(['code' => 'BEMVINDO10', 'type' => 'percent', 'value' => 10, 'min_total' => 1000]);

    $this->post(route('checkout.store'), [
        'customer_name' => 'Ana Cossa',
        'customer_email' => 'ana@exemplo.com',
        'customer_phone' => '840000000',
        'payment_method' => 'mpesa',
        'coupon_code' => 'bemvindo10',
        'items' => [['id' => $product->id, 'qty' => 1]],
    ])->assertOk();

    $order = Order::query()->firstOrFail();

    expect($order->discount)->toBe(200.0)
        ->and($order->total)->toBe(1800.0)
        ->and($order->coupon_id)->toBe($coupon->id)
        ->and($coupon->fresh()->used)->toBe(1);
});

test('an invalid coupon is ignored instead of failing the order', function () {
    $product = Product::factory()->create(['price' => 2000, 'sale_price' => null]);
    Coupon::factory()->expired()->create(['code' => 'EXPIRADO']);

    $this->post(route('checkout.store'), [
        'customer_name' => 'Ana Cossa',
        'customer_email' => 'ana@exemplo.com',
        'customer_phone' => '840000000',
        'payment_method' => 'mpesa',
        'coupon_code' => 'EXPIRADO',
        'items' => [['id' => $product->id, 'qty' => 1]],
    ])->assertOk();

    $order = Order::query()->firstOrFail();

    expect($order->discount)->toBe(0.0)
        ->and($order->total)->toBe(2000.0)
        ->and($order->coupon_id)->toBeNull();
});

test('an order placed while logged in belongs to that user', function () {
    $user = User::factory()->create();
    $product = Product::factory()->create();

    $this->actingAs($user)->post(route('checkout.store'), [
        'customer_name' => 'Ana Cossa',
        'customer_email' => 'ana@exemplo.com',
        'customer_phone' => '840000000',
        'payment_method' => 'mpesa',
        'items' => [['id' => $product->id, 'qty' => 1]],
    ])->assertOk();

    expect(Order::query()->firstOrFail()->user_id)->toBe($user->id);
});

test('an order requires contact details, a payment method and at least one item', function () {
    $this->post(route('checkout.store'), [])
        ->assertSessionHasErrors(['customer_name', 'customer_email', 'customer_phone', 'payment_method', 'items']);

    expect(Order::query()->count())->toBe(0);
});

test('the coupon endpoint reports a valid coupon with its discount', function () {
    Coupon::factory()->fixed(500)->create(['code' => 'LIFEI500', 'min_total' => 5000]);

    $this->postJson(route('checkout.coupon'), ['code' => 'lifei500', 'subtotal' => 6000])
        ->assertOk()
        ->assertJson(['valid' => true, 'discount' => 500]);
});

test('the coupon endpoint rejects a coupon below its minimum total', function () {
    Coupon::factory()->fixed(500)->create(['code' => 'LIFEI500', 'min_total' => 5000]);

    $this->postJson(route('checkout.coupon'), ['code' => 'LIFEI500', 'subtotal' => 100])
        ->assertOk()
        ->assertJson(['valid' => false]);
});

test('the coupon endpoint rejects an unknown coupon', function () {
    $this->postJson(route('checkout.coupon'), ['code' => 'NAOEXISTE', 'subtotal' => 6000])
        ->assertOk()
        ->assertJson(['valid' => false]);
});
