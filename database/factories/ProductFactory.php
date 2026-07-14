<?php

namespace Database\Factories;

use App\Models\Brand;
use App\Models\Category;
use App\Models\Product;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Product>
 */
class ProductFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'name' => fake()->unique()->words(3, true),
            'description' => fake()->paragraph(),
            'price' => fake()->randomFloat(2, 100, 5000),
            'sale_price' => null,
            'stock' => fake()->numberBetween(0, 200),
            'sku' => 'LF-'.fake()->unique()->numerify('####'),
            'images' => [],
            'category_id' => Category::factory(),
            'brand_id' => Brand::factory(),
            'is_featured' => false,
            'is_active' => true,
            'sold_count' => fake()->numberBetween(0, 300),
        ];
    }

    public function onSale(): static
    {
        return $this->state(fn (array $attributes): array => [
            'sale_price' => round($attributes['price'] * 0.8, 2),
        ]);
    }

    public function featured(): static
    {
        return $this->state(fn (array $attributes): array => [
            'is_featured' => true,
        ]);
    }

    public function inactive(): static
    {
        return $this->state(fn (array $attributes): array => [
            'is_active' => false,
        ]);
    }
}
