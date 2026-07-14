<?php

use App\Models\Brand;
use App\Models\Category;
use App\Models\Product;
use Inertia\Testing\AssertableInertia;

test('the shop only lists active products', function () {
    Product::factory()->create(['name' => 'Visível']);
    Product::factory()->inactive()->create(['name' => 'Escondido']);

    $this->get(route('shop'))
        ->assertOk()
        ->assertInertia(fn (AssertableInertia $page) => $page
            ->component('shop/index')
            ->has('products.data', 1)
            ->where('products.data.0.name', 'Visível')
        );
});

test('the shop can be filtered by category', function () {
    $banners = Category::factory()->create(['name' => 'Banners']);
    Product::factory()->create(['name' => 'Roll-up', 'category_id' => $banners->id]);
    Product::factory()->create(['name' => 'T-shirt']);

    $this->get(route('shop', ['category' => $banners->slug]))
        ->assertOk()
        ->assertInertia(fn (AssertableInertia $page) => $page
            ->has('products.data', 1)
            ->where('products.data.0.name', 'Roll-up')
        );
});

test('the shop can be filtered by brand', function () {
    $brand = Brand::factory()->create(['name' => 'Lifei Wear']);
    Product::factory()->create(['name' => 'Boné', 'brand_id' => $brand->id]);
    Product::factory()->create(['name' => 'Flyer']);

    $this->get(route('shop', ['brand' => $brand->slug]))
        ->assertOk()
        ->assertInertia(fn (AssertableInertia $page) => $page
            ->has('products.data', 1)
            ->where('products.data.0.name', 'Boné')
        );
});

test('the shop can be searched by name', function () {
    Product::factory()->create(['name' => 'Cartões de Visita']);
    Product::factory()->create(['name' => 'Banner em Lona']);

    $this->get(route('shop', ['search' => 'Cartões']))
        ->assertOk()
        ->assertInertia(fn (AssertableInertia $page) => $page->has('products.data', 1));
});

test('the shop can be filtered by price range', function () {
    Product::factory()->create(['name' => 'Barato', 'price' => 200]);
    Product::factory()->create(['name' => 'Caro', 'price' => 9000]);

    $this->get(route('shop', ['min_price' => 1000, 'max_price' => 10000]))
        ->assertOk()
        ->assertInertia(fn (AssertableInertia $page) => $page
            ->has('products.data', 1)
            ->where('products.data.0.name', 'Caro')
        );
});

test('the shop can be sorted by ascending price', function () {
    Product::factory()->create(['name' => 'Caro', 'price' => 9000]);
    Product::factory()->create(['name' => 'Barato', 'price' => 200]);

    $this->get(route('shop', ['sort' => 'price_asc']))
        ->assertOk()
        ->assertInertia(fn (AssertableInertia $page) => $page->where('products.data.0.name', 'Barato'));
});

test('a product page shows the product and its related products', function () {
    $category = Category::factory()->create();
    $product = Product::factory()->create(['category_id' => $category->id]);
    Product::factory()->create(['category_id' => $category->id]);

    $this->get(route('shop.show', $product))
        ->assertOk()
        ->assertInertia(fn (AssertableInertia $page) => $page
            ->component('shop/show')
            ->where('product.id', $product->id)
            ->has('related', 1)
        );
});

test('an inactive product page returns a 404', function () {
    $product = Product::factory()->inactive()->create();

    $this->get(route('shop.show', $product))->assertNotFound();
});

test('a product exposes its final price and first image', function () {
    $product = Product::factory()->create([
        'price' => 1000,
        'sale_price' => 750,
        'images' => ['https://example.com/a.jpg', 'https://example.com/b.jpg'],
    ]);

    expect($product->final_price)->toBe(750.0)
        ->and($product->image)->toBe('https://example.com/a.jpg');
});
