<?php

use App\Models\ContactMessage;
use App\Models\Product;
use App\Models\Slider;
use Inertia\Testing\AssertableInertia;

test('the home page shows the active sliders and the best sellers', function () {
    Slider::factory()->create(['title' => 'Da ideia ao papel']);
    Slider::factory()->inactive()->create();
    Product::factory()->create(['name' => 'Cartões Premium', 'sold_count' => 500]);

    $this->get(route('home'))
        ->assertOk()
        ->assertInertia(fn (AssertableInertia $page) => $page
            ->component('home')
            ->has('sliders', 1)
            ->has('bestSellers', 1)
            ->where('bestSellers.0.name', 'Cartões Premium')
        );
});

test('the static pages render', function (string $route, string $component) {
    $this->get(route($route))
        ->assertOk()
        ->assertInertia(fn (AssertableInertia $page) => $page->component($component));
})->with([
    ['services', 'services'],
    ['about', 'about'],
    ['contact', 'contact'],
]);

test('a visitor can send a contact message', function () {
    $this->post(route('contact.submit'), [
        'name' => 'Ana Cossa',
        'email' => 'ana@exemplo.com',
        'phone' => '+258 84 000 0000',
        'message' => 'Preciso de 500 flyers A5.',
    ])->assertRedirect()->assertSessionHas('success');

    expect(ContactMessage::query()->where('email', 'ana@exemplo.com')->first())
        ->not->toBeNull()
        ->message->toBe('Preciso de 500 flyers A5.')
        ->is_read->toBeFalse();
});

test('a contact message requires a name, an email and a body', function () {
    $this->post(route('contact.submit'), [])
        ->assertSessionHasErrors(['name', 'email', 'message']);

    expect(ContactMessage::query()->count())->toBe(0);
});
