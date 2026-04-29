import { loadCart, saveCart, updateCartCounter, CartItem } from './cart-utils.js';

const SHIPPING = 30;
const DISCOUNT_THRESHOLD = 3000;
const DISCOUNT_RATE = 0.1;

function calcTotals(cart: CartItem[]): { subTotal: number; discount: number; shipping: number; total: number } {
    const subTotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const discount = subTotal >= DISCOUNT_THRESHOLD ? Math.round(subTotal * DISCOUNT_RATE) : 0;
    const shipping = cart.length > 0 ? SHIPPING : 0;
    const total = subTotal - discount + shipping;
    return { subTotal, discount, shipping, total };
}

function trashIcon(): string {
    return `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="currentColor" viewBox="0 0 16 16">
        <path d="M5.5 5.5A.5.5 0 0 1 6 6v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5zm2.5 0a.5.5 0 0 1 .5.5v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5zm3 .5a.5.5 0 0 0-1 0v6a.5.5 0 0 0 1 0V6z"/>
        <path fill-rule="evenodd" d="M14.5 3a1 1 0 0 1-1 1H13v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V4h-.5a1 1 0 0 1-1-1V2a1 1 0 0 1 1-1H6a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1h3.5a1 1 0 0 1 1 1v1zM4.118 4 4 4.059V13a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1V4.059L11.882 4H4.118zM2.5 3V2h11v1h-11z"/>
    </svg>`;
}

function updateSummary(cart: CartItem[]): void {
    const { subTotal, discount, shipping, total } = calcTotals(cart);
    const subTotalEl = document.getElementById('subTotal');
    const discountRow = document.getElementById('discountRow');
    const discountAmountEl = document.getElementById('discountAmount');
    const shippingAmountEl = document.getElementById('shippingAmount');
    const cartTotalEl = document.getElementById('cartTotal');

    if (subTotalEl) subTotalEl.textContent = `$${subTotal}`;

    if (discountRow && discountAmountEl) {
        if (discount > 0) {
            discountRow.removeAttribute('hidden');
            discountAmountEl.textContent = `$${discount}`;
        } else {
            discountRow.setAttribute('hidden', '');
        }
    }

    if (shippingAmountEl) shippingAmountEl.textContent = `$${shipping}`;
    if (cartTotalEl) cartTotalEl.textContent = `$${total}`;
}

function renderCart(): void {
    const cart = loadCart();
    const tbody = document.getElementById('cartBody') as HTMLTableSectionElement | null;
    const cartEmpty = document.getElementById('cartEmpty') as HTMLParagraphElement | null;
    const cartTable = document.getElementById('cartTable') as HTMLTableElement | null;
    const cartActionsEl = document.querySelector<HTMLElement>('.cart-actions');
    const cartSummary = document.querySelector<HTMLElement>('.cart-summary');

    if (!tbody) return;

    if (cart.length === 0) {
        if (cartTable) cartTable.style.display = 'none';
        if (cartEmpty) cartEmpty.removeAttribute('hidden');
        if (cartActionsEl) cartActionsEl.style.display = 'none';
        if (cartSummary) cartSummary.style.display = 'none';
    } else {
        if (cartTable) cartTable.style.display = '';
        if (cartEmpty) cartEmpty.setAttribute('hidden', '');
        if (cartActionsEl) cartActionsEl.style.display = '';
        if (cartSummary) cartSummary.style.display = '';

        tbody.innerHTML = cart.map((item, idx) => `
            <tr>
                <td><img src="${item.imageUrl}" alt="${item.name}"></td>
                <td>${item.name}</td>
                <td>$${item.price}</td>
                <td>
                    <div class="qty-control">
                        <button class="qty-btn qty-btn--minus" data-index="${idx}" aria-label="Decrease quantity">&#8722;</button>
                        <span class="qty-value">${item.quantity}</span>
                        <button class="qty-btn qty-btn--plus" data-index="${idx}" aria-label="Increase quantity">+</button>
                    </div>
                </td>
                <td>$${item.price * item.quantity}</td>
                <td>
                    <button class="delete-btn" data-index="${idx}" aria-label="Remove item">${trashIcon()}</button>
                </td>
            </tr>`).join('');

        tbody.querySelectorAll<HTMLButtonElement>('.qty-btn--minus').forEach(btn => {
            btn.addEventListener('click', () => {
                const idx = parseInt(btn.dataset['index'] ?? '0');
                const c = loadCart();
                if (c[idx].quantity > 1) {
                    c[idx].quantity--;
                } else {
                    c.splice(idx, 1);
                }
                saveCart(c);
                renderCart();
            });
        });

        tbody.querySelectorAll<HTMLButtonElement>('.qty-btn--plus').forEach(btn => {
            btn.addEventListener('click', () => {
                const idx = parseInt(btn.dataset['index'] ?? '0');
                const c = loadCart();
                c[idx].quantity++;
                saveCart(c);
                renderCart();
            });
        });

        tbody.querySelectorAll<HTMLButtonElement>('.delete-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const idx = parseInt(btn.dataset['index'] ?? '0');
                const c = loadCart();
                c.splice(idx, 1);
                saveCart(c);
                renderCart();
            });
        });
    }

    updateSummary(cart);
    updateCartCounter(cart);
}

function showThankYou(): void {
    const cartTable = document.getElementById('cartTable') as HTMLTableElement | null;
    const cartEmpty = document.getElementById('cartEmpty') as HTMLParagraphElement | null;
    const cartActionsEl = document.querySelector<HTMLElement>('.cart-actions');
    const summary = document.querySelector<HTMLElement>('.cart-summary');

    if (cartTable) cartTable.style.display = 'none';
    if (cartActionsEl) cartActionsEl.style.display = 'none';
    if (cartEmpty) {
        cartEmpty.textContent = 'Thank you for your purchase.';
        cartEmpty.removeAttribute('hidden');
    }
    if (summary) summary.style.display = 'none';

    updateCartCounter([]);
}

function init(): void {
    renderCart();

    document.getElementById('clearCart')?.addEventListener('click', () => {
        saveCart([]);
        renderCart();
    });

    document.getElementById('checkoutBtn')?.addEventListener('click', () => {
        saveCart([]);
        showThankYou();
    });
}

init();
