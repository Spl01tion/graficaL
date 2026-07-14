<?php

use App\Models\Coupon;

test('a percentage coupon discounts a share of the total', function () {
    $coupon = new Coupon(['type' => 'percent', 'value' => 10]);

    expect($coupon->discountFor(2000))->toBe(200.0);
});

test('a fixed coupon never discounts more than the total', function () {
    $coupon = new Coupon(['type' => 'fixed', 'value' => 500]);

    expect($coupon->discountFor(2000))->toBe(500.0)
        ->and($coupon->discountFor(300))->toBe(300.0);
});

test('a coupon is invalid below its minimum total', function () {
    $coupon = new Coupon(['type' => 'percent', 'value' => 10, 'min_total' => 1000, 'is_active' => true]);

    expect($coupon->isValid(999))->toBeFalse()
        ->and($coupon->isValid(1000))->toBeTrue();
});

test('an inactive coupon is invalid', function () {
    $coupon = new Coupon(['type' => 'percent', 'value' => 10, 'min_total' => 0, 'is_active' => false]);

    expect($coupon->isValid(5000))->toBeFalse();
});

test('an expired coupon is invalid', function () {
    $coupon = new Coupon([
        'type' => 'percent',
        'value' => 10,
        'min_total' => 0,
        'is_active' => true,
        'expires_at' => now()->subDay(),
    ]);

    expect($coupon->isValid(5000))->toBeFalse();
});

test('a coupon that reached its usage limit is invalid', function () {
    $coupon = new Coupon([
        'type' => 'percent',
        'value' => 10,
        'min_total' => 0,
        'is_active' => true,
        'max_uses' => 5,
        'used' => 5,
    ]);

    expect($coupon->isValid(5000))->toBeFalse();
});
