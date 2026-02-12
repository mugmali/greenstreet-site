document.addEventListener('DOMContentLoaded', () => {
    /* Smooth scrolling for anchor links */
    const anchorLinks = document.querySelectorAll('a[href^="#"]');

    anchorLinks.forEach(link => {
        link.addEventListener('click', (event) => {
            const href = link.getAttribute('href');
            const targetId = href && href.substring(1);
            const target = targetId && document.getElementById(targetId);

            if (target) {
                event.preventDefault();
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    /* Fade-in on scroll (Intersection Observer) */
    const revealElements = document.querySelectorAll('.reveal');

    if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver((entries, obs) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('reveal-visible');
                    obs.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.2
        });

        revealElements.forEach(el => observer.observe(el));
    } else {
        revealElements.forEach(el => el.classList.add('reveal-visible'));
    }

    /* Hover lift эффект через JS-классы */
    const hoverCards = document.querySelectorAll('.hover-lift');

    hoverCards.forEach(card => {
        const addHover = () => card.classList.add('is-hovered');
        const removeHover = () => card.classList.remove('is-hovered');

        card.addEventListener('mouseenter', addHover);
        card.addEventListener('mouseleave', removeHover);
        card.addEventListener('focus', addHover, true);
        card.addEventListener('blur', removeHover, true);

        card.addEventListener('touchstart', addHover, { passive: true });
        card.addEventListener('touchend', removeHover);
        card.addEventListener('touchcancel', removeHover);
    });

    /* FAQ accordion */
    const faqHeaders = document.querySelectorAll('.faq-item__header');

    faqHeaders.forEach(header => {
        header.addEventListener('click', () => {
            const item = header.closest('.faq-item');
            const content = item.querySelector('.faq-item__content');
            const isOpen = item.classList.contains('is-open');

            if (isOpen) {
                content.style.maxHeight = '';
                item.classList.remove('is-open');
            } else {
                document.querySelectorAll('.faq-item.is-open').forEach(openItem => {
                    const openContent = openItem.querySelector('.faq-item__content');
                    openContent.style.maxHeight = '';
                    openItem.classList.remove('is-open');
                });

                item.classList.add('is-open');
                content.style.maxHeight = content.scrollHeight + 'px';
            }
        });
    });
/* Income calculator (segmented buttons) */
const calc2Value = document.getElementById('calc2Value');

if (calc2Value) {
    const state = {
        shifts: 5,
        exp: 'no',
        en: 'no'
    };

    const incomeTable = {
        no: {
            no:   { 5: 90000,  6: 107000, 7: 125000 },
            conv: { 5: 105000, 6: 116000, 7: 140000 }
        },
        '1-6': {
            no:   { 5: 100000, 6: 115000, 7: 140000 },
            conv: { 5: 110000, 6: 135000, 7: 155000 }
        },
        '6plus': {
            no:   { 5: 150000, 6: 165000, 7: 191000 },
            conv: { 5: 167000, 6: 180000, 7: 220000 }
        }
    };

    const formatRub = (value) => {
        try {
            return new Intl.NumberFormat('ru-RU').format(value) + ' ₽';
        } catch {
            return String(value) + ' ₽';
        }
    };

    const updateCalc2 = () => {
        const value = incomeTable?.[state.exp]?.[state.en]?.[state.shifts];
        calc2Value.textContent = (typeof value === 'number') ? `~${formatRub(value)}` : '—';
    };

    const setActive = (wrap, btn) => {
        wrap.querySelectorAll('.segmented__btn').forEach(b => {
            const isActive = b === btn;
            b.classList.toggle('is-active', isActive);
            b.setAttribute('aria-pressed', isActive ? 'true' : 'false');
        });
    };

    document.querySelectorAll('.segmented[data-seg]').forEach(wrap => {
        const key = wrap.getAttribute('data-seg');
        wrap.addEventListener('click', (e) => {
            const btn = e.target.closest('.segmented__btn');
            if (!btn) return;

            setActive(wrap, btn);

            const val = btn.getAttribute('data-value');
            if (key === 'shifts') state.shifts = Number(val);
            if (key === 'exp') state.exp = val;
            if (key === 'en') state.en = val;

            updateCalc2();
        });
    });

    updateCalc2();
}


});
