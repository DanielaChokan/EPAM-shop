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

function resolveImageUrl(imageUrl: string): string {
    return imageUrl.replace(/^\.\.\//, '');
}

function renderProductCard(p: Product): string {
    const imgSrc = resolveImageUrl(p.imageUrl);
    return `
        <a class="product-card" href="html/product.html?id=${p.id}">
            <div class="product-card__img-wrapper">
                ${p.salesStatus ? '<span class="product-card__badge">SALE</span>' : ''}
                <img class="product-card__img" src="${imgSrc}" alt="${p.name}">
            </div>
            <div class="product-card__body">
                <p class="product-card__name">${p.name}</p>
                <p class="product-card__price">$${p.price}</p>
                <button class="btn btn--primary add-to-cart-btn" data-id="${p.id}">Add To Cart</button>
            </div>
        </a>`;
}

function renderNewArrivalCard(p: Product): string {
    const imgSrc = resolveImageUrl(p.imageUrl);
    return `
        <div class="product-card">
            <div class="product-card__img-wrapper">
                ${p.salesStatus ? '<span class="product-card__badge">SALE</span>' : ''}
                <img class="product-card__img" src="${imgSrc}" alt="${p.name}">
            </div>
            <div class="product-card__body">
                <p class="product-card__name">${p.name}</p>
                <p class="product-card__price">$${p.price}</p>
                <div class="product-card__actions">
                    <a class="btn btn--primary view-product-btn" href="html/product.html?id=${p.id}">View Product</a>
                </div>
            </div>
        </div>`;
}

async function loadProducts(): Promise<void> {
    const res = await fetch('assets/data.json');
    const json = await res.json() as { data: Product[] };
    const all: Product[] = json.data;

    const selectedGrid = document.getElementById('selectedProducts');
    if (selectedGrid) {
        const selected = all.filter(p => p.blocks.includes('Selected Products'));
        selectedGrid.innerHTML = selected.map(renderProductCard).join('');
    }

    const newGrid = document.getElementById('newProducts');
    if (newGrid) {
        const newArrivals = all.filter(p => p.blocks.includes('New Products Arrival'));
        newGrid.innerHTML = newArrivals.map(renderNewArrivalCard).join('');
    }

    document.querySelectorAll<HTMLButtonElement>('.add-to-cart-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            const id = btn.dataset['id'];
            const product = all.find(p => p.id === id);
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
    });
}

function initCategoriesSlider(): void {
    const track = document.getElementById("categoriesSlider") as HTMLElement | null;
    const wrapper = document.querySelector(".categories__track-wrapper") as HTMLElement | null;
    const prevBtn = document.getElementById("sliderPrev") as HTMLButtonElement | null;
    const nextBtn = document.getElementById("sliderNext") as HTMLButtonElement | null;

    if (!track || !wrapper || !prevBtn || !nextBtn) return;

    const trackEl: HTMLElement = track;
    const wrapperEl: HTMLElement = wrapper;

    const cards = Array.from(trackEl.querySelectorAll<HTMLElement>(".category-card"));
    let isAnimating = false;

    function getVisibleCount(): number {
        if (window.innerWidth <= 768) return 1;
        if (window.innerWidth <= 1024) return 2;
        return 4;
    }

    function setCardWidths(): void {
        const count = getVisibleCount();
        const gap = 16;
        const totalGap = (count - 1) * gap;
        const cardWidth = (wrapperEl.offsetWidth - totalGap) / count;
        cards.forEach((c) => {
            c.style.flex = `0 0 ${cardWidth}px`;
            c.style.width = `${cardWidth}px`;
        });
    }

    function getStep(): number {
        const count = getVisibleCount();
        const gap = 16;
        const totalGap = (count - 1) * gap;
        return (wrapperEl.offsetWidth - totalGap) / count + gap;
    }

    function goNext(): void {
        if (isAnimating) return;
        isAnimating = true;
        const step = getStep();

        trackEl.style.transition = "transform 0.4s ease";
        trackEl.style.transform = `translateX(-${step}px)`;

        trackEl.addEventListener(
            "transitionend",
            () => {
                const first = cards.shift()!;
                trackEl.appendChild(first);
                cards.push(first);
                trackEl.style.transition = "none";
                trackEl.style.transform = "translateX(0)";
                void trackEl.offsetHeight;
                isAnimating = false;
            },
            { once: true }
        );
    }

    function goPrev(): void {
        if (isAnimating) return;
        isAnimating = true;
        const step = getStep();

        const last = cards.pop()!;
        trackEl.insertBefore(last, trackEl.firstChild);
        cards.unshift(last);

        trackEl.style.transition = "none";
        trackEl.style.transform = `translateX(-${step}px)`;
        void trackEl.offsetHeight;

        trackEl.style.transition = "transform 0.4s ease";
        trackEl.style.transform = "translateX(0)";

        trackEl.addEventListener(
            "transitionend",
            () => {
                isAnimating = false;
            },
            { once: true }
        );
    }

    setCardWidths();
    nextBtn.addEventListener("click", goNext);
    prevBtn.addEventListener("click", goPrev);

    window.addEventListener("resize", () => {
        setCardWidths();
        trackEl.style.transition = "none";
        trackEl.style.transform = "translateX(0)";
    });
}

document.addEventListener("DOMContentLoaded", () => {
    updateCartCounter(loadCart());
    loadProducts();
    initCategoriesSlider();
});
