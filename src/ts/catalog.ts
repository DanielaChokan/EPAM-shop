import { addToCart, loadCart, updateCartCounter } from './cart-utils.js';

interface Product {
    id: string;
    name: string;
    price: number;
    imageUrl: string;
    category: string;
    color: string;
    size: string;
    salesStatus: boolean;
    rating: number;
    popularity: number;
    blocks: string[];
}

const ITEMS_PER_PAGE = 12;

let allProducts: Product[] = [];
let filteredProducts: Product[] = [];
let currentPage = 1;

function renderStars(rating: number): string {
    let stars = '';
    for (let i = 1; i <= 5; i++) {
        stars += i <= Math.round(rating) ? '★' : '☆';
    }
    return `<span class="stars">${stars}</span>`;
}

function renderCard(product: Product): string {
    return `
        <a class="product-card" href="product.html?id=${product.id}" data-product-id="${product.id}">
            <div class="product-card__img-wrapper">
                ${product.salesStatus ? '<span class="product-card__badge">SALE</span>' : ''}
                <img class="product-card__img" src="${product.imageUrl}" alt="${product.name}">
            </div>
            <div class="product-card__body">
                <p class="product-card__name">${product.name}</p>
                <p class="product-card__price">$${product.price}</p>
                <button class="btn btn--primary add-to-cart-btn" onclick="event.preventDefault();event.stopPropagation()">Add To Cart</button>
            </div>
        </a>`;
}

function renderGrid(): void {
    const grid = document.getElementById('catalogGrid');
    const showing = document.getElementById('catalogShowing');
    const pagination = document.getElementById('pagination');
    if (!grid || !showing || !pagination) return;

    const total = filteredProducts.length;
    const totalPages = Math.ceil(total / ITEMS_PER_PAGE);
    const start = (currentPage - 1) * ITEMS_PER_PAGE;
    const end = Math.min(start + ITEMS_PER_PAGE, total);
    const pageProducts = filteredProducts.slice(start, end);

    showing.textContent = total > 0
        ? `Showing ${start + 1}-${end} Of ${total} Results`
        : 'No results found';

    grid.innerHTML = pageProducts.map(p => renderCard(p)).join('');

    let paginationHTML = '';
    if (currentPage > 1) {
        paginationHTML += `<button class="pagination__prev" data-page="${currentPage - 1}">‹ PREV</button>`;
    }
    for (let i = 1; i <= totalPages; i++) {
        paginationHTML += `<button class="${i === currentPage ? 'active' : ''}" data-page="${i}">${i}</button>`;
    }
    if (currentPage < totalPages) {
        paginationHTML += `<button class="pagination__next" data-page="${currentPage + 1}">NEXT ›</button>`;
    }
    pagination.innerHTML = paginationHTML;

    pagination.querySelectorAll('button').forEach(btn => {
        btn.addEventListener('click', () => {
            currentPage = parseInt((btn as HTMLElement).dataset['page'] ?? '1');
            renderGrid();
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    });
}

function renderSidebar(): void {
    const container = document.getElementById('topBestSets');
    if (!container) return;

    const topProducts = [...allProducts]
        .filter(p => p.category === 'luggage sets')
        .sort((a, b) => b.rating - a.rating)
        .slice(0, 5);

    container.innerHTML = topProducts.map(p => `
        <div class="top-best-item">
            <img src="${p.imageUrl}" alt="${p.name}">
            <div class="top-best-info">
                <p>${p.name}</p>
                <div>${renderStars(p.rating)}</div>
                <p class="top-best-price">$${p.price}</p>
            </div>
        </div>`).join('');
}

function applySort(products: Product[], sortValue: string): Product[] {
    const sorted = [...products];
    switch (sortValue) {
        case 'price-asc': return sorted.sort((a, b) => a.price - b.price);
        case 'price-desc': return sorted.sort((a, b) => b.price - a.price);
        case 'popularity': return sorted.sort((a, b) => b.popularity - a.popularity);
        case 'rating': return sorted.sort((a, b) => b.rating - a.rating);
        default: return sorted;
    }
}

function update(): void {
    const sortSelect = document.getElementById('sortSelect') as HTMLSelectElement | null;
    const searchInput = document.getElementById('searchInput') as HTMLInputElement | null;
    const query = searchInput?.value.toLowerCase().trim() ?? '';
    const sortValue = sortSelect?.value ?? 'default';

    let result = [...allProducts];
    if (query) result = result.filter(p => p.name.toLowerCase().includes(query));
    result = applySort(result, sortValue);
    filteredProducts = result;
    currentPage = 1;
    renderGrid();
}

async function init(): Promise<void> {
    const urlCategory = new URLSearchParams(window.location.search).get('category');

    const res = await fetch('../assets/data.json');
    const json = await res.json() as { data: Product[] };
    allProducts = json.data;

    if (urlCategory) {
        filteredProducts = allProducts.filter(p => p.category === urlCategory);
    } else {
        filteredProducts = [...allProducts];
    }

    renderSidebar();
    renderGrid();

    document.getElementById('catalogGrid')?.addEventListener('click', (e: Event) => {
        const target = e.target as HTMLElement;
        if (!target.classList.contains('add-to-cart-btn')) return;
        e.preventDefault();
        e.stopPropagation();
        const card = target.closest<HTMLElement>('[data-product-id]');
        if (!card) return;
        const product = allProducts.find(p => p.id === card.dataset['productId']);
        if (!product) return;
        addToCart({
            id: product.id,
            name: product.name,
            price: product.price,
            imageUrl: product.imageUrl,
            color: product.color,
            size: product.size,
            quantity: 1
        });
    });

    updateCartCounter(loadCart());

    document.getElementById('sortSelect')?.addEventListener('change', update);
    document.getElementById('searchBtn')?.addEventListener('click', update);
    (document.getElementById('searchInput') as HTMLInputElement | null)
        ?.addEventListener('keydown', (e: KeyboardEvent) => {
            if (e.key === 'Enter') update();
        });
}

init();
