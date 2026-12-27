/* --- CONFIGURACIÓN GLOBAL --- */
const CONTACT_PHONE_NUMBER = 'TU-NUMERO-DE-CONTACTO';

/* Inicializa la aplicación cuando el DOM está completamente cargado y analizado */
document.addEventListener('DOMContentLoaded', () => {
    
    /* Inicializa las animaciones de GSAP y los plugins de ScrollTrigger si están disponibles */
    if (typeof gsap !== 'undefined') {
        gsap.registerPlugin(ScrollTrigger);
        initAnimations();
    }

    /* Adjunta el listener de scroll para la gestión del estado del header */
    initHeaderScroll();

    /* Habilita el desplazamiento suave hacia las secciones al hacer clic en enlaces internos */
    initSmoothScroll();

    /* Configura las interacciones de navegación móvil */
    initMobileMenu();

    /* Sanitiza y formatea el enlace de integración de WhatsApp */
    sanitizeWhatsAppLink();

    /* Inicializa el scroll spy para el resaltado dinámico de la navegación */
    initScrollSpy();

    /* Aplica la protección de contenido y anulaciones de enlaces de contacto */
    initContactProtections();

    /* Inyecta dinámicamente el año actual en el copyright del pie de página */
    const yearEl = document.getElementById('currentYear');
    if (yearEl) yearEl.textContent = new Date().getFullYear();
});

/* Orquesta las líneas de tiempo de GSAP para la sección hero y las revelaciones al hacer scroll */
function initAnimations() {
    /* Si el sistema pide reducir el movimiento, solo se funde la opacidad, sin desplazamientos */
    const move = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 1;

    /* Se usa from(): el CSS deja todo visible, así que si GSAP no carga no se pierde contenido */

    /* Sección Hero: Línea de tiempo de entrada escalonada para títulos y estadísticas */
    const heroTl = gsap.timeline({ defaults: { opacity: 0, ease: 'power4.out' } });

    heroTl.from('.hero-title', { y: 40 * move, duration: 1.2 })
          .from('.hero-subtitle', { y: 30 * move, duration: 1 }, '-=0.8')
          .from('.hero-buttons', { y: 30 * move, duration: 1 }, '-=0.8')
          .from('.hero-stats', { x: 40 * move, duration: 1.2 }, '-=1');

    /* Revelación de contenido: Adjunta ScrollTrigger a todos los elementos con la clase '.reveal' */
    document.querySelectorAll('.reveal').forEach((el) => {
        gsap.from(el, {
            scrollTrigger: {
                trigger: el,
                start: 'top 85%',
                once: true,
            },
            opacity: 0,
            y: 40 * move,
            duration: 1,
            ease: 'power3.out'
        });
    });
}

/* Alterna el estilo del fondo del header basado en la profundidad de la posición del scroll */
function initHeaderScroll() {
    const header = document.querySelector('.header');
    
    const handleScroll = () => {
        if (window.scrollY > 100) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    };

    /* Escucha los eventos de scroll y ejecuta la comprobación inicial */
    window.addEventListener('scroll', handleScroll);
    handleScroll(); 
}

/* Intercepta clics en enlaces de anclaje internos (navbar, footer, CTAs) para desplazamiento suave */
function initSmoothScroll() {
    const header = document.querySelector('.header');
    const anchorLinks = document.querySelectorAll('a[href^="#"]');

    anchorLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');
            if (!href || href === '#') return;

            const target = document.querySelector(href);
            if (!target) return;

            e.preventDefault();

            /* Compensa la altura variable del header fijo (cambia al aplicar la clase 'scrolled') */
            const headerOffset = header ? header.offsetHeight : 0;
            const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - headerOffset;

            window.scrollTo({ top: targetPosition, behavior: 'smooth' });

            /* Actualiza la URL con el hash de la sección sin provocar un salto brusco */
            if (history.pushState) {
                history.pushState(null, '', href);
            }
        });
    });
}

/* Gestiona el estado del menú hamburguesa móvil y la alternancia del icono */
function initMobileMenu() {
    const menuToggle = document.getElementById('menuToggle');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');
    const icon = menuToggle?.querySelector('i');

    if (menuToggle && navMenu) {
        /* Refleja en el botón si el menú está abierto, para los lectores de pantalla */
        const syncToggleState = () => {
            const isOpen = navMenu.classList.contains('active');
            menuToggle.setAttribute('aria-expanded', String(isOpen));
            menuToggle.setAttribute('aria-label', isOpen ? 'Cerrar menú' : 'Abrir menú');
        };

        /* Alterna los estados del panel lateral y cambia a ícono X al hacer clic */
        menuToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            syncToggleState();
            if (icon) {
                icon.classList.toggle('ti-menu-2');
                icon.classList.toggle('ti-x');
            }
        });

        /* Cierra automáticamente el menú móvil cuando se hace clic en un enlace a otra sección */
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                syncToggleState();
                if (icon) {
                    icon.classList.add('ti-menu-2');
                    icon.classList.remove('ti-x');
                }
            });
        });

        /* Cierra el menú automáticamente cuando el usuario hace scroll */
        window.addEventListener('scroll', () => {
            if (navMenu.classList.contains('active')) {
                navMenu.classList.remove('active');
                syncToggleState();
                if (icon) {
                    icon.classList.add('ti-menu-2');
                    icon.classList.remove('ti-x');
                }
            }
        });
    }
}

