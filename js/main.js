/**
 * Shady Acres Farm Market
 * Enhanced JavaScript with Scroll Animations
 */

document.addEventListener('DOMContentLoaded', function() {

    // ==========================================================================
    // Mobile Navigation
    // ==========================================================================
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');
    const body = document.body;

    if (navToggle && navMenu) {
        navToggle.addEventListener('click', function() {
            navToggle.classList.toggle('active');
            navMenu.classList.toggle('active');
            body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
        });

        // Close menu when clicking a link
        const navLinks = navMenu.querySelectorAll('a');
        navLinks.forEach(function(link) {
            link.addEventListener('click', function() {
                navToggle.classList.remove('active');
                navMenu.classList.remove('active');
                body.style.overflow = '';
            });
        });

        // Close menu when clicking outside
        document.addEventListener('click', function(e) {
            if (!navToggle.contains(e.target) && !navMenu.contains(e.target) && navMenu.classList.contains('active')) {
                navToggle.classList.remove('active');
                navMenu.classList.remove('active');
                body.style.overflow = '';
            }
        });
    }

    // ==========================================================================
    // Navbar Scroll Effect
    // ==========================================================================
    const navbar = document.querySelector('.navbar');
    let lastScroll = 0;

    function handleNavbarScroll() {
        const currentScroll = window.scrollY;

        if (currentScroll > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        lastScroll = currentScroll;
    }

    window.addEventListener('scroll', handleNavbarScroll, { passive: true });
    handleNavbarScroll();

    // ==========================================================================
    // Smooth Scroll for Anchor Links
    // ==========================================================================
    const anchorLinks = document.querySelectorAll('a[href^="#"]');

    anchorLinks.forEach(function(link) {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');

            if (href !== '#') {
                e.preventDefault();
                const target = document.querySelector(href);

                if (target) {
                    const navbarHeight = navbar.offsetHeight;
                    const targetPosition = target.offsetTop - navbarHeight - 20;

                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });

    // ==========================================================================
    // Scroll Reveal Animation
    // ==========================================================================
    const revealElements = document.querySelectorAll(
        '.about-content, .about-images, .about-text, ' +
        '.product-card, ' +
        '.seasonal-content, .seasonal-text, .seasonal-image, ' +
        '.coffee-content, .coffee-image, .coffee-text, ' +
        '.info-card, .visit-map, ' +
        '.section-header, .section-header-center'
    );

    const revealOptions = {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    };

    const revealObserver = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry, index) {
            if (entry.isIntersecting) {
                // Add staggered delay for grid items
                const delay = entry.target.classList.contains('product-card') ||
                             entry.target.classList.contains('info-card')
                    ? index * 100
                    : 0;

                setTimeout(function() {
                    entry.target.classList.add('revealed');
                }, delay);

                revealObserver.unobserve(entry.target);
            }
        });
    }, revealOptions);

    revealElements.forEach(function(el) {
        el.classList.add('reveal-element');
        revealObserver.observe(el);
    });

    // Add reveal styles dynamically
    const style = document.createElement('style');
    style.textContent = `
        .reveal-element {
            opacity: 0;
            transform: translateY(40px);
            transition: opacity 0.8s cubic-bezier(0.16, 1, 0.3, 1),
                        transform 0.8s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .reveal-element.revealed {
            opacity: 1;
            transform: translateY(0);
        }
    `;
    document.head.appendChild(style);

    // ==========================================================================
    // Parallax Effect on Scroll (subtle)
    // ==========================================================================
    const heroShapes = document.querySelectorAll('.hero-shape');

    function handleParallax() {
        const scrolled = window.scrollY;

        heroShapes.forEach(function(shape, index) {
            const speed = index === 0 ? 0.3 : 0.2;
            const yPos = scrolled * speed;
            shape.style.transform = 'translate(' + (index === 0 ? '0' : '0') + 'px, ' + yPos + 'px)';
        });
    }

    window.addEventListener('scroll', handleParallax, { passive: true });

    // ==========================================================================
    // Dynamic Hours Display
    // ==========================================================================
    function updateOpenStatus() {
        const hoursTime = document.querySelector('.hours-time');
        const hoursLabel = document.querySelector('.hours-label');
        if (!hoursTime || !hoursLabel) return;

        const now = new Date();
        const day = now.getDay();
        const hour = now.getHours();
        const month = now.getMonth();

        const isSummer = month >= 4 && month <= 9;

        let openTime = 8;
        let closeTime = 18;
        let isOpen = false;
        let todayHours = '';

        if (day === 0) {
            todayHours = 'Closed';
            hoursLabel.textContent = 'Sunday';
        } else if (day === 6) {
            closeTime = 16;
            todayHours = '8AM - 4PM';
            isOpen = hour >= openTime && hour < closeTime;
        } else if (day === 5 && isSummer) {
            closeTime = 20;
            todayHours = '8AM - 8PM';
            isOpen = hour >= openTime && hour < closeTime;
        } else {
            todayHours = '8AM - 6PM';
            isOpen = hour >= openTime && hour < closeTime;
        }

        if (day !== 0) {
            hoursLabel.textContent = isOpen ? 'Open Now' : 'Today';
        }

        hoursTime.textContent = todayHours;
    }

    updateOpenStatus();

    // ==========================================================================
    // Image Loading Enhancement
    // ==========================================================================
    const images = document.querySelectorAll('img');

    images.forEach(function(img) {
        if (img.complete) {
            img.classList.add('loaded');
        } else {
            img.addEventListener('load', function() {
                img.classList.add('loaded');
            });
        }
    });

    // ==========================================================================
    // Product Cards Interaction
    // ==========================================================================
    const productCards = document.querySelectorAll('.product-card');

    productCards.forEach(function(card) {
        card.addEventListener('mouseenter', function() {
            this.style.cursor = 'pointer';
        });
    });

    // ==========================================================================
    // Menu Items Hover Sound Effect (visual feedback)
    // ==========================================================================
    const menuItems = document.querySelectorAll('.menu-item');

    menuItems.forEach(function(item, index) {
        item.style.transitionDelay = (index * 0.05) + 's';
    });

    // ==========================================================================
    // Footer Links Stagger
    // ==========================================================================
    const footerLinks = document.querySelectorAll('.footer-links a');

    footerLinks.forEach(function(link, index) {
        link.style.transitionDelay = (index * 0.05) + 's';
    });

    // ==========================================================================
    // Console Welcome
    // ==========================================================================
    console.log(
        '%c Shady Acres Farm Market ',
        'background: linear-gradient(135deg, #1a3c2a, #2d5a3d); color: #faf6f1; font-size: 18px; padding: 15px 25px; border-radius: 8px; font-family: Georgia, serif;'
    );
    console.log(
        '%c Fresh from the farm to your family - Elizabethtown, PA ',
        'color: #c17f59; font-size: 12px; font-style: italic;'
    );

});

// ==========================================================================
// Preloader (optional - add loading state)
// ==========================================================================
window.addEventListener('load', function() {
    document.body.classList.add('loaded');
});
