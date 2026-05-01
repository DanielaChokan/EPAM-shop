function getBasePath(): string {
    const path = window.location.pathname;
    return path.includes('/html/') ? '../' : './';
}

function buildHeader(base: string): string {
    return `
<header class="header">
    <div class="header__top">
        <div class="container header__top-inner">
            <div class="header__socials">
                <a href="#"><img src="${base}assets/icons/facebook.png" alt="Facebook"></a>
                <a href="#"><img src="${base}assets/icons/twitter.png" alt="Twitter"></a>
                <a href="#"><img src="${base}assets/icons/instagram.png" alt="Instagram"></a>
            </div>
            <a href="${base}index.html" class="header__logo">
                <img src="${base}assets/icons/logo.png" alt="Best Shop">
                <span>BEST SHOP</span>
            </a>
            <div class="header__actions">
                <button class="header__account" id="accountBtn" aria-label="Account">
                    <img src="${base}assets/icons/user.png" alt="Account">
                </button>
                <a href="${base}html/cart.html" class="header__cart" aria-label="Cart">
                    <img src="${base}assets/icons/shopping-cart.png" alt="Cart">
                    <span class="cart-counter" id="cartCounter">0</span>
                </a>
                <button class="hamburger" id="hamburger" aria-label="Menu">&#9776;</button>
            </div>
        </div>
    </div>
    <nav class="header__nav">
        <div class="container">
            <ul class="nav__list" id="navList">
                <li><a href="${base}index.html">Home</a></li>
                <li class="has-dropdown">
                    <a href="${base}html/catalog.html">Catalog</a>
                    <ul class="dropdown">
                        <li><a href="${base}html/catalog.html?category=suitcases">Suitcases</a></li>
                        <li><a href="${base}html/catalog.html?category=carry-ons">Carry-ons</a></li>
                        <li><a href="${base}html/catalog.html?category=luggage+sets">Luggage Sets</a></li>
                        <li><a href="${base}html/catalog.html?category=kids%27+luggage">Kids' Luggage</a></li>
                    </ul>
                </li>
                <li><a href="${base}html/about.html">About Us</a></li>
                <li><a href="${base}html/contact.html">Contact Us</a></li>
            </ul>
        </div>
    </nav>
</header>`;
}