/* Limpia los caracteres no numéricos del dataset sin procesar para construir URL de WhatsApp válida */
function sanitizeWhatsAppLink() {
    const waBtn = document.querySelector('.whatsapp-float');
    if (waBtn) {
        const floatingButtonNumber = '+52 729 836 9274';
        const sanitized = floatingButtonNumber.replace(/\D/g, '');
        
        if (sanitized.length >= 10 && sanitized.length <= 15) {
            /* Si hay un número válido, configura el enlace a WhatsApp */
            waBtn.href = `https://wa.me/${sanitized}`;
            waBtn.setAttribute('target', '_blank');
            waBtn.setAttribute('rel', 'noopener noreferrer');
            waBtn.setAttribute('aria-label', 'Contactar por WhatsApp');
        } else {
            /* Si no hay número, el botón lleva a la sección de contacto */
            waBtn.href = '#contacto';
            waBtn.removeAttribute('target');
            waBtn.removeAttribute('rel');
            waBtn.setAttribute('aria-label', 'Ir a la sección de contacto');
        }
    }
}

/* Observa las secciones visibles para resaltar los enlaces de la barra de navegación correspondientes */
function initScrollSpy() {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', () => {
        let current = '';
        
        /* Determina qué sección está actualmente cruzando el umbral de la pantalla */
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            /* Lógica de compensación para activar el menú antes de llegar hasta arriba */
            if (window.pageYOffset >= sectionTop - 150) {
                current = section.getAttribute('id');
            }
        });

        /* El footer es demasiado corto para cruzar el umbral: al llegar al fondo se marca Contacto */
        if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) {
            current = 'contacto';
        }

        /* Borra estado activo previo y marca el enlace asociado al ID actual detectado */
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').includes(current)) {
                link.classList.add('active');
            }
        });
    });
}

/* Maneja el enrutamiento semántico y aplica disuasivos básicos contra copiado de contenido */
function initContactProtections() {
    const phoneLink = document.getElementById('phoneLink');

    /* Intercepta eventos de clic para disparar llamadas sin revelar la etiqueta base a bots simples */
    if (phoneLink) {
        phoneLink.addEventListener('click', (e) => {
            const sanitized = CONTACT_PHONE_NUMBER.replace(/\D/g, '');
            if (sanitized.length >= 10 && sanitized.length <= 15) {
                e.preventDefault();
                window.location.href = `tel:${CONTACT_PHONE_NUMBER}`;
            }
            /* Si no es un número válido, no hace nada y permite que el enlace href="#contacto" funcione */
        });
    }


    /* Añade la atribución "Fuente:" a los datos copiados al portapapeles grandes */
    document.addEventListener('copy', (e) => {
        const selection = window.getSelection().toString();
        if (selection.length > 20) {
            e.clipboardData.setData('text/plain', selection + '\n\nFuente: Clínica Podológica - Dr. en Podología');
            e.preventDefault();
        }
    });

    /* Desactiva el menú nativo (clic derecho) para dificultar descarga de imágenes de interfaz */
    document.querySelectorAll('.service-card, .info-card, .hero').forEach(el => {
        el.addEventListener('contextmenu', (e) => {
            e.preventDefault();
            return false;
        });
    });
}

/* Carga el mapa antes de que el visitante llegue a la sección: al terminar la página, en un
   momento libre, o antes si la sección ya está cerca. Así no tarda en aparecer al hacer scroll. */
document.addEventListener('DOMContentLoaded', () => {
    const mapa = document.querySelector('.map-frame iframe[data-src]');
    if (!mapa) return;
    let cargado = false;
    const cargar = () => {
        if (cargado) return;
        cargado = true;
        mapa.src = mapa.dataset.src;
    };
    if ('IntersectionObserver' in window) {
        const seccion = document.getElementById('ubicacion') || mapa;
        new IntersectionObserver((entradas, obs) => {
            if (entradas.some(e => e.isIntersecting)) { cargar(); obs.disconnect(); }
        }, { rootMargin: '2500px 0px' }).observe(seccion);
    }
    const alTerminar = () => {
        if ('requestIdleCallback' in window) requestIdleCallback(cargar, { timeout: 3000 });
        else setTimeout(cargar, 2000);
    };
    if (document.readyState === 'complete') alTerminar();
    else window.addEventListener('load', alTerminar, { once: true });
});
