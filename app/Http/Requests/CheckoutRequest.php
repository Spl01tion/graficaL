<?php

namespace App\Http\Requests;

use App\Models\Order;
use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class CheckoutRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return true;
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            'customer_name' => ['required', 'string', 'max:120'],
            'customer_email' => ['required', 'email'],
            'customer_phone' => ['required', 'string', 'max:30'],
            'address' => ['nullable', 'string', 'max:500'],
            'notes' => ['nullable', 'string', 'max:1000'],
            'payment_method' => ['required', Rule::in(Order::PAYMENT_METHODS)],
            'coupon_code' => ['nullable', 'string'],
            'items' => ['required', 'array', 'min:1'],
            'items.*.id' => ['required', 'exists:products,id'],
            'items.*.qty' => ['required', 'integer', 'min:1'],
        ];
    }

    /**
     * The cart lines, normalised to a typed shape.
     *
     * Request input is untyped, so the validated ids and quantities are cast
     * here once rather than at every use site.
     *
     * @return list<array{id: int, qty: int}>
     */
    public function items(): array
    {
        return array_values(array_map(
            fn (mixed $item): array => [
                'id' => (int) data_get($item, 'id'),
                'qty' => (int) data_get($item, 'qty'),
            ],
            $this->array('items'),
        ));
    }
}
