<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\ContactMessage;
use App\Models\Order;
use App\Models\Product;
use App\Models\User;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('admin/dashboard', [
            'stats' => [
                'revenue' => (float) Order::query()->where('status', '!=', 'cancelado')->sum('total'),
                'orders' => Order::query()->count(),
                'pending' => Order::query()->where('status', 'pendente')->count(),
                'products' => Product::query()->count(),
                'users' => User::query()->count(),
                'messages' => ContactMessage::query()->where('is_read', false)->count(),
            ],
            'recentOrders' => Order::query()->with('items')->latest()->take(8)->get(),
            'topProducts' => Product::query()->orderByDesc('sold_count')->take(5)->get(),
            'salesByMonth' => $this->salesByMonth(),
        ]);
    }

    /**
     * Revenue for each of the last 12 months.
     *
     * Grouping happens in PHP rather than SQL because the month-formatting
     * functions differ between MySQL (app) and SQLite (tests).
     *
     * @return list<array{month: string, total: float}>
     */
    private function salesByMonth(): array
    {
        return array_values(
            Order::query()
                ->where('status', '!=', 'cancelado')
                ->where('created_at', '>=', now()->subMonths(11)->startOfMonth())
                ->get(['created_at', 'total'])
                ->groupBy(fn (Order $order): string => $order->created_at->format('Y-m'))
                ->map(fn ($orders, string $month): array => [
                    'month' => $month,
                    'total' => (float) $orders->sum('total'),
                ])
                ->sortKeys()
                ->all()
        );
    }
}
