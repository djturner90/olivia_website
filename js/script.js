// Main JavaScript file for Olivia Turner's website

// Smooth scrolling for anchor links
document.addEventListener('DOMContentLoaded', function() {
    // Mobile menu functionality (if needed in future)
    initializeMobileMenu();

    // Smooth scrolling for internal links
    initializeSmoothScrolling();

    // Add scroll effects
    initializeScrollEffects();
});

function initializeMobileMenu() {
    // Mobile menu toggle functionality
    // This can be expanded when adding a mobile hamburger menu
    const navLinks = document.querySelectorAll('.nav__link');

    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            // Close mobile menu if open (future implementation)
        });
    });
}

function initializeSmoothScrolling() {
    // Smooth scrolling for anchor links
    const links = document.querySelectorAll('a[href^="#"]');

    links.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');

            if (href === '#') {
                e.preventDefault();
                return;
            }

            const target = document.querySelector(href);

            if (target) {
                e.preventDefault();
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

function initializeScrollEffects() {
    // Header background opacity on scroll
    const header = document.querySelector('.header');

    if (header) {
        window.addEventListener('scroll', function() {
            const scrolled = window.pageYOffset;
            const rate = scrolled * -0.5;

            if (scrolled > 100) {
                header.style.backgroundColor = 'rgba(255, 255, 255, 0.98)';
            } else {
                header.style.backgroundColor = 'rgba(255, 255, 255, 0.95)';
            }
        });
    }

    // Parallax effect for hero images (subtle)
    const heroImage = document.querySelector('.hero__img');

    if (heroImage) {
        window.addEventListener('scroll', function() {
            const scrolled = window.pageYOffset;
            const rate = scrolled * -0.2;

            heroImage.style.transform = `translateY(${rate}px)`;
        });
    }
}

// Utility function for intersection observer (future use)
function createIntersectionObserver(callback, options = {}) {
    const defaultOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observerOptions = { ...defaultOptions, ...options };

    return new IntersectionObserver(callback, observerOptions);
}

// Lazy loading for images (enhanced)
function initializeLazyLoading() {
    const images = document.querySelectorAll('img[loading="lazy"]');

    if ('IntersectionObserver' in window) {
        const imageObserver = createIntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.classList.add('loaded');
                    observer.unobserve(img);
                }
            });
        });

        images.forEach(img => imageObserver.observe(img));
    }
}

// Form handling utility (for future contact forms)
function handleFormSubmission(form, callback) {
    form.addEventListener('submit', function(e) {
        e.preventDefault();

        const formData = new FormData(form);
        const data = Object.fromEntries(formData);

        if (callback && typeof callback === 'function') {
            callback(data);
        }
    });
}

// Analytics helper (for future implementation)
function trackEvent(eventName, properties = {}) {
    // This can be connected to Google Analytics or other tracking services
    console.log('Event tracked:', eventName, properties);
}

// Export functions for use in other files
window.OliviaPortfolio = {
    initializeLazyLoading,
    handleFormSubmission,
    trackEvent,
    createIntersectionObserver
};