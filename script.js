document.addEventListener('DOMContentLoaded', () => {
// Show an illustrated fallback if an externally hosted image is unavailable.
        const imageFallback = 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600"><rect width="800" height="600" fill="#f4e8dc"/><path d="M175 365c0-70 55-125 125-125 22-65 81-105 155-105 87 0 155 67 155 150 38 15 65 52 65 95 0 58-47 105-105 105H280c-58 0-105-47-105-105Z" fill="#c4704b"/><path d="M282 302c37-34 74-34 111 0m40-47c37-34 74-34 111 0" fill="none" stroke="#faf6f1" stroke-width="16" stroke-linecap="round"/></svg>');
        document.querySelectorAll('img').forEach((image) => {
            if (!image.hasAttribute('fetchpriority')) {
                image.loading = 'lazy';
                image.decoding = 'async';
            }
            image.addEventListener('error', () => {
                if (image.src !== imageFallback) image.src = imageFallback;
            }, { once: true });
            if (image.complete && image.naturalWidth === 0) image.dispatchEvent(new Event('error'));
        });

        // Mobile Menu
        const mobileToggle = document.getElementById('mobile-toggle');
        const mobileClose = document.getElementById('mobile-close');
        const mobileMenu = document.getElementById('mobile-menu');
        const mobileLinks = document.querySelectorAll('.mobile-link');

        function openMenu() {
            mobileMenu.classList.add('open');
            mobileMenu.setAttribute('aria-hidden', 'false');
            mobileMenu.inert = false;
            mobileToggle.setAttribute('aria-expanded', 'true');
            document.body.style.overflow = 'hidden';
        }

        function closeMenu() {
            mobileMenu.classList.remove('open');
            mobileMenu.setAttribute('aria-hidden', 'true');
            mobileMenu.inert = true;
            mobileToggle.setAttribute('aria-expanded', 'false');
            document.body.style.overflow = '';
        }

        mobileToggle.addEventListener('click', openMenu);
        mobileClose.addEventListener('click', closeMenu);
        mobileLinks.forEach(link => link.addEventListener('click', closeMenu));

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && mobileMenu.classList.contains('open')) {
                closeMenu();
            }
        });

        // Open a prefilled email in the visitor's mail app for contact requests.
        document.getElementById('contact-form').addEventListener('submit', (event) => {
            event.preventDefault();
            const form = event.currentTarget;
            const subject = encodeURIComponent('Bread order or enquiry from ' + form.elements.name.value);
            const body = encodeURIComponent('Name: ' + form.elements.name.value + '\nPhone: ' + form.elements.phone.value + '\n\n' + form.elements.details.value);
            window.location.href = 'mailto:rose.baah070@gmail.com?subject=' + subject + '&body=' + body;
        });

        // Navbar Scroll Effect
        const nav = document.getElementById('main-nav');
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                nav.classList.add('bg-cream-warm/95', 'backdrop-blur-md', 'shadow-sm');
            } else {
                nav.classList.remove('bg-cream-warm/95', 'backdrop-blur-md', 'shadow-sm');
            }
        });

        // Bakery Filtering
        const bakeryFilters = document.querySelectorAll('.bakery-filter');
        const menuItems = document.querySelectorAll('.menu-item');

        bakeryFilters.forEach(btn => {
            btn.addEventListener('click', () => {
                bakeryFilters.forEach(b => {
                    b.classList.remove('bg-forest', 'text-white', 'shadow-lg');
                    b.classList.add('bg-white', 'text-forest', 'border', 'border-forest/20');
                });
                btn.classList.remove('bg-white', 'text-forest', 'border', 'border-forest/20');
                btn.classList.add('bg-forest', 'text-white', 'shadow-lg');

                const filter = btn.getAttribute('data-filter');

                menuItems.forEach(item => {
                    if (filter === 'all' || item.getAttribute('data-bakery') === filter) {
                        item.style.display = 'block';
                        setTimeout(() => {
                            item.style.opacity = '1';
                            item.style.transform = 'scale(1)';
                        }, 50);
                    } else {
                        item.style.opacity = '0';
                        item.style.transform = 'scale(0.95)';
                        setTimeout(() => {
                            item.style.display = 'none';
                        }, 300);
                    }
                });
            });
        });

        // Scroll Reveal Animation
        const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .scale-reveal');

        const revealObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('active');
                    revealObserver.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        });

        revealElements.forEach(el => revealObserver.observe(el));

        // Smooth Scroll
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                const href = this.getAttribute('href');
                if (href !== '#') {
                    e.preventDefault();
                    const target = document.querySelector(href);
                    if (target) {
                        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    }
                }
            });
        });

});
