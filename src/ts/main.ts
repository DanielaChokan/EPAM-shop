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

function initMobileNav(): void {
    const hamburger = document.getElementById('hamburger');
    const navList = document.getElementById('navList');
    if (!hamburger || !navList) return;

    const closeMenu = (): void => {
        navList.classList.remove('is-open');
        hamburger.setAttribute('aria-expanded', 'false');
    };

    const toggleMenu = (): void => {
        const isOpen = navList.classList.toggle('is-open');
        hamburger.setAttribute('aria-expanded', String(isOpen));
    };

    hamburger.setAttribute('aria-controls', 'navList');
    hamburger.setAttribute('aria-expanded', 'false');

    hamburger.addEventListener('click', event => {
        event.stopPropagation();
        toggleMenu();
    });

    document.addEventListener('click', event => {
        const target = event.target as Node;
        if (!navList.contains(target) && !hamburger.contains(target)) {
            closeMenu();
        }
    });

    navList.querySelectorAll<HTMLAnchorElement>('a').forEach(link => {
        link.addEventListener('click', () => {
            if (window.innerWidth <= 1024) {
                closeMenu();
            }
        });
    });

    navList.querySelectorAll<HTMLAnchorElement>('.has-dropdown > a').forEach(link => {
        link.addEventListener('click', event => {
            if (window.innerWidth <= 1024) {
                event.preventDefault();
                link.parentElement?.classList.toggle('is-open');
            }
        });
    });

    window.addEventListener('resize', () => {
        if (window.innerWidth > 1024) {
            closeMenu();
            navList.querySelectorAll('.has-dropdown').forEach(item => {
                item.classList.remove('is-open');
            });
        }
    });
}

initMobileNav();

function initCartCounter(): void {
    try {
        const cart = JSON.parse(localStorage.getItem('cart') ?? '[]') as Array<{ quantity: number }>;
        const total = cart.reduce((sum, item) => sum + item.quantity, 0);
        const counter = document.getElementById('cartCounter');
        if (!counter) return;
        counter.textContent = String(total);
        counter.style.display = total > 0 ? '' : 'none';
    } catch (error) {
        console.error('Failed to read cart data from localStorage.', error);
    }
}

initCartCounter();

function initLoginModal(): void {
    const accountBtn = document.getElementById('accountBtn');
    const modal = document.getElementById('loginModal');
    if (!accountBtn || !modal) return;

    const form = modal.querySelector<HTMLFormElement>('#loginForm');
    const emailInput = modal.querySelector<HTMLInputElement>('#loginEmail');
    const passwordInput = modal.querySelector<HTMLInputElement>('#loginPassword');
    const emailError = modal.querySelector<HTMLElement>('#loginEmailError');
    const passwordError = modal.querySelector<HTMLElement>('#loginPasswordError');
    const toggleBtn = modal.querySelector<HTMLButtonElement>('#loginToggle');
    const closeBtn = modal.querySelector<HTMLButtonElement>('#loginClose');
    const overlay = modal.querySelector<HTMLElement>('.modal__overlay');
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    const setModalState = (isOpen: boolean): void => {
        modal.setAttribute('aria-hidden', isOpen ? 'false' : 'true');
        document.body.style.overflow = isOpen ? 'hidden' : '';
        if (!isOpen) return;
        clearErrors();
        form?.reset();
        if (passwordInput) passwordInput.type = 'password';
        if (toggleBtn) {
            toggleBtn.setAttribute('aria-pressed', 'false');
            toggleBtn.setAttribute('aria-label', 'Show password');
            const eyeOpen = toggleBtn.querySelector<SVGElement>('.eye-icon--open');
            const eyeClosed = toggleBtn.querySelector<SVGElement>('.eye-icon--closed');
            if (eyeOpen) eyeOpen.style.display = '';
            if (eyeClosed) eyeClosed.style.display = 'none';
        }
    };

    const clearErrors = (): void => {
        if (emailError) emailError.textContent = '';
        if (passwordError) passwordError.textContent = '';
        emailInput?.classList.remove('is-invalid');
        passwordInput?.classList.remove('is-invalid');
    };

    const openModal = (): void => setModalState(true);
    const closeModal = (): void => setModalState(false);

    accountBtn.addEventListener('click', openModal);
    overlay?.addEventListener('click', closeModal);
    closeBtn?.addEventListener('click', closeModal);

    toggleBtn?.addEventListener('click', () => {
        if (!passwordInput || !toggleBtn) return;
        const isHidden = passwordInput.type === 'password';
        passwordInput.type = isHidden ? 'text' : 'password';
        toggleBtn.setAttribute('aria-pressed', isHidden ? 'true' : 'false');
        toggleBtn.setAttribute('aria-label', isHidden ? 'Hide password' : 'Show password');
        const eyeOpen = toggleBtn.querySelector<SVGElement>('.eye-icon--open');
        const eyeClosed = toggleBtn.querySelector<SVGElement>('.eye-icon--closed');
        if (eyeOpen) eyeOpen.style.display = isHidden ? 'none' : '';
        if (eyeClosed) eyeClosed.style.display = isHidden ? '' : 'none';
    });

    form?.addEventListener('submit', event => {
        event.preventDefault();
        if (!emailInput || !passwordInput) return;
        clearErrors();

        let isValid = true;
        const emailValue = emailInput.value.trim();
        const passwordValue = passwordInput.value.trim();

        if (!emailPattern.test(emailValue)) {
            isValid = false;
            if (emailError) emailError.textContent = 'Enter a valid email address.';
            emailInput.classList.add('is-invalid');
        }

        if (!passwordValue) {
            isValid = false;
            if (passwordError) passwordError.textContent = 'Password is required.';
            passwordInput.classList.add('is-invalid');
        }

        if (isValid) {
            closeModal();
        }
    });
}

initLoginModal();
