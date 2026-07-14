import { createInertiaApp } from '@inertiajs/react';
import { CartProvider } from '@/lib/cart';

const appName = import.meta.env.VITE_APP_NAME || 'Gráfica Lifei';

createInertiaApp({
    title: (title) =>
        title ? `${title} — ${appName}` : `${appName} — Impressão & Design`,
    withApp: (app) => <CartProvider>{app}</CartProvider>,
    progress: {
        color: '#E6007E',
    },
});
