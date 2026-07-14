<?php

namespace App\Http\Controllers;

use App\Http\Requests\CheckoutRequest;
use App\Models\Coupon;
use App\Models\Order;
use App\Models\Product;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;
use Inertia\Inertia;
use Inertia\Response;

class CheckoutController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('shop/checkout');
    }

    /**
     * Validate a coupon code against the cart subtotal, without redeeming it.
     */
    public function applyCoupon(Request $request): JsonResponse
    {
        $data = $request->validate([
            'code' => ['required', 'string'],
            'subtotal' => ['required', 'numeric', 'min:0'],
        ]);

        $subtotal = (float) $data['subtotal'];
        $coupon = Coupon::query()->where('code', strtoupper($data['code']))->first();

        if (! $coupon?->isValid($subtotal)) {
            return response()->json([
                'valid' => false,
                'message' => 'Cupão inválido ou expirado.',
            ]);
        }

        return response()->json([
            'valid' => true,
            'coupon_id' => $coupon->id,
            'discount' => $coupon->discountFor($subtotal),
            'message' => 'Cupão aplicado!',
        ]);
    }

    public function store(CheckoutRequest $request): Response
    {
        $items = $request->items();

        $order = DB::transaction(function () use ($items, $request): Order {
            $products = Product::query()
                ->whereIn('id', array_column($items, 'id'))
                ->lockForUpdate()
                ->get()
                ->keyBy('id');

            $subtotal = 0.0;
            $lines = [];

            foreach ($items as $item) {
                /** @var Product $product */
                $product = $products[$item['id']];

                $subtotal += $product->final_price * $item['qty'];

                $lines[] = [
                    'product_id' => $product->id,
                    'product_name' => $product->name,
                    'price' => $product->final_price,
                    'qty' => $item['qty'],
                ];

                $product->increment('sold_count', $item['qty']);
            }

            [$discount, $couponId] = $this->redeemCoupon($request->string('coupon_code')->toString(), $subtotal);

            $order = Order::create([
                'code' => 'LF-'.strtoupper(Str::random(10)),
                'user_id' => $request->user()?->id,
                'customer_name' => $request->string('customer_name')->toString(),
                'customer_email' => $request->string('customer_email')->toString(),
                'customer_phone' => $request->string('customer_phone')->toString(),
                'address' => $request->string('address')->toString() ?: null,
                'notes' => $request->string('notes')->toString() ?: null,
                'subtotal' => $subtotal,
                'discount' => $discount,
                'total' => $subtotal - $discount,
                'coupon_id' => $couponId,
                'payment_method' => $request->string('payment_method')->toString(),
            ]);

            $order->items()->createMany($lines);

            return $order;
        });

        return Inertia::render('shop/order-success', [
            'order' => $order->load('items'),
        ]);
    }

    /**
     * Redeem the coupon if it is valid for this subtotal. An invalid code is
     * simply ignored, so a stale coupon never blocks an order.
     *
     * @return array{0: float, 1: int|null} The discount and the coupon that granted it.
     */
    private function redeemCoupon(string $code, float $subtotal): array
    {
        if ($code === '') {
            return [0.0, null];
        }

        $coupon = Coupon::query()->where('code', strtoupper($code))->first();

        if (! $coupon?->isValid($subtotal)) {
            return [0.0, null];
        }

        $coupon->increment('used');

        return [$coupon->discountFor($subtotal), $coupon->id];
    }
}
