function setActiveNavLink(): void {
    const path = window.location.pathname;
    const currentFile = path.split('/').pop() || 'index.html';

    document.querySelectorAll<HTMLAnchorElement>('.nav__list > li > a').forEach(link => {
        const href = link.getAttribute('href')?.split('?')[0] ?? '';
        const linkFile = href.split('/').pop() || 'index.html';

        if (linkFile === currentFile) {
            link.classList.add('active');
        }
    });
}

setActiveNavLink();

function initCartCounter(): void {
    try {
        const cart = JSON.parse(localStorage.getItem('cart') ?? '[]') as Array<{ quantity: number }>;
        const total = cart.reduce((sum, item) => sum + item.quantity, 0);
        const counter = document.getElementById('cartCounter');
        if (!counter) return;
        counter.textContent = String(total);
        counter.style.display = total > 0 ? '' : 'none';
    } catch {
    }
}

initCartCounter();
