<?php

namespace App\Models;

use Database\Factories\ProductFactory;
use Illuminate\Database\Eloquent\Attributes\Appends;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Casts\Attribute;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Support\Carbon;
use Illuminate\Support\Str;

/**
 * @property int $id
 * @property string $name
 * @property string $slug
 * @property string|null $description
 * @property float $price
 * @property float|null $sale_price
 * @property int $stock
 * @property string|null $sku
 * @property list<string>|null $images
 * @property int|null $category_id
 * @property int|null $brand_id
 * @property bool $is_featured
 * @property bool $is_active
 * @property int $sold_count
 * @property-read float $final_price
 * @property-read string|null $image
 * @property Carbon|null $created_at
 * @property Carbon|null $updated_at
 */
#[Appends(['final_price', 'image'])]
#[Fillable([
    'name', 'slug', 'description', 'price', 'sale_price', 'stock', 'sku',
    'images', 'category_id', 'brand_id', 'is_featured', 'is_active', 'sold_count',
])]
class Product extends Model
{
    /** @use HasFactory<ProductFactory> */
    use HasFactory;

    protected static function booted(): void
    {
        static::creating(function (Product $product): void {
            $product->slug = $product->slug ?: Str::slug($product->name).'-'.Str::random(4);
        });
    }

    /**
     * The price the customer actually pays, taking any sale price into account.
     *
     * @return Attribute<float, never>
     */
    protected function finalPrice(): Attribute
    {
        return Attribute::get(fn (): float => (float) ($this->sale_price ?? $this->price));
    }

    /**
     * The first image, used as the product thumbnail.
     *
     * @return Attribute<string|null, never>
     */
    protected function image(): Attribute
    {
        return Attribute::make(
            get: fn (): ?string => $this->images[0] ?? null,
        );
    }

    /**
     * Get the attributes that should be cast.
     *
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'images' => 'array',
            'is_featured' => 'boolean',
            'is_active' => 'boolean',
            'price' => 'float',
            'sale_price' => 'float',
        ];
    }

    /**
     * @return BelongsTo<Category, $this>
     */
    public function category(): BelongsTo
    {
        return $this->belongsTo(Category::class);
    }

    /**
     * @return BelongsTo<Brand, $this>
     */
    public function brand(): BelongsTo
    {
        return $this->belongsTo(Brand::class);
    }
}
