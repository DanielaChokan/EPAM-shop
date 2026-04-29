export interface CartItem {
    id: string;
    name: string;
    price: number;
    imageUrl: string;
    color: string;
    size: string;
    quantity: number;
}

export const CART_KEY = 'cart';

export function loadCart(): CartItem[] {
    try {
        return JSON.parse(localStorage.getItem(CART_KEY) ?? '[]') as CartItem[];
    } catch {
        return [];
    }
}

export function saveCart(cart: CartItem[]): void {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
}

export function updateCartCounter(cart: CartItem[]): void {
    const total = cart.reduce((sum, item) => sum + item.quantity, 0);
    const counter = document.getElementById('cartCounter');
    if (!counter) return;
    counter.textContent = String(total);
    counter.style.display = total > 0 ? '' : 'none';
}

export function addToCart(newItem: CartItem): void {
    const cart = loadCart();
    const existing = cart.find(
        item =>
            item.name === newItem.name &&
            item.color === newItem.color &&
            item.size === newItem.size
    );
    if (existing) {
        existing.quantity += newItem.quantity;
    } else {
        cart.push(newItem);
    }
    saveCart(cart);
    updateCartCounter(cart);
}
