<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Slider;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class SliderController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('admin/sliders', [
            'sliders' => Slider::query()->orderBy('sort')->get(),
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        Slider::create($this->validated($request));

        return back()->with('success', 'Slide criado.');
    }

    public function update(Request $request, Slider $slider): RedirectResponse
    {
        $slider->update($this->validated($request));

        return back()->with('success', 'Slide actualizado.');
    }

    public function destroy(Slider $slider): RedirectResponse
    {
        $slider->delete();

        return back()->with('success', 'Slide removido.');
    }

    /**
     * @return array<string, mixed>
     */
    private function validated(Request $request): array
    {
        return $request->validate([
            'title' => ['required', 'string', 'max:150'],
            'subtitle' => ['nullable', 'string', 'max:300'],
            'image' => ['nullable', 'string'],
            'cta_text' => ['nullable', 'string', 'max:60'],
            'cta_link' => ['nullable', 'string', 'max:200'],
            'sort' => ['integer', 'min:0'],
            'is_active' => ['boolean'],
        ]);
    }
}
