export {};

function validateEmail(email: string): boolean {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function setError(inputId: string, errorId: string, message: string): void {
    const input = document.getElementById(inputId) as HTMLInputElement | HTMLTextAreaElement | null;
    const error = document.getElementById(errorId);
    input?.classList.add('is-invalid');
    if (error) error.textContent = message;
}

function clearError(inputId: string, errorId: string): void {
    const input = document.getElementById(inputId) as HTMLInputElement | HTMLTextAreaElement | null;
    const error = document.getElementById(errorId);
    input?.classList.remove('is-invalid');
    if (error) error.textContent = '';
}

function validateAll(): boolean {
    let valid = true;

    const name = (document.getElementById('contactName') as HTMLInputElement | null)?.value.trim() ?? '';
    const email = (document.getElementById('contactEmail') as HTMLInputElement | null)?.value.trim() ?? '';
    const topic = (document.getElementById('contactTopic') as HTMLInputElement | null)?.value.trim() ?? '';
    const message = (document.getElementById('contactMessage') as HTMLTextAreaElement | null)?.value.trim() ?? '';

    if (!name) {
        setError('contactName', 'nameError', 'Name is required.');
        valid = false;
    } else {
        clearError('contactName', 'nameError');
    }

    if (!email) {
        setError('contactEmail', 'contactEmailError', 'Email is required.');
        valid = false;
    } else if (!validateEmail(email)) {
        setError('contactEmail', 'contactEmailError', 'Please enter a valid email address.');
        valid = false;
    } else {
        clearError('contactEmail', 'contactEmailError');
    }

    if (!topic) {
        setError('contactTopic', 'topicError', 'Topic is required.');
        valid = false;
    } else {
        clearError('contactTopic', 'topicError');
    }

    if (!message) {
        setError('contactMessage', 'messageError', 'Message is required.');
        valid = false;
    } else {
        clearError('contactMessage', 'messageError');
    }

    return valid;
}

function init(): void {
    const emailInput = document.getElementById('contactEmail') as HTMLInputElement | null;
    emailInput?.addEventListener('input', () => {
        const val = emailInput.value.trim();
        if (!val) {
            clearError('contactEmail', 'contactEmailError');
        } else if (!validateEmail(val)) {
            setError('contactEmail', 'contactEmailError', 'Please enter a valid email address.');
        } else {
            clearError('contactEmail', 'contactEmailError');
        }
    });

    const nameInput = document.getElementById('contactName') as HTMLInputElement | null;
    nameInput?.addEventListener('input', () => {
        if (nameInput.value.trim()) clearError('contactName', 'nameError');
    });

    const topicInput = document.getElementById('contactTopic') as HTMLInputElement | null;
    topicInput?.addEventListener('input', () => {
        if (topicInput.value.trim()) clearError('contactTopic', 'topicError');
    });

    const messageInput = document.getElementById('contactMessage') as HTMLTextAreaElement | null;
    messageInput?.addEventListener('input', () => {
        if (messageInput.value.trim()) clearError('contactMessage', 'messageError');
    });

    const form = document.getElementById('contactForm') as HTMLFormElement | null;
    const status = document.getElementById('contactStatus');

    form?.addEventListener('submit', (e: Event) => {
        e.preventDefault();
        const isValid = validateAll();
        if (!status) return;

        if (isValid) {
            status.textContent = 'Thank you! Your message has been sent successfully.';
            status.className = 'form-status form-status--success';
            form.reset();
        } else {
            status.textContent = 'Please fix the errors above and try again.';
            status.className = 'form-status form-status--error';
        }
    });
}

init();
