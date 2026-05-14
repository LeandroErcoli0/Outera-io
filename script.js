// script.js

// 1. Configuración de Tailwind (Debe ir arriba de todo)
tailwind.config = {
    theme: {
        extend: {
            fontFamily: { sans: ['Inter', 'sans-serif'] },
            colors: {
                background: '#0a0a0a',
                surface: '#111111',
                card: '#161616',
                border: '#262626',
                textgray: '#a3a3a3',
                'muted-foreground': '#737373',
                secondary: '#1f1f1f'
            }
        }
    }
}

// 2. Funciones que se ejecutan cuando el DOM está listo
document.addEventListener('DOMContentLoaded', () => {
    
    // --- NAVEGACIÓN FLUIDA ---
    document.querySelectorAll('.nav-link').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href.startsWith('#')) {
                e.preventDefault();
                const targetId = href.substring(1);
                const targetElement = document.getElementById(targetId);
                if (targetElement) {
                    const offset = 100; 
                    const elementPosition = targetElement.getBoundingClientRect().top;
                    const offsetPosition = elementPosition + window.pageYOffset - offset;
                    window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
                }
            }
        });
    });

    // --- INICIALIZACIÓN DE SWIPER (CARRUSEL DE EQUIPO) ---
    if (typeof Swiper !== 'undefined' && document.querySelector('.mySwiper')) {
        new Swiper(".mySwiper", {
            slidesPerView: 1.2, 
            centeredSlides: true,
            spaceBetween: 20,
            grabCursor: true,
            loop: true,
            navigation: {
                nextEl: ".swiper-button-next",
                prevEl: ".swiper-button-prev",
            },
            breakpoints: {
                640: { slidesPerView: 2 },
                1024: { slidesPerView: 3, centeredSlides: false },
            },
        });
    }

    // --- INICIALIZACIÓN DEL SWIPER DE MENSAJES (Para Case Study) ---
    if (typeof Swiper !== 'undefined' && document.querySelector('.messageSwiper')) {
        new Swiper(".messageSwiper", {
            slidesPerView: 1, 
            spaceBetween: 50, 
            loop: true,      
            grabCursor: true,
            speed: 800,
            effect: "creative",
            creativeEffect: {
                prev: {
                    translate: ["-20%", 0, -1], // Se mueve un poquito a la izquierda
                    scale: 0.7,                 // Se achica al 70%
                    opacity: 0,                 // Se vuelve transparente
                },
                next: {
                    translate: ["20%", 0, 0],   // Viene desde un poquito a la derecha
                    scale: 0.7,                 // Entra chiquito y crece
                    opacity: 0,                 // Entra transparente y se va revelando
                },
            },      
            
            
            autoplay: {
                delay: 5000, 
                disableOnInteraction: false, 
            },
            
            // Conectamos las flechas invisibles nuevas
            navigation: {
                nextEl: ".msg-button-next",
                prevEl: ".msg-button-prev",
            },
        });
    }
    const btn = document.getElementById('mobile-menu-btn');
    const menu = document.getElementById('mobile-menu');

    if (btn && menu) {
        btn.addEventListener('click', () => {
            // Alterna entre ocultar ('hidden') y mostrar en formato columna ('flex')
            menu.classList.toggle('hidden');
            menu.classList.toggle('flex');
        });
    }
});