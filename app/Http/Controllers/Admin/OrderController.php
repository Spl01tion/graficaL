<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Order;
use Illuminate\Contracts\Database\Eloquent\Builder;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class OrderController extends Controller
{
    public function index(Request $request): Response
    {
        return Inertia::render('admin/orders', [
            'orders' => Order::query()
                ->with('items')
                ->when($request->string('status')->toString(), fn ($query, string $status) => $query->where('status', $status))
                ->when($request->string('search')->toString(), fn ($query, string $search) => $query->where(
                    fn (Builder $group) => $group
                        ->where('code', 'like', "%{$search}%")
                        ->orWhere('customer_name', 'like', "%{$search}%")
                ))
                ->latest()
                ->paginate(15)
                ->withQueryString(),
            'filters' => $request->only(['status', 'search']),
        ]);
    }

    public function update(Request $request, Order $order): RedirectResponse
    {
        $order->update($request->validate([
            'status' => ['required', 'in:'.implode(',', Order::STATUSES)],
        ]));

        return back()->with('success', "Encomenda {$order->code} actualizada.");
    }

    public function destroy(Order $order): RedirectResponse
    {
        $order->delete();

        return back()->with('success', 'Encomenda removida.');
    }
}
