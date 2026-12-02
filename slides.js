// =====================================================
// SLIDES.JS — Navegación entre slides (flechas, puntos, teclado)
// No necesita cambios al agregar slides nuevos: detecta
// automáticamente cada <section class="slide"> del HTML.
// =====================================================

$(document).ready(initSlides);

function initSlides() {
    const container = document.getElementById('slides');
    const slides = Array.from(container.querySelectorAll('.slide'));
    const dotsBox = document.getElementById('slide-dots');
    const btnUp = document.getElementById('slide-up');
    const btnDown = document.getElementById('slide-down');
    let current = 0;

    // Un punto por cada slide (se generan solos)
    const dots = slides.map((slide, i) => {
        const dot = document.createElement('button');
        dot.className = 'slide-dot';
        dot.setAttribute('aria-label', `Ir a ${slide.dataset.title || 'sección ' + (i + 1)}`);
        dot.addEventListener('click', () => goToSlide(i));
        dotsBox.appendChild(dot);
        return dot;
    });

    function goToSlide(index) {
        const safeIndex = Math.max(0, Math.min(index, slides.length - 1));
        slides[safeIndex].scrollIntoView({ behavior: 'smooth' });
    }

    function updateNavigation(index) {
        current = index;
        dots.forEach((dot, i) => dot.classList.toggle('active', i === index));
        btnUp.disabled = index === 0;
        btnDown.disabled = index === slides.length - 1;
    }

    // Detecta qué slide está en el centro de la pantalla
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) updateNavigation(slides.indexOf(entry.target));
        });
    }, { root: container, rootMargin: '-50% 0px -50% 0px', threshold: 0 });

    slides.forEach((slide) => observer.observe(slide));

    btnUp.addEventListener('click', () => goToSlide(current - 1));
    btnDown.addEventListener('click', () => goToSlide(current + 1));

    // Teclado: flechas arriba/abajo (se ignora al escribir o con una alerta abierta)
    document.addEventListener('keydown', (e) => {
        if (e.target.tagName === 'INPUT' || Swal.isVisible()) return;

        if (e.key === 'ArrowDown' || e.key === 'PageDown') {
            e.preventDefault();
            goToSlide(current + 1);
        } else if (e.key === 'ArrowUp' || e.key === 'PageUp') {
            e.preventDefault();
            goToSlide(current - 1);
        }
    });

    updateNavigation(0);
}
