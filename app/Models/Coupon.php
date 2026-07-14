<?php

namespace App\Models;

use Database\Factories\CouponFactory;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Carbon;

/**
 * @property int $id
 * @property string $code
 * @property string $type
 * @property float $value
 * @property float $min_total
 * @property int|null $max_uses
 * @property int $used
 * @property Carbon|null $expires_at
 * @property bool $is_active
 * @property Carbon|null $created_at
 * @property Carbon|null $updated_at
 */
#[Fillable(['code', 'type', 'value', 'min_total', 'max_uses', 'used', 'expires_at', 'is_active'])]
class Coupon extends Model
{
    /** @use HasFactory<CouponFactory> */
    use HasFactory;

    /**
     * Get the attributes that should be cast.
     *
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'value' => 'float',
            'min_total' => 'float',
            'is_active' => 'boolean',
            'expires_at' => 'date',
        ];
    }

    /**
     * Determine whether this coupon can be redeemed against the given order total.
     */
    public function isValid(float $total): bool
    {
        return $this->is_active
            && ($this->expires_at === null || $this->expires_at->isFuture())
            && ($this->max_uses === null || $this->used < $this->max_uses)
            && $total >= $this->min_total;
    }

    /**
     * Calculate the discount this coupon grants for the given order total.
     */
    public function discountFor(float $total): float
    {
        return round(
            $this->type === 'percent' ? $total * $this->value / 100 : min($this->value, $total),
            2,
        );
    }
}
