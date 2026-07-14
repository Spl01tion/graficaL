<?php

namespace Database\Factories;

use App\Models\Order;
use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;
use Illuminate\Support\Str;

/**
 * @extends Factory<Order>
 */
class OrderFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        $subtotal = fake()->randomFloat(2, 500, 20000);

        return [
            'code' => 'LF-'.strtoupper(Str::random(10)),
            'user_id' => User::factory(),
            'customer_name' => fake()->name(),
            'customer_email' => fake()->safeEmail(),
            'customer_phone' => fake()->phoneNumber(),
            'address' => fake()->address(),
            'notes' => null,
            'subtotal' => $subtotal,
            'discount' => 0,
            'total' => $subtotal,
            'coupon_id' => null,
            'status' => 'pendente',
            'payment_method' => fake()->randomElement(Order::PAYMENT_METHODS),
        ];
    }

    public function guest(): static
    {
        return $this->state(fn (array $attributes): array => [
            'user_id' => null,
        ]);
    }

    public function status(string $status): static
    {
        return $this->state(fn (array $attributes): array => [
            'status' => $status,
        ]);
    }

    public function cancelled(): static
    {
        return $this->status('cancelado');
    }
}
