(function () {
    'use strict';

    const header = document.getElementById('header');
    const menuToggle = document.getElementById('menuToggle');
    const nav = document.getElementById('nav');
    const contactForm = document.getElementById('contactForm');
    const formSuccess = document.getElementById('formSuccess');
    const yearEl = document.getElementById('year');

    if (yearEl) {
        yearEl.textContent = new Date().getFullYear();
    }

    function onScroll() {
        if (window.scrollY > 20) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    if (menuToggle && nav) {
        menuToggle.addEventListener('click', function () {
            menuToggle.classList.toggle('active');
            nav.classList.toggle('active');
        });

        nav.querySelectorAll('.nav-link').forEach(function (link) {
            link.addEventListener('click', function () {
                menuToggle.classList.remove('active');
                nav.classList.remove('active');
            });
        });
    }

    if (contactForm) {
        contactForm.addEventListener('submit', function (e) {
            e.preventDefault();
            const data = new FormData(contactForm);
            const name = data.get('name');
            const phone = data.get('phone');
            const service = data.get('service');
            const message = data.get('message') || '';

            const body = encodeURIComponent(
                'Ime: ' + name + '\n' +
                'Telefon: ' + phone + '\n' +
                'Usluga: ' + service + '\n\n' +
                'Poruka:\n' + message
            );
            const subject = encodeURIComponent('Nova poruka sa sajta - ' + service);
            const mailto = 'mailto:windowslicencesrb@gmail.com?subject=' + subject + '&body=' + body;

            window.location.href = mailto;

            if (formSuccess) {
                formSuccess.classList.add('show');
                contactForm.reset();
                setTimeout(function () {
                    formSuccess.classList.remove('show');
                }, 6000);
            }
        });
    }

    const observerOptions = {
        threshold: 0.12,
        rootMargin: '0px 0px -40px 0px'
    };

    if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);

        document.querySelectorAll('.service-card, .feature, .pricing-row').forEach(function (el, i) {
            el.style.opacity = '0';
            el.style.transform = 'translateY(24px)';
            el.style.transition = 'opacity 0.5s ease-out ' + (i * 0.05) + 's, transform 0.5s ease-out ' + (i * 0.05) + 's';
            observer.observe(el);
        });
    }
})();
