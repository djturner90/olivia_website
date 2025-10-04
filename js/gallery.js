// Gallery page JavaScript for parallax effects and animations

document.addEventListener('DOMContentLoaded', function() {
    initializeGalleryAnimations();
    initializeParallaxEffects();
    initializeIntersectionObserver();
    initializeGalleryInteractions();
});

function initializeGalleryAnimations() {
    // Smooth scroll behavior for the scroll indicator
    const scrollIndicator = document.querySelector('.scroll-indicator');

    if (scrollIndicator) {
        scrollIndicator.addEventListener('click', function() {
            const firstSection = document.querySelector('.gallery-section');
            if (firstSection) {
                firstSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    }
}

function initializeParallaxEffects() {
    const galleryItems = document.querySelectorAll('.gallery-item[data-speed]');

    if (galleryItems.length === 0) return;

    function updateParallax() {
        const scrolled = window.pageYOffset;
        const windowHeight = window.innerHeight;

        galleryItems.forEach(item => {
            const rect = item.getBoundingClientRect();
            const speed = parseFloat(item.dataset.speed) || 0.5;
            const yPos = -(scrolled * speed);

            // Only apply parallax when item is in viewport or near viewport
            if (rect.bottom >= -200 && rect.top <= windowHeight + 200) {
                item.style.transform = `translateY(${yPos}px)`;
                item.classList.add('parallax-item');
            }
        });
    }

    // Throttle scroll events for better performance
    let ticking = false;

    function requestTick() {
        if (!ticking) {
            requestAnimationFrame(updateParallax);
            ticking = true;
        }
    }

    function handleScroll() {
        ticking = false;
        requestTick();
    }

    window.addEventListener('scroll', handleScroll, { passive: true });

    // Initial parallax setup
    updateParallax();
}

function initializeIntersectionObserver() {
    // Create intersection observer for fade-in animations
    const observerOptions = {
        root: null,
        rootMargin: '50px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                // Unobserve after animation to improve performance
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe all gallery items and section headers
    const elementsToObserve = document.querySelectorAll('.gallery-item, .section-header');
    elementsToObserve.forEach(el => {
        observer.observe(el);
    });
}

function initializeGalleryInteractions() {
    const galleryItems = document.querySelectorAll('.gallery-item');

    galleryItems.forEach(item => {
        // Add click handler for potential lightbox or detail view
        item.addEventListener('click', function() {
            const img = this.querySelector('img');
            const title = this.querySelector('.item-overlay h3')?.textContent || 'Untitled';

            // Track click event
            if (window.OliviaPortfolio && window.OliviaPortfolio.trackEvent) {
                window.OliviaPortfolio.trackEvent('gallery_item_click', {
                    title: title,
                    src: img.src
                });
            }

            // Future: Open lightbox or detail view
            openImageLightbox(img, title);
        });

        // Enhanced hover effects
        item.addEventListener('mouseenter', function() {
            // Add subtle glow effect
            this.style.boxShadow = '0 20px 50px rgba(139, 166, 142, 0.3)';
        });

        item.addEventListener('mouseleave', function() {
            // Reset shadow
            this.style.boxShadow = '';
        });
    });
}

function openImageLightbox(img, title) {
    // Create lightbox overlay
    const lightbox = document.createElement('div');
    lightbox.className = 'lightbox-overlay';
    lightbox.innerHTML = `
        <div class="lightbox-content">
            <button class="lightbox-close">&times;</button>
            <img src="${img.src}" alt="${img.alt}" class="lightbox-image">
            <div class="lightbox-info">
                <h3>${title}</h3>
            </div>
        </div>
    `;

    // Add lightbox styles
    lightbox.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.9);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 10000;
        opacity: 0;
        transition: opacity 0.3s ease;
    `;

    const lightboxContent = lightbox.querySelector('.lightbox-content');
    lightboxContent.style.cssText = `
        position: relative;
        max-width: 90vw;
        max-height: 90vh;
        display: flex;
        flex-direction: column;
        align-items: center;
    `;

    const lightboxImage = lightbox.querySelector('.lightbox-image');
    lightboxImage.style.cssText = `
        max-width: 100%;
        max-height: 80vh;
        object-fit: contain;
        border-radius: 8px;
    `;

    const lightboxClose = lightbox.querySelector('.lightbox-close');
    lightboxClose.style.cssText = `
        position: absolute;
        top: -40px;
        right: 0;
        background: none;
        border: none;
        color: white;
        font-size: 30px;
        cursor: pointer;
        z-index: 10001;
    `;

    const lightboxInfo = lightbox.querySelector('.lightbox-info');
    lightboxInfo.style.cssText = `
        margin-top: 20px;
        text-align: center;
        color: white;
    `;

    // Add to document
    document.body.appendChild(lightbox);
    document.body.style.overflow = 'hidden';

    // Animate in
    setTimeout(() => {
        lightbox.style.opacity = '1';
    }, 10);

    // Close handlers
    function closeLightbox() {
        lightbox.style.opacity = '0';
        setTimeout(() => {
            document.body.removeChild(lightbox);
            document.body.style.overflow = '';
        }, 300);
    }

    lightboxClose.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', function(e) {
        if (e.target === lightbox) {
            closeLightbox();
        }
    });

    // Keyboard handling
    function handleKeydown(e) {
        if (e.key === 'Escape') {
            closeLightbox();
            document.removeEventListener('keydown', handleKeydown);
        }
    }

    document.addEventListener('keydown', handleKeydown);
}

// Advanced scroll effects for section transitions
function initializeSectionTransitions() {
    const sections = document.querySelectorAll('.gallery-section');

    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;

        sections.forEach(section => {
            const rect = section.getBoundingClientRect();
            const windowHeight = window.innerHeight;

            // Calculate section progress (0 to 1)
            const progress = Math.max(0, Math.min(1,
                (windowHeight - rect.top) / (windowHeight + rect.height)
            ));

            // Apply subtle background color shift based on scroll position
            if (progress > 0 && progress < 1) {
                const opacity = Math.sin(progress * Math.PI) * 0.1;
                section.style.background = `rgba(139, 166, 142, ${opacity})`;
            }
        });
    });
}

// Initialize section transitions
initializeSectionTransitions();

// Export functions for potential external use
window.GalleryEffects = {
    openImageLightbox,
    initializeParallaxEffects,
    initializeIntersectionObserver
};