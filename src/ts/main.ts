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
