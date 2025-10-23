// main.js
// ===============================================
// Funciones principales para la navegación y UX
// ===============================================

// Espera a que el DOM cargue completamente
document.addEventListener("DOMContentLoaded", () => {

    // ========================
    // 1️⃣ Menú hamburguesa
    // ========================
    const menuToggle = document.querySelector(".menu-toggle");
    const navList = document.querySelector(".nav-list");

    menuToggle.addEventListener("click", () => {
        const expanded = menuToggle.getAttribute("aria-expanded") === "true" || false;

        // Alterna clases y estado accesible
        menuToggle.setAttribute("aria-expanded", !expanded);
        navList.classList.toggle("active");

        // Alterna icono (hamburguesa ↔ cerrar)
        menuToggle.innerHTML = expanded
            ? '<i class="ri-menu-line"></i>'
            : '<i class="ri-close-line"></i>';
    });


    // ========================
    // 2️⃣ Dropdown en móvil
    // ========================
    const dropdowns = document.querySelectorAll(".nav-item.dropdown");

    dropdowns.forEach(dropdown => {
        const link = dropdown.querySelector("a");

        link.addEventListener("click", (e) => {
            // Solo activar dropdowns en pantallas pequeñas
            if (window.innerWidth <= 768) {
                e.preventDefault();
                dropdown.classList.toggle("open");
            }
        });
    });


    // ========================
    // 3️⃣ Scroll suave animado
    // ========================
    const links = document.querySelectorAll('a[href^="#"]');

    links.forEach(link => {
        link.addEventListener("click", (e) => {
            const targetId = link.getAttribute("href");
            if (targetId.length > 1 && document.querySelector(targetId)) {
                e.preventDefault();

                // Cierra menú al hacer clic en un enlace móvil
                navList.classList.remove("active");
                menuToggle.setAttribute("aria-expanded", false);
                menuToggle.innerHTML = '<i class="ri-menu-line"></i>';

                // Desplazamiento suave animado con easing
                smoothScrollTo(targetId, 800);
            }
        });
    });


    // ========================
    // 4️⃣ Función de scroll con easing
    // ========================
    function smoothScrollTo(targetSelector, duration) {
        const target = document.querySelector(targetSelector);
        const targetPosition = target.getBoundingClientRect().top + window.pageYOffset;
        const startPosition = window.pageYOffset;
        const distance = targetPosition - startPosition;
        let startTime = null;

        // Easing (easeInOutCubic)
        function ease(t, b, c, d) {
            t /= d / 2;
            if (t < 1) return c / 2 * t * t * t + b;
            t -= 2;
            return c / 2 * (t * t * t + 2) + b;
        }

        function animation(currentTime) {
            if (!startTime) startTime = currentTime;
            const timeElapsed = currentTime - startTime;
            const run = ease(timeElapsed, startPosition, distance, duration);
            window.scrollTo(0, run);

            if (timeElapsed < duration) requestAnimationFrame(animation);
        }

        requestAnimationFrame(animation);
    }

});