function buildFooter(base: string): string {
    return `
<footer class="footer">
    <div class="footer__benefits">
        <div class="container">
            <div class="footer__benefits-label">Our Benefits</div>
            <div class="footer__benefits-grid">
                <div class="benefit">
                    <img src="${base}assets/icons/benefit1.png" alt="">
                    <p>Velit nisl sodales eget donec quis, volutpat orci.</p>
                </div>
                <div class="benefit">
                    <img src="${base}assets/icons/benefit2.png" alt="">
                    <p>Dolor av varius. Morbi fermentum velit nisl.</p>
                </div>
                <div class="benefit">
                    <img src="${base}assets/icons/benefit3.png" alt="">
                    <p>Malesuada fames ac ante ipsum primis in faucibus.</p>
                </div>
                <div class="benefit">
                    <img src="${base}assets/icons/benefit4.png" alt="">
                    <p>Nisl sodales eget donec quis, volutpat orci.</p>
                </div>
            </div>
        </div>
    </div>
    <div class="footer__main">
        <div class="container footer__inner">
            <div class="footer__left">
                <div class="footer__columns">
                    <div class="footer__col">
                        <h4><a href="${base}html/about.html">About Us</a></h4>
                        <ul>
                            <li><a href="#">Organisation</a></li>
                            <li><a href="#">Partners</a></li>
                            <li><a href="#">Clients</a></li>
                        </ul>
                    </div>
                    <div class="footer__col">
                        <h4>Interesting Links</h4>
                        <ul>
                            <li><a href="#">Photo Gallery</a></li>
                            <li><a href="#">Our Team</a></li>
                            <li><a href="#">Socials</a></li>
                        </ul>
                    </div>
                    <div class="footer__col">
                        <h4>Achievements</h4>
                        <ul>
                            <li><a href="#">Winning Awards</a></li>
                            <li><a href="#">Press</a></li>
                            <li><a href="#">Our Amazing Clients</a></li>
                        </ul>
                    </div>
                </div>
                <div class="footer__shipping">
                    <h4>Shipping Information</h4>
                    <p>Nulla eleifend pulvinar purus, molestie euismod odio imperdiet ac. Ut sit amet erat nec nibh rhoncus
                        varius in non lorem. Donec interdum, lectus in convallis pulvinar, enim elit porta sapien, vel
                        finibus erat felis sed neque. Etiam aliquet neque sagittis erat tincidunt aliquam.</p>
                </div>
            </div>
            <div class="footer__col footer__col--contact">
                <h4><a href="${base}html/contact.html">Contact Us</a></h4>
                <p>Bendum dolor eu varius. Morbi fermentum velitsodales egetonec. volutpat orci. Sed ipsum felis,
                    tristique egestas et, convallis ac velitn consequat nec luctus.</p>
                <div class="footer__contact-details">
                    <div class="footer__contact-item">
                        <div class="footer__contact-icon"><img src="${base}assets/icons/phone.png" alt="Phone"></div>
                        <span>Phone: (+63) 236 6322</span>
                    </div>
                    <div class="footer__contact-item">
                        <div class="footer__contact-icon"><img src="${base}assets/icons/mail.png" alt="Email"></div>
                        <span>public@news.com</span>
                    </div>
                    <div class="footer__contact-item">
                        <div class="footer__contact-icon"><img src="${base}assets/icons/clock.png" alt="Hours"></div>
                        <span>Mon - Fri: 10am - 6pm<br>Sat - Sun: 10am - 6pm</span>
                    </div>
                    <div class="footer__contact-item">
                        <div class="footer__contact-icon"><img src="${base}assets/icons/location.png" alt="Location"></div>
                        <span>639 Jade Valley,<br>Washington Dc</span>
                    </div>
                </div>
            </div>
        </div>
    </div>
    <div class="footer__copy">
        <p>© Copyright 2025</p>
    </div>
</footer>`;
}

function buildLoginModal(): string {
    return `
<div class="modal" id="loginModal" aria-hidden="true" role="dialog" aria-modal="true" aria-labelledby="loginTitle">
    <div class="modal__overlay"></div>
    <div class="modal__content">
        <button class="modal__close" type="button" id="loginClose" aria-label="Close">&times;</button>
        <form id="loginForm" novalidate>
            <div class="form-group">
                <label for="loginEmail">Email address <span class="required">*</span></label>
                <input type="email" id="loginEmail" required>
                <span class="form-error" id="loginEmailError"></span>
            </div>
            <div class="form-group input-eye">
                <label for="loginPassword">Password <span class="required">*</span></label>
                <input type="password" id="loginPassword" required>
                <button type="button" id="loginToggle" aria-label="Show password" aria-pressed="false">
                    <svg class="eye-icon eye-icon--open" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#888" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg><svg class="eye-icon eye-icon--closed" style="display:none" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#888" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/></svg>
                </button>
                <span class="form-error" id="loginPasswordError"></span>
            </div>
            <div class="login-aux">
                <label>
                    <input type="checkbox" id="rememberMe">
                    Remember me
                </label>
                <a href="#">Forgot Your Password?</a>
            </div>
            <button type="submit" class="btn btn--primary login-submit">LOG IN</button>
        </form>
    </div>
</div>`;
}

function injectLayout(): void {
    const base = getBasePath();

    const headerPlaceholder = document.getElementById('header-placeholder');
    if (headerPlaceholder) {
        headerPlaceholder.outerHTML = buildHeader(base);
    }

    const footerPlaceholder = document.getElementById('footer-placeholder');
    if (footerPlaceholder) {
        footerPlaceholder.outerHTML = buildFooter(base);
    }

    const modalPlaceholder = document.getElementById('modal-placeholder');
    if (modalPlaceholder) {
        modalPlaceholder.outerHTML = buildLoginModal();
    }
}

injectLayout();
