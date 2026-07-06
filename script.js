document.addEventListener('DOMContentLoaded', function () {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');

    window.toggleNav = function () {
        if (!navMenu) return;
        navMenu.classList.toggle('visible');
        if (hamburger) {
            hamburger.classList.toggle('open');
        }
    }

    if (hamburger) {
        hamburger.addEventListener('click', window.toggleNav);
    }

    // Smooth scrolling for navigation links
    const navLinks = document.querySelectorAll('.nav-menu a[href^="#"]');
    navLinks.forEach(link => {
        link.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetSection = document.getElementById(targetId);

            if (targetSection) {
                targetSection.scrollIntoView({ behavior: 'smooth' });
                // Close mobile menu after clicking a link
                if (navMenu) {
                    navMenu.classList.remove('visible');
                }
                if (hamburger) {
                    hamburger.classList.remove('open');
                }
            }
        });
    });

    // Filter projects by category
    window.filterProjects = function (category) {
        const projects = document.querySelectorAll('.project');

        projects.forEach(project => {
            if (category === 'all') {
                project.style.display = 'block';
            } else {
                const projectCategory = project.getAttribute('data-category');
                if (projectCategory === category) {
                    project.style.display = 'block';
                } else {
                    project.style.display = 'none';
                }
            }
        });
    };

    // Add event listeners to filter buttons
    const filterButtons = document.querySelectorAll('.filter-btn');
    filterButtons.forEach(button => {
        button.addEventListener('click', function () {
            const category = this.getAttribute('data-filter');
            window.filterProjects(category);

            // Update active button styling
            filterButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
        });
    });

    // Contact form validation and real-time feedback
    const contactForm = document.querySelector('#contact-form');
    if (contactForm) {
        const nameInput = contactForm.querySelector('[name="name"]');
        const emailInput = contactForm.querySelector('[name="email"]');
        const messageInput = contactForm.querySelector('[name="message"]');

        function createErrorElem(input) {
            let el = input.parentElement.querySelector('.input-error');
            if (!el) {
                el = document.createElement('div');
                el.className = 'input-error';
                el.style.color = 'red';
                el.style.fontSize = '0.9em';
                el.style.marginTop = '4px';
                input.parentElement.appendChild(el);
            }
            return el;
        }

        function validateName() {
            const val = nameInput.value.trim();
            const err = createErrorElem(nameInput);
            if (!val) {
                err.textContent = 'Please enter your name.';
                nameInput.classList.add('invalid');
                return false;
            }
            err.textContent = '';
            nameInput.classList.remove('invalid');
            return true;
        }

        function validateEmail() {
            const val = emailInput.value.trim();
            const err = createErrorElem(emailInput);
            const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!val) {
                err.textContent = 'Please enter your email address.';
                emailInput.classList.add('invalid');
                return false;
            }
            if (!re.test(val)) {
                err.textContent = 'Please enter a valid email address.';
                emailInput.classList.add('invalid');
                return false;
            }
            err.textContent = '';
            emailInput.classList.remove('invalid');
            return true;
        }

        function validateMessage() {
            const val = messageInput.value.trim();
            const err = createErrorElem(messageInput);
            if (!val) {
                err.textContent = 'Please enter a message.';
                messageInput.classList.add('invalid');
                return false;
            }
            err.textContent = '';
            messageInput.classList.remove('invalid');
            return true;
        }

        // Real-time feedback
        if (nameInput) nameInput.addEventListener('input', validateName);
        if (emailInput) emailInput.addEventListener('input', validateEmail);
        if (messageInput) messageInput.addEventListener('input', validateMessage);

        contactForm.addEventListener('submit', function (e) {
            const ok = validateName() & validateEmail() & validateMessage();
            if (!ok) {
                e.preventDefault();
                // focus first invalid
                const firstInvalid = contactForm.querySelector('.invalid');
                if (firstInvalid) firstInvalid.focus();
            }
        });
    }
});

// Global debug helpers ----------------------------------------------------
// Log any uncaught errors and unhandled promise rejections to aid debugging
window.addEventListener('error', function (ev) {
    console.error('Global error captured:', ev.message, 'at', ev.filename + ':' + ev.lineno + ':' + ev.colno, ev.error || ev);
});
window.addEventListener('unhandledrejection', function (ev) {
    console.error('Unhandled promise rejection:', ev.reason);
});

// Helpful quick-check function you can call from console to inspect key nodes
window.__debugDumpNodes = function () {
    try {
        console.group('DOM Node Dump');
        const ids = ['nav', 'hamburger', 'contact-form', 'name', 'email', 'message', 'submit'];
        ids.forEach(id => {
            const el = document.getElementById(id) || document.querySelector('#' + id) || document.querySelector('.' + id) || document.querySelector(id);
            console.log(id, el ? ('FOUND (' + el.tagName + (el.id ? ' id="' + el.id + '"' : '') + ')') : 'MISSING');
        });
        console.groupEnd();
    } catch (e) {
        console.error('Error during __debugDumpNodes:', e);
    }
};

// Quick instruction for developer
console.info('Debug helpers installed. Use __debugDumpNodes() in the console to inspect common elements.');
