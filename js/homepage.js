// Homepage JavaScript - Sophisticated Interactions
// Following design principles for refined microinteractions

document.addEventListener('DOMContentLoaded', function() {
    initializeNavigation();
    initializeScrollAnimations();
    initializeWorkCardInteractions();
    initializeSmoothScrolling();
    initializePreloadedImageEffects();
    initializeAccessibility();
});

// Navigation functionality
function initializeNavigation() {
    const navigation = document.getElementById('navigation');
    const mobileToggle = document.querySelector('.nav__toggle');
    const mobileOverlay = document.getElementById('mobileNavOverlay');
    const mobileLinks = document.querySelectorAll('.mobile-nav__link');

    // Header scroll effect
    let lastScrollY = window.scrollY;
    let ticking = false;

    function updateNavigation() {
        const scrollY = window.scrollY;

        // Add/remove scrolled class with smooth transition
        if (scrollY > 50) {
            navigation.classList.add('scrolled');
        } else {
            navigation.classList.remove('scrolled');
        }

        // Add subtle parallax effect to navigation
        const parallaxOffset = Math.min(scrollY * 0.1, 10);
        navigation.style.transform = `translateY(${parallaxOffset}px)`;

        lastScrollY = scrollY;
        ticking = false;
    }

    function requestNavigationUpdate() {
        if (!ticking) {
            requestAnimationFrame(updateNavigation);
            ticking = true;
        }
    }

    window.addEventListener('scroll', requestNavigationUpdate, { passive: true });

    // Mobile menu functionality
    if (mobileToggle && mobileOverlay) {
        mobileToggle.addEventListener('click', function() {
            const isExpanded = mobileToggle.getAttribute('aria-expanded') === 'true';

            mobileToggle.setAttribute('aria-expanded', !isExpanded);
            mobileOverlay.classList.toggle('active');
            document.body.style.overflow = !isExpanded ? 'hidden' : '';

            // Animate hamburger lines
            const lines = mobileToggle.querySelectorAll('.nav__toggle-line');
            lines.forEach((line, index) => {
                if (!isExpanded) {
                    if (index === 0) line.style.transform = 'rotate(45deg) translateY(6px)';
                    if (index === 1) line.style.opacity = '0';
                    if (index === 2) line.style.transform = 'rotate(-45deg) translateY(-6px)';
                } else {
                    line.style.transform = '';
                    line.style.opacity = '';
                }
            });
        });

        // Close mobile menu when clicking links
        mobileLinks.forEach(link => {
            link.addEventListener('click', () => {
                mobileToggle.setAttribute('aria-expanded', 'false');
                mobileOverlay.classList.remove('active');
                document.body.style.overflow = '';

                // Reset hamburger lines
                const lines = mobileToggle.querySelectorAll('.nav__toggle-line');
                lines.forEach(line => {
                    line.style.transform = '';
                    line.style.opacity = '';
                });
            });
        });

        // Close mobile menu on escape key
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape' && mobileOverlay.classList.contains('active')) {
                mobileToggle.click();
            }
        });

        // Close mobile menu when clicking overlay
        mobileOverlay.addEventListener('click', function(e) {
            if (e.target === mobileOverlay) {
                mobileToggle.click();
            }
        });
    }
}

// Scroll animations with Intersection Observer
function initializeScrollAnimations() {
    // Custom Intersection Observer for scroll animations
    const observerOptions = {
        root: null,
        rootMargin: '0px 0px -100px 0px', // Trigger when element is 100px into viewport
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('aos-animate');
                // Unobserve after animation to improve performance
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe all elements with data-aos attribute
    const animatedElements = document.querySelectorAll('[data-aos]');
    animatedElements.forEach(el => observer.observe(el));

    // Parallax effect for hero image (subtle)
    const heroImage = document.querySelector('.hero__image');
    if (heroImage) {
        let parallaxTicking = false;

        function updateParallax() {
            const scrolled = window.pageYOffset;
            const rate = scrolled * -0.5;

            if (scrolled <= window.innerHeight) {
                heroImage.style.transform = `translateY(${rate}px)`;
            }

            parallaxTicking = false;
        }

        function requestParallaxUpdate() {
            if (!parallaxTicking) {
                requestAnimationFrame(updateParallax);
                parallaxTicking = true;
            }
        }

        window.addEventListener('scroll', requestParallaxUpdate, { passive: true });
    }
}

// Work card interactions
function initializeWorkCardInteractions() {
    const workCards = document.querySelectorAll('.work-card');

    workCards.forEach(card => {
        // Enhanced hover effects with CSS custom properties
        card.addEventListener('mouseenter', function() {
            // Subtle scale and shadow effect
            this.style.transform = 'translateY(-8px)';
            this.style.boxShadow = '0 20px 40px rgba(0, 0, 0, 0.1)';

            // Track hover event for analytics
            trackEvent('work_card_hover', {
                title: this.querySelector('.work-card__title')?.textContent || 'Unknown'
            });
        });

        card.addEventListener('mouseleave', function() {
            this.style.transform = '';
            this.style.boxShadow = '';
        });

        // Click handler for navigation
        card.addEventListener('click', function() {
            const title = this.querySelector('.work-card__title')?.textContent || 'Unknown';

            // Track click event
            trackEvent('work_card_click', { title });

            // Navigate to gallery or project detail
            // For now, navigate to gallery - can be enhanced with specific project routes
            window.location.href = '/gallery.html';
        });

        // Keyboard accessibility
        card.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                this.click();
            }
        });

        // Add tabindex for keyboard navigation
        card.setAttribute('tabindex', '0');
        card.setAttribute('role', 'button');
        card.setAttribute('aria-label', `View ${card.querySelector('.work-card__title')?.textContent || 'project'} details`);
    });
}

