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
                <button class="btn btn--primary add-to-cart-btn">Add To Cart</button>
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

    const luggageSets = allProducts.filter(p => p.category === 'luggage sets');
    const topProducts = [...luggageSets]
        .sort(() => Math.random() - 0.5)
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

function getDropdownValue(id: string): string {
    const btn = document.querySelector<HTMLButtonElement>(`#${id} > button`);
    return btn?.dataset['value'] ?? '';
}

function setDropdownValue(id: string, value: string): void {
    const dropdown = document.getElementById(id);
    if (!dropdown) return;
    const btn = dropdown.querySelector<HTMLButtonElement>(':scope > button');
    if (!btn) return;
    dropdown.querySelectorAll<HTMLLIElement>('.dropdown-menu li').forEach(li => {
        const liValue = li.dataset['value'] ?? '';
        li.classList.toggle('active', liValue === value);
        if (liValue === value) btn.textContent = li.textContent ?? '';
    });
    btn.dataset['value'] = value;
    dropdown.classList.toggle('filter-active', value !== '');
}

function initDropdowns(): void {
    ['filterSize', 'filterColor', 'filterCategory', 'filterSales'].forEach(id => {
        const dropdown = document.getElementById(id);
        if (!dropdown) return;

        const menu = dropdown.querySelector<HTMLUListElement>('.dropdown-menu');
        dropdown.addEventListener('mouseleave', () => {
            if (menu) {
                menu.style.display = ''; 
            }
        });
        dropdown.querySelectorAll<HTMLLIElement>('.dropdown-menu li').forEach(li => {
            li.addEventListener('click', () => {
                setDropdownValue(id, li.dataset['value'] ?? '');
                update();

                if (menu) {
                    menu.style.display = 'none';
                }
            });
        });
    });
}

function updateFilterHighlights(): void {
    ['filterSize', 'filterColor', 'filterCategory', 'filterSales'].forEach(id => {
        const dropdown = document.getElementById(id);
        if (!dropdown) return;
        dropdown.classList.toggle('filter-active', getDropdownValue(id) !== '');
    });
}

function showNotFoundModal(): void {
    const modal = document.getElementById('notFoundModal');
    if (modal) modal.setAttribute('aria-hidden', 'false');
}

function closeNotFoundModal(): void {
    const modal = document.getElementById('notFoundModal');
    if (modal) modal.setAttribute('aria-hidden', 'true');
}

function update(fromSearch: boolean = false): void {
    const sortSelect = document.getElementById('sortSelect') as HTMLSelectElement | null;
    const searchInput = document.getElementById('searchInput') as HTMLInputElement | null;

    const query = searchInput?.value.toLowerCase().trim() ?? '';
    const sortValue = sortSelect?.value ?? 'default';
    const sizeVal = getDropdownValue('filterSize');
    const colorVal = getDropdownValue('filterColor');
    const categoryVal = getDropdownValue('filterCategory');
    const salesVal = getDropdownValue('filterSales');

    let result = [...allProducts];
    if (query) result = result.filter(p => p.name.toLowerCase().includes(query));
    if (sizeVal) result = result.filter(p => p.size === sizeVal);
    if (colorVal) result = result.filter(p => p.color === colorVal);
    if (categoryVal) result = result.filter(p => p.category === categoryVal);
    if (salesVal === 'true') result = result.filter(p => p.salesStatus === true);
    else if (salesVal === 'false') result = result.filter(p => p.salesStatus === false);
    result = applySort(result, sortValue);
    filteredProducts = result;
    currentPage = 1;
    updateFilterHighlights();
    renderGrid();

    if (fromSearch && query && filteredProducts.length === 1) {
        window.location.href = `product.html?id=${filteredProducts[0]!.id}`;
        return;
    }
    if (fromSearch && filteredProducts.length === 0) {
        showNotFoundModal();
    }
}

async function init(): Promise<void> {
    const urlCategory = new URLSearchParams(window.location.search).get('category');

    const res = await fetch('../assets/data.json');
    const json = await res.json() as { data: Product[] };
    allProducts = json.data;

    if (urlCategory) {
        setDropdownValue('filterCategory', urlCategory);
        const cleanUrl = new URL(window.location.href);
        cleanUrl.searchParams.delete('category');
        history.replaceState(null, '', cleanUrl.toString());
    }

    renderSidebar();
    initDropdowns();
    update();

    document.getElementById('notFoundClose')?.addEventListener('click', closeNotFoundModal);
    document.getElementById('notFoundBtn')?.addEventListener('click', closeNotFoundModal);
    document.getElementById('notFoundOverlay')?.addEventListener('click', closeNotFoundModal);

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

    document.getElementById('sortSelect')?.addEventListener('change', () => update());
    document.getElementById('searchBtn')?.addEventListener('click', () => update(true));

    let searchTimeout: ReturnType<typeof setTimeout>;
    const searchInput = document.getElementById('searchInput') as HTMLInputElement | null;

    searchInput?.addEventListener('input', () => {
        clearTimeout(searchTimeout);
        searchTimeout = setTimeout(() => {
            update(true);
        }, 300);
    });

    document.getElementById('clearFilters')?.addEventListener('click', () => {
        setDropdownValue('filterSize', '');
        setDropdownValue('filterColor', '');
        setDropdownValue('filterCategory', '');
        setDropdownValue('filterSales', '');
        update();
    });

    const hideFiltersBtn = document.getElementById('hideFilters') as HTMLButtonElement | null;
    const filtersRow = document.getElementById('filtersRow') as HTMLElement | null;
    hideFiltersBtn?.addEventListener('click', () => {
        if (!filtersRow || !hideFiltersBtn) return;
        const isHidden = filtersRow.classList.toggle('catalog-filters__row--hidden');
        hideFiltersBtn.textContent = isHidden ? 'SHOW FILTERS' : 'HIDE FILTERS';
    });
}

init();
