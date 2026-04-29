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

function renderStars(rating: number): string {
    let stars = '';
    for (let i = 1; i <= 5; i++) {
        stars += i <= Math.round(rating) ? '★' : '☆';
    }
    return stars;
}

function renderAlsoLikeCard(p: Product): string {
    return `
        <a class="product-card" href="product.html?id=${p.id}">
            <div class="product-card__img-wrapper">
                ${p.salesStatus ? '<span class="product-card__badge">SALE</span>' : ''}
                <img class="product-card__img" src="${p.imageUrl}" alt="${p.name}">
            </div>
            <div class="product-card__body">
                <p class="product-card__name">${p.name}</p>
                <p class="product-card__price">$${p.price}</p>
                <button class="btn btn--primary also-like__add-btn" data-id="${p.id}" onclick="event.preventDefault();event.stopPropagation()">Add To Cart</button>
            </div>
        </a>`;
}

async function init(): Promise<void> {
    const id = new URLSearchParams(window.location.search).get('id');
    const res = await fetch('../assets/data.json');
    const json = await res.json() as { data: Product[] };
    const all: Product[] = json.data;

    if (id) {
        const product = all.find(p => p.id === id);
        if (product) {
            (document.getElementById('productName') as HTMLElement).textContent = product.name;
            (document.getElementById('productPrice') as HTMLElement).textContent = `$${product.price}`;
            (document.getElementById('productMainImg') as HTMLImageElement).src = product.imageUrl;

            const descProductName = document.getElementById('descProductName');
            if (descProductName) {
                descProductName.textContent = product.name;
            }

            const reviewTitle = document.getElementById('reviewTitle');
            if (reviewTitle) {
                reviewTitle.textContent = `1 review for ${product.name}`;
            }

            const ratingEl = document.getElementById('productRating');
            if (ratingEl) {
                ratingEl.innerHTML = `
                    <span class="product-rating__stars">${renderStars(product.rating)}</span>
                    <span class="product-rating__count">(1 Clients Review)</span>`;
            }

            const setSelect = (id: string, value: string) => {
                const sel = document.getElementById(id) as HTMLSelectElement | null;
                if (!sel) return;
                const lower = value.toLowerCase();
                Array.from(sel.options).forEach(opt => {
                    if (opt.value.toLowerCase() === lower || opt.text.toLowerCase() === lower) {
                        sel.value = opt.value;
                    }
                });
            };
            setSelect('productSize', product.size);
            setSelect('productColor', product.color);
            setSelect('productCategory', product.category);

            const thumbs = document.getElementById('productThumbs');
            if (thumbs) {
                const galleryImages = [
                    product.imageUrl,
                    '../assets/images/suitcase-detail1.png',
                    '../assets/images/suitcase-detail2.png',
                    '../assets/images/suitcase-detail3.png',
                ];
                thumbs.innerHTML = galleryImages
                    .map(src => `<img src="${src}" alt="${product.name}">`)
                    .join('');
                thumbs.querySelectorAll('img').forEach((img, i) => {
                    if (i === 0) img.classList.add('active');
                    img.addEventListener('click', () => {
                        (document.getElementById('productMainImg') as HTMLImageElement).src = img.src;
                        thumbs.querySelectorAll('img').forEach(t => t.classList.remove('active'));
                        img.classList.add('active');
                    });
                });
            }
        }
    }

    const alsoLike = document.getElementById('alsoLike');
    if (alsoLike) {
        const others = all.filter(p => p.id !== id).sort(() => Math.random() - 0.5).slice(0, 4);
        alsoLike.innerHTML = others.map(renderAlsoLikeCard).join('');
        alsoLike.querySelectorAll<HTMLButtonElement>('.also-like__add-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                const pid = btn.dataset['id'];
                const p = all.find(x => x.id === pid);
                if (p) {
                    addToCart({
                        id: p.id,
                        name: p.name,
                        price: p.price,
                        imageUrl: p.imageUrl,
                        color: p.color,
                        size: p.size,
                        quantity: 1
                    });
                    updateCartCounter(loadCart());
                }
            });
        });
    }

    let selectedStars = 0;
    const starPicker = document.getElementById('starPicker');
    if (starPicker) {
        const stars = starPicker.querySelectorAll<HTMLSpanElement>('span');

        stars.forEach(star => {
            star.addEventListener('mouseenter', () => {
                const val = Number(star.dataset['value']);
                stars.forEach(s => s.classList.toggle('active', Number(s.dataset['value']) <= val));
            });
            star.addEventListener('click', () => {
                selectedStars = Number(star.dataset['value']);
                stars.forEach(s => s.classList.toggle('active', Number(s.dataset['value']) <= selectedStars));
            });
        });

        starPicker.addEventListener('mouseleave', () => {
            stars.forEach(s => s.classList.toggle('active', Number(s.dataset['value']) <= selectedStars));
        });
    }

    const qtyInput = document.getElementById('qtyInput') as HTMLInputElement | null;
    const qtyMinus = document.getElementById('qtyMinus');
    const qtyPlus = document.getElementById('qtyPlus');

    qtyMinus?.addEventListener('click', () => {
        if (!qtyInput) return;
        const val = parseInt(qtyInput.value);
        if (val > 1) qtyInput.value = String(val - 1);
    });

    qtyPlus?.addEventListener('click', () => {
        if (!qtyInput) return;
        qtyInput.value = String(parseInt(qtyInput.value) + 1);
    });

    const addToCartBtn = document.getElementById('addToCartBtn');
    if (addToCartBtn && id) {
        const product = all.find(p => p.id === id);
        if (product) {
            addToCartBtn.addEventListener('click', () => {
                const sizeEl = document.getElementById('productSize') as HTMLSelectElement | null;
                const colorEl = document.getElementById('productColor') as HTMLSelectElement | null;
                const qty = qtyInput ? Math.max(1, parseInt(qtyInput.value) || 1) : 1;
                addToCart({
                    id: product.id,
                    name: product.name,
                    price: product.price,
                    imageUrl: product.imageUrl,
                    color: colorEl?.value || product.color,
                    size: sizeEl?.value || product.size,
                    quantity: qty
                });
            });
        }
    }

    updateCartCounter(loadCart());

    const reviewForm = document.getElementById('reviewForm') as HTMLFormElement | null;
    const reviewStatus = document.getElementById('reviewStatus');
    if (reviewForm && reviewStatus) {
        reviewForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const nameVal = (document.getElementById('reviewName') as HTMLInputElement).value.trim();
            const textVal = (document.getElementById('reviewText') as HTMLTextAreaElement).value.trim();

            if (!nameVal || !textVal) {
                reviewStatus.textContent = 'Please fill in all required fields (Name and Review).';
                reviewStatus.className = 'form-status form-status--error';
                return;
            }

            reviewStatus.textContent = 'Thank you! Your review has been submitted successfully.';
            reviewStatus.className = 'form-status form-status--success';
            reviewForm.reset();
            selectedStars = 0;
            starPicker?.querySelectorAll('span').forEach(s => s.classList.remove('active'));
        });
    }

    document.querySelectorAll<HTMLButtonElement>('.tab').forEach(tab => {
        tab.addEventListener('click', () => {
            document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
            document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
            tab.classList.add('active');
            const target = document.getElementById(`tab-${tab.dataset['tab']}`);
            if (target) target.classList.add('active');
        });
    });
}

init();
