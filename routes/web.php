<?php

use App\Http\Controllers\Admin;
use App\Http\Controllers\Auth\AuthController;
use App\Http\Controllers\CheckoutController;
use App\Http\Controllers\ShopController;
use App\Http\Controllers\SiteController;
use App\Http\Controllers\WishlistController;
use Illuminate\Support\Facades\Route;

// ---------- Site público ----------
Route::get('/', [SiteController::class, 'home'])->name('home');
Route::get('/servicos', [SiteController::class, 'services'])->name('services');
Route::get('/sobre', [SiteController::class, 'about'])->name('about');
Route::get('/contacto', [SiteController::class, 'contact'])->name('contact');
Route::post('/contacto', [SiteController::class, 'contactSubmit'])->name('contact.submit');

Route::get('/shop', [ShopController::class, 'index'])->name('shop');
Route::get('/shop/{product:slug}', [ShopController::class, 'show'])->name('shop.show');

Route::get('/checkout', [CheckoutController::class, 'index'])->name('checkout');
Route::post('/checkout', [CheckoutController::class, 'store'])->name('checkout.store');
Route::post('/checkout/coupon', [CheckoutController::class, 'applyCoupon'])->name('checkout.coupon');

// ---------- Autenticação ----------
Route::middleware('guest')->group(function (): void {
    Route::get('/login', [AuthController::class, 'showLogin'])->name('login');
    Route::post('/login', [AuthController::class, 'login'])->name('login.store');
    Route::get('/registar', [AuthController::class, 'showRegister'])->name('register');
    Route::post('/registar', [AuthController::class, 'register'])->name('register.store');
});

Route::post('/logout', [AuthController::class, 'logout'])->middleware('auth')->name('logout');

// ---------- Área do cliente ----------
Route::middleware('auth')->group(function (): void {
    Route::get('/wishlist', [WishlistController::class, 'index'])->name('wishlist');
    Route::post('/wishlist/toggle', [WishlistController::class, 'toggle'])->name('wishlist.toggle');
});

// ---------- Painel de administração ----------
Route::prefix('admin')->middleware(['auth', 'admin'])->name('admin.')->group(function (): void {
    Route::get('/', [Admin\DashboardController::class, 'index'])->name('dashboard');

    Route::resource('products', Admin\ProductController::class)->only(['index', 'store', 'update', 'destroy']);
    Route::resource('categories', Admin\CategoryController::class)->only(['index', 'store', 'update', 'destroy']);
    Route::resource('brands', Admin\BrandController::class)->only(['index', 'store', 'update', 'destroy']);
    Route::resource('orders', Admin\OrderController::class)->only(['index', 'update', 'destroy']);
    Route::resource('sliders', Admin\SliderController::class)->only(['index', 'store', 'update', 'destroy']);
    Route::resource('coupons', Admin\CouponController::class)->only(['index', 'store', 'update', 'destroy']);
    Route::resource('users', Admin\UserController::class)->only(['index', 'update', 'destroy']);

    Route::get('settings', [Admin\SettingController::class, 'index'])->name('settings');
    Route::post('settings', [Admin\SettingController::class, 'update'])->name('settings.update');
});
