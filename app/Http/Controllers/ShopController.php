<?php

namespace App\Http\Controllers;

use App\Models\Brand;
use App\Models\Category;
use App\Models\Product;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class ShopController extends Controller
{
    public function index(Request $request): Response
    {
        $products = Product::query()
            ->where('is_active', true)
            ->when($request->string('search')->toString(), fn ($query, string $search) => $query->where('name', 'like', "%{$search}%"))
            ->when($request->string('category')->toString(), fn ($query, string $slug) => $query->whereHas('category', fn ($category) => $category->where('slug', $slug)))
            ->when($request->string('brand')->toString(), fn ($query, string $slug) => $query->whereHas('brand', fn ($brand) => $brand->where('slug', $slug)))
            ->when($request->input('min_price'), fn ($query, $price) => $query->where('price', '>=', $price))
            ->when($request->input('max_price'), fn ($query, $price) => $query->where('price', '<=', $price))
            ->when($request->input('sort') === 'price_asc', fn ($query) => $query->orderBy('price'))
            ->when($request->input('sort') === 'price_desc', fn ($query) => $query->orderByDesc('price'))
            ->when($request->input('sort') === 'popular', fn ($query) => $query->orderByDesc('sold_count'))
            ->when(! $request->input('sort'), fn ($query) => $query->latest())
            ->with('category:id,name,slug')
            ->paginate(12)
            ->withQueryString();

        return Inertia::render('shop/index', [
            'products' => $products,
            'categories' => Category::query()->where('is_active', true)->withCount('products')->get(),
            'brands' => Brand::query()->where('is_active', true)->get(),
            'filters' => $request->only(['search', 'category', 'brand', 'min_price', 'max_price', 'sort']),
        ]);
    }

    public function show(Product $product): Response
    {
        abort_unless($product->is_active, 404);

        return Inertia::render('shop/show', [
            'product' => $product->load('category', 'brand'),
            'related' => Product::query()
                ->where('is_active', true)
                ->where('category_id', $product->category_id)
                ->whereKeyNot($product->id)
                ->take(4)
                ->get(),
        ]);
    }
}
