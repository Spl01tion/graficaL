import type { ReactNode } from 'react';
import CartDrawer from '@/components/cart-drawer';
import Flash from '@/components/flash';
import Footer from '@/components/footer';
import Navbar from '@/components/navbar';
import TopStrip from '@/components/top-strip';

export default function PublicLayout({ children }: { children: ReactNode }) {
    return (
        <div className="flex min-h-screen flex-col">
            <TopStrip />
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
            <CartDrawer />
            <Flash />
        </div>
    );
}
