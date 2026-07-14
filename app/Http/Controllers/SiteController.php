<?php

namespace App\Http\Controllers;

use App\Models\Category;
use App\Models\ContactMessage;
use App\Models\Product;
use App\Models\Slider;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class SiteController extends Controller
{
    public function home(): Response
    {
        return Inertia::render('home', [
            'sliders' => Slider::query()->where('is_active', true)->orderBy('sort')->get(),
            'bestSellers' => Product::query()->where('is_active', true)->orderByDesc('sold_count')->take(8)->get(),
            'categories' => Category::query()->where('is_active', true)->whereNull('parent_id')->get(),
        ]);
    }

    public function services(): Response
    {
        return Inertia::render('services');
    }

    public function about(): Response
    {
        return Inertia::render('about');
    }

    public function contact(): Response
    {
        return Inertia::render('contact');
    }

    public function contactSubmit(Request $request): RedirectResponse
    {
        ContactMessage::create($request->validate([
            'name' => ['required', 'string', 'max:120'],
            'email' => ['required', 'email'],
            'phone' => ['nullable', 'string', 'max:30'],
            'message' => ['required', 'string', 'max:3000'],
        ]));

        return back()->with('success', 'Mensagem enviada! Entraremos em contacto em breve.');
    }
}
