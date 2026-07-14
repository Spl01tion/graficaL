<?php

namespace Database\Seeders;

use App\Models\Brand;
use App\Models\Category;
use App\Models\Coupon;
use App\Models\Product;
use App\Models\Setting;
use App\Models\Slider;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Collection;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        $this->seedUsers();
        $this->seedSettings();

        $brands = $this->seedBrands();
        $categories = $this->seedCategories();

        $this->seedProducts($categories, $brands);
        $this->seedSliders();
        $this->seedCoupons();
    }

    private function seedUsers(): void
    {
        User::factory()->admin()->create([
            'name' => 'Admin Lifei',
            'email' => 'admin@lifei.co.mz',
            'password' => 'password',
        ]);

        User::factory()->create([
            'name' => 'Cliente Demo',
            'email' => 'cliente@exemplo.com',
            'password' => 'password',
        ]);
    }

    private function seedSettings(): void
    {
        $settings = [
            'site_name' => 'Gráfica Lifei',
            'promo_text' => 'Entrega grátis em Maputo para encomendas acima de 2.500 MT',
            'phone' => '+258 84 000 0000',
            'email' => 'geral@lifei.co.mz',
            'address' => 'Av. 24 de Julho, Maputo, Moçambique',
            'facebook' => 'https://facebook.com/graficalifei',
            'instagram' => 'https://instagram.com/graficalifei',
            'whatsapp' => '+258840000000',
            'currency' => 'MT',
        ];

        foreach ($settings as $key => $value) {
            Setting::set($key, $value);
        }
    }

    /**
     * @return Collection<int, Brand>
     */
    private function seedBrands(): Collection
    {
        return collect(['Lifei Print', 'Lifei Studio', 'Lifei Wear'])
            ->map(fn (string $name): Brand => Brand::create(['name' => $name]));
    }

    /**
     * @return Collection<int, Category>
     */
    private function seedCategories(): Collection
    {
        return collect([
            ['name' => 'Cartões de Visita', 'image' => $this->photo('photo-1589041127168-9b1915731dc3')],
            ['name' => 'Banners & Roll-ups', 'image' => $this->photo('photo-1588412079929-790b9f593d8e')],
            ['name' => 'T-shirts & Vestuário', 'image' => $this->photo('photo-1576566588028-4147f3842f27')],
            ['name' => 'Stickers & Etiquetas', 'image' => $this->photo('photo-1572375992501-4b0892d50c69')],
            ['name' => 'Livros & Catálogos', 'image' => $this->photo('photo-1544716278-ca5e3f4abd8c')],
            ['name' => 'Flyers & Cartazes', 'image' => $this->photo('photo-1586953208448-b95a79798f07')],
        ])->map(fn (array $attributes): Category => Category::create($attributes));
    }

    /**
     * @param  Collection<int, Category>  $categories
     * @param  Collection<int, Brand>  $brands
     */
    private function seedProducts(Collection $categories, Collection $brands): void
    {
        $products = [
            ['Cartões de Visita Premium 350g', 850, null, 'Pack de 100 cartões em papel couché 350g, laminação mate e verniz UV localizado.', 'photo-1589041127168-9b1915731dc3', 0, true],
            ['Cartões de Visita Clássicos', 550, null, 'Pack de 100 cartões em papel 300g, impressão frente e verso a cores.', 'photo-1606636660801-c61b8e97a7b0', 0, false],
            ['Roll-up Banner 85x200cm', 3500, 2990, 'Estrutura em alumínio com bolsa de transporte. Impressão em lona 440g.', 'photo-1588412079929-790b9f593d8e', 1, true],
            ['Banner em Lona 2x1m', 1800, null, 'Lona brilhante 440g com ilhoses reforçados, ideal para exterior.', 'photo-1611162616475-46b635cb6868', 1, false],
            ['T-shirt Personalizada DTF', 650, 490, 'T-shirt 100% algodão 180g com estampagem DTF full color, frente e verso.', 'photo-1576566588028-4147f3842f27', 2, true],
            ['Boné Bordado', 750, null, 'Boné de pala curva com bordado do seu logo até 6 cores.', 'photo-1588850561407-ed78c282e89b', 2, false],
            ['Stickers Vinil (100 un.)', 400, null, 'Stickers em vinil recortado, resistentes à água e ao sol.', 'photo-1572375992501-4b0892d50c69', 3, true],
            ['Etiquetas Adesivas em Rolo', 950, null, 'Rolo de 500 etiquetas personalizadas para embalagens e produtos.', 'photo-1616628188859-7a11abb6fcc9', 3, false],
            ['Impressão de Livro A5 (100 pág.)', 4500, null, 'Miolo a preto e branco, capa a cores com laminação. Mínimo 10 exemplares.', 'photo-1544716278-ca5e3f4abd8c', 4, true],
            ['Catálogo A4 Agrafado (16 pág.)', 2800, 2400, 'Catálogo full color em papel couché 150g, agrafado a cavalo.', 'photo-1524578271613-d550eacf6090', 4, false],
            ['Flyers A5 (500 un.)', 1500, null, 'Flyers full color frente e verso em couché 150g.', 'photo-1586953208448-b95a79798f07', 5, true],
            ['Cartaz A2', 350, null, 'Cartaz full color em papel couché 200g, impressão de alta resolução.', 'photo-1561070791-2526d30994b5', 5, false],
        ];

        foreach ($products as $index => [$name, $price, $salePrice, $description, $photo, $categoryIndex, $isFeatured]) {
            Product::create([
                'name' => $name,
                'description' => $description,
                'price' => $price,
                'sale_price' => $salePrice,
                'stock' => fake()->numberBetween(20, 200),
                'sku' => 'LF-'.str_pad((string) ($index + 1), 4, '0', STR_PAD_LEFT),
                'images' => [$this->photo($photo)],
                'category_id' => $categories[$categoryIndex]->id,
                'brand_id' => $brands[$index % $brands->count()]->id,
                'is_featured' => $isFeatured,
                'sold_count' => fake()->numberBetween(5, 320),
            ]);
        }
    }

    private function seedSliders(): void
    {
        Slider::create([
            'title' => 'Da ideia ao papel, sem fricção',
            'subtitle' => 'Impressão profissional, design e branding para o seu negócio crescer.',
            'cta_text' => 'Explorar a loja',
            'cta_link' => '/shop',
            'sort' => 1,
        ]);

        Slider::create([
            'title' => 'T-shirts e merchandising que vestem a sua marca',
            'subtitle' => 'Estampagem DTF, bordados e brindes corporativos com acabamento premium.',
            'cta_text' => 'Ver vestuário',
            'cta_link' => '/shop?category=t-shirts-vestuario',
            'sort' => 2,
        ]);
    }

    private function seedCoupons(): void
    {
        Coupon::create(['code' => 'BEMVINDO10', 'type' => 'percent', 'value' => 10, 'min_total' => 1000]);
        Coupon::create(['code' => 'LIFEI500', 'type' => 'fixed', 'value' => 500, 'min_total' => 5000, 'max_uses' => 50]);
    }

    /**
     * Build an Unsplash URL for one of the demo photos.
     */
    private function photo(string $id): string
    {
        return "https://images.unsplash.com/{$id}?auto=format&fit=crop&w=900&q=80";
    }
}