// Smooth scrolling for anchor links
function initializeSmoothScrolling() {
    const scrollLinks = document.querySelectorAll('a[href^="#"]');

    scrollLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();

            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);

            if (targetElement) {
                // Calculate offset for fixed navigation
                const navigation = document.getElementById('navigation');
                const offset = navigation ? navigation.offsetHeight + 20 : 20;

                const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - offset;

                // Smooth scroll with custom easing
                smoothScrollTo(targetPosition, 800);

                // Track scroll event
                trackEvent('smooth_scroll', { target: targetId });
            }
        });
    });
}

// Custom smooth scroll function
function smoothScrollTo(endY, duration) {
    const startY = window.pageYOffset;
    const distanceY = endY - startY;
    const startTime = new Date().getTime();

    // Easing function (ease-out)
    const easeOut = (t, b, c, d) => {
        t /= d;
        return -c * t * (t - 2) + b;
    };

    const timer = setInterval(() => {
        const time = new Date().getTime() - startTime;
        const newY = easeOut(time, startY, distanceY, duration);

        if (time >= duration) {
            clearInterval(timer);
            window.scrollTo(0, endY);
        } else {
            window.scrollTo(0, newY);
        }
    }, 1000 / 60); // 60fps
}

// Preloaded image effects
function initializePreloadedImageEffects() {
    const heroImage = document.querySelector('.hero__image');

    if (heroImage) {
        // Add loaded class when image is ready
        if (heroImage.complete) {
            heroImage.classList.add('loaded');
        } else {
            heroImage.addEventListener('load', function() {
                this.classList.add('loaded');
            });
        }

        // Add subtle Ken Burns effect on scroll
        let kenBurnsTicking = false;

        function updateKenBurns() {
            const rect = heroImage.getBoundingClientRect();
            const isVisible = rect.bottom >= 0 && rect.top <= window.innerHeight;

            if (isVisible) {
                const scrollProgress = Math.max(0, Math.min(1, (window.innerHeight - rect.top) / window.innerHeight));
                const scale = 1 + (scrollProgress * 0.05); // Subtle scale effect

                heroImage.style.transform = `scale(${scale})`;
            }

            kenBurnsTicking = false;
        }

        function requestKenBurnsUpdate() {
            if (!kenBurnsTicking) {
                requestAnimationFrame(updateKenBurns);
                kenBurnsTicking = true;
            }
        }

        window.addEventListener('scroll', requestKenBurnsUpdate, { passive: true });
    }
}

// Accessibility enhancements
function initializeAccessibility() {
    // Enhanced focus management
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Tab') {
            document.body.classList.add('keyboard-navigation');
        }
    });

    document.addEventListener('mousedown', function() {
        document.body.classList.remove('keyboard-navigation');
    });

    // Respect prefers-reduced-motion
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        // Disable parallax and complex animations
        const style = document.createElement('style');
        style.textContent = `
            * {
                animation-duration: 0.01ms !important;
                animation-iteration-count: 1 !important;
                transition-duration: 0.01ms !important;
            }
        `;
        document.head.appendChild(style);
    }

    // Skip to main content link
    const skipLink = document.createElement('a');
    skipLink.href = '#main';
    skipLink.textContent = 'Skip to main content';
    skipLink.className = 'skip-link';
    skipLink.style.cssText = `
        position: absolute;
        top: -40px;
        left: 6px;
        background: var(--interactive-primary);
        color: var(--surface-primary);
        padding: 8px;
        text-decoration: none;
        z-index: 10000;
        border-radius: 4px;
        transition: top 0.2s;
    `;

    skipLink.addEventListener('focus', function() {
        this.style.top = '6px';
    });

    skipLink.addEventListener('blur', function() {
        this.style.top = '-40px';
    });

    document.body.insertBefore(skipLink, document.body.firstChild);

    // Add main landmark
    const main = document.querySelector('.main');
    if (main) {
        main.id = 'main';
        main.setAttribute('role', 'main');
    }
}

// Analytics tracking helper
function trackEvent(eventName, properties = {}) {
    // Basic console logging for development
    // In production, this would integrate with analytics service
    console.log(`Event: ${eventName}`, properties);

    // Example Google Analytics 4 integration:
    // if (typeof gtag !== 'undefined') {
    //     gtag('event', eventName, properties);
    // }
}

// Page visibility API for performance optimization
document.addEventListener('visibilitychange', function() {
    if (document.hidden) {
        // Page is hidden, pause expensive operations
        trackEvent('page_hidden');
    } else {
        // Page is visible, resume operations
        trackEvent('page_visible');
    }
});

// Export for potential external use
window.HomepageEffects = {
    trackEvent,
    smoothScrollTo,
    initializeScrollAnimations
};