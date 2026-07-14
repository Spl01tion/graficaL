export type Brand = {
    id: number;
    name: string;
    slug: string;
    logo: string | null;
    is_active: boolean;
    products_count?: number;
    created_at: string;
    updated_at: string;
};

export type Category = {
    id: number;
    name: string;
    slug: string;
    image: string | null;
    parent_id: number | null;
    is_active: boolean;
    products_count?: number;
    created_at: string;
    updated_at: string;
};

export type Product = {
    id: number;
    name: string;
    slug: string;
    description: string | null;
    price: number;
    sale_price: number | null;
    stock: number;
    sku: string | null;
    images: string[] | null;
    category_id: number | null;
    brand_id: number | null;
    is_featured: boolean;
    is_active: boolean;
    sold_count: number;
    /** Appended: sale_price when on promotion, otherwise price. */
    final_price: number;
    /** Appended: the first entry of images. */
    image: string | null;
    category?: Category | null;
    brand?: Brand | null;
    created_at: string;
    updated_at: string;
};

export type Coupon = {
    id: number;
    code: string;
    type: 'percent' | 'fixed';
    value: number;
    min_total: number;
    max_uses: number | null;
    used: number;
    expires_at: string | null;
    is_active: boolean;
    created_at: string;
    updated_at: string;
};

export type OrderStatus =
    | 'pendente'
    | 'confirmado'
    | 'em_producao'
    | 'pronto'
    | 'entregue'
    | 'cancelado';

export type PaymentMethod = 'mpesa' | 'emola' | 'transferencia' | 'dinheiro';

export type OrderItem = {
    id: number;
    order_id: number;
    product_id: number | null;
    product_name: string;
    price: number;
    qty: number;
};

export type Order = {
    id: number;
    code: string;
    user_id: number | null;
    customer_name: string;
    customer_email: string;
    customer_phone: string | null;
    address: string | null;
    notes: string | null;
    subtotal: number;
    discount: number;
    total: number;
    coupon_id: number | null;
    status: OrderStatus;
    payment_method: PaymentMethod;
    items: OrderItem[];
    created_at: string;
    updated_at: string;
};

export type Slider = {
    id: number;
    title: string;
    subtitle: string | null;
    image: string | null;
    cta_text: string | null;
    cta_link: string | null;
    sort: number;
    is_active: boolean;
};

export type WishlistItem = {
    id: number;
    user_id: number;
    product_id: number;
    product: Product | null;
};

/** The site-wide settings the admin can edit, shared on every page. */
export type Settings = {
    site_name?: string;
    promo_text?: string;
    phone?: string;
    email?: string;
    address?: string;
    facebook?: string;
    instagram?: string;
    whatsapp?: string;
    currency?: string;
};

export type PaginationLink = {
    url: string | null;
    label: string;
    active: boolean;
};

/** A Laravel length-aware paginator, as serialised to the frontend. */
export type Paginated<T> = {
    data: T[];
    links: PaginationLink[];
    current_page: number;
    last_page: number;
    per_page: number;
    total: number;
};
