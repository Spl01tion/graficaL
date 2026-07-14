<?php

use App\Models\Brand;
use App\Models\Category;
use App\Models\ContactMessage;
use App\Models\Coupon;
use App\Models\Order;
use App\Models\OrderItem;
use App\Models\Product;
use App\Models\Setting;
use App\Models\Slider;
use App\Models\User;
use Inertia\Testing\AssertableInertia;

beforeEach(function () {
    $this->admin = User::factory()->admin()->create();
});

test('an admin can create, update and delete a product', function () {
    $this->actingAs($this->admin)->post(route('admin.products.store'), [
        'name' => 'Cartaz A2',
        'price' => 350,
        'stock' => 40,
        'is_active' => true,
        'is_featured' => false,
    ])->assertRedirect();

    $product = Product::query()->firstOrFail();
    expect($product->name)->toBe('Cartaz A2')->and($product->slug)->toStartWith('cartaz-a2');

    $this->actingAs($this->admin)->put(route('admin.products.update', $product), [
        'name' => 'Cartaz A1',
        'price' => 500,
        'stock' => 10,
        'is_active' => true,
        'is_featured' => true,
    ])->assertRedirect();

    expect($product->fresh())
        ->name->toBe('Cartaz A1')
        ->price->toBe(500.0)
        ->is_featured->toBeTrue();

    $this->actingAs($this->admin)->delete(route('admin.products.destroy', $product))->assertRedirect();

    expect(Product::query()->count())->toBe(0);
});

test('an admin can create, update and delete a category', function () {
    $this->actingAs($this->admin)->post(route('admin.categories.store'), ['name' => 'Flyers & Cartazes'])
        ->assertRedirect();

    $category = Category::query()->firstOrFail();
    expect($category->slug)->toBe('flyers-cartazes');

    $this->actingAs($this->admin)->put(route('admin.categories.update', $category), ['name' => 'Flyers'])
        ->assertRedirect();

    expect($category->fresh()->slug)->toBe('flyers');

    $this->actingAs($this->admin)->delete(route('admin.categories.destroy', $category))->assertRedirect();

    expect(Category::query()->count())->toBe(0);
});

test('an admin can create and delete a brand', function () {
    $this->actingAs($this->admin)->post(route('admin.brands.store'), ['name' => 'Lifei Print'])->assertRedirect();

    $brand = Brand::query()->firstOrFail();
    expect($brand->slug)->toBe('lifei-print');

    $this->actingAs($this->admin)->delete(route('admin.brands.destroy', $brand))->assertRedirect();

    expect(Brand::query()->count())->toBe(0);
});

test('an admin can create a slider and a coupon', function () {
    $this->actingAs($this->admin)->post(route('admin.sliders.store'), [
        'title' => 'Da ideia ao papel',
        'sort' => 1,
        'is_active' => true,
    ])->assertRedirect();

    expect(Slider::query()->firstOrFail()->title)->toBe('Da ideia ao papel');

    $this->actingAs($this->admin)->post(route('admin.coupons.store'), [
        'code' => 'bemvindo10',
        'type' => 'percent',
        'value' => 10,
        'is_active' => true,
    ])->assertRedirect();

    expect(Coupon::query()->firstOrFail()->code)->toBe('BEMVINDO10');
});

test('a coupon code must be unique, but a coupon can keep its own code when edited', function () {
    $coupon = Coupon::factory()->create(['code' => 'BEMVINDO10']);

    $this->actingAs($this->admin)->post(route('admin.coupons.store'), [
        'code' => 'BEMVINDO10',
        'type' => 'percent',
        'value' => 5,
    ])->assertSessionHasErrors('code');

    $this->actingAs($this->admin)->put(route('admin.coupons.update', $coupon), [
        'code' => 'BEMVINDO10',
        'type' => 'percent',
        'value' => 25,
    ])->assertRedirect()->assertSessionHasNoErrors();

    expect($coupon->fresh()->value)->toBe(25.0);
});

test('an admin can change the status of an order', function () {
    $order = Order::factory()->create(['status' => 'pendente']);

    $this->actingAs($this->admin)->put(route('admin.orders.update', $order), ['status' => 'em_producao'])
        ->assertRedirect();

    expect($order->fresh()->status)->toBe('em_producao');
});

test('an order cannot be moved to an unknown status', function () {
    $order = Order::factory()->create(['status' => 'pendente']);

    $this->actingAs($this->admin)->put(route('admin.orders.update', $order), ['status' => 'entregando'])
        ->assertSessionHasErrors('status');

    expect($order->fresh()->status)->toBe('pendente');
});

test('an admin can promote another user but cannot delete themselves', function () {
    $customer = User::factory()->create();

    $this->actingAs($this->admin)->put(route('admin.users.update', $customer), ['is_admin' => true])
        ->assertRedirect();

    expect($customer->fresh()->is_admin)->toBeTrue();

    $this->actingAs($this->admin)->delete(route('admin.users.destroy', $this->admin))
        ->assertForbidden();

    expect(User::query()->whereKey($this->admin->id)->exists())->toBeTrue();

    $this->actingAs($this->admin)->delete(route('admin.users.destroy', $customer))->assertRedirect();

    expect(User::query()->whereKey($customer->id)->exists())->toBeFalse();
});

test('an admin can save the site settings', function () {
    $this->actingAs($this->admin)->post(route('admin.settings.update'), [
        'site_name' => 'Gráfica Lifei',
        'currency' => 'MT',
        'email' => 'geral@lifei.co.mz',
    ])->assertRedirect();

    expect(Setting::map())
        ->toHaveKey('site_name', 'Gráfica Lifei')
        ->toHaveKey('currency', 'MT');
});

test('the dashboard totals ignore cancelled orders and count unread messages', function () {
    Order::factory()->create(['total' => 1000, 'status' => 'pendente']);
    Order::factory()->create(['total' => 500, 'status' => 'entregue']);
    Order::factory()->cancelled()->create(['total' => 9999]);
    ContactMessage::factory()->create();
    ContactMessage::factory()->read()->create();

    $this->actingAs($this->admin)->get(route('admin.dashboard'))
        ->assertOk()
        ->assertInertia(fn (AssertableInertia $page) => $page
            ->where('stats.revenue', 1500)
            ->where('stats.orders', 3)
            ->where('stats.pending', 1)
            ->where('stats.messages', 1)
        );
});

test('deleting an order also deletes its items', function () {
    $order = Order::factory()->create();
    OrderItem::factory()->count(2)->create(['order_id' => $order->id]);

    $this->actingAs($this->admin)->delete(route('admin.orders.destroy', $order))->assertRedirect();

    expect(OrderItem::query()->count())->toBe(0);
});
