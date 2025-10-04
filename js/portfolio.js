// Portfolio page specific JavaScript

document.addEventListener('DOMContentLoaded', function() {
    initializePortfolioFilters();
    initializePortfolioAnimations();
});

function initializePortfolioFilters() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const portfolioItems = document.querySelectorAll('.portfolio-item');

    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            const filter = this.getAttribute('data-filter');

            // Update active button
            filterButtons.forEach(btn => btn.classList.remove('filter-btn--active'));
            this.classList.add('filter-btn--active');

            // Filter portfolio items
            filterPortfolioItems(portfolioItems, filter);

            // Track the filter event
            if (window.OliviaPortfolio && window.OliviaPortfolio.trackEvent) {
                window.OliviaPortfolio.trackEvent('portfolio_filter', { filter: filter });
            }
        });
    });
}

function filterPortfolioItems(items, filter) {
    items.forEach((item, index) => {
        const category = item.getAttribute('data-category');
        const shouldShow = filter === 'all' || category === filter;

        if (shouldShow) {
            // Show item with animation
            setTimeout(() => {
                item.style.display = 'block';
                item.classList.remove('portfolio-item--hidden');
                item.classList.add('animate-in');
            }, index * 50); // Stagger animation
        } else {
            // Hide item with animation
            item.classList.add('animate-out');
            setTimeout(() => {
                item.style.display = 'none';
                item.classList.add('portfolio-item--hidden');
                item.classList.remove('animate-out');
            }, 300);
        }
    });
}

function initializePortfolioAnimations() {
    // Intersection Observer for scroll animations
    if (window.OliviaPortfolio && window.OliviaPortfolio.createIntersectionObserver) {
        const observer = window.OliviaPortfolio.createIntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }
            });
        }, { threshold: 0.1 });

        // Observe portfolio items for scroll animations
        const portfolioItems = document.querySelectorAll('.portfolio-item');
        portfolioItems.forEach((item, index) => {
            // Initial state
            item.style.opacity = '0';
            item.style.transform = 'translateY(20px)';
            item.style.transition = `opacity 0.6s ease ${index * 0.1}s, transform 0.6s ease ${index * 0.1}s`;

            observer.observe(item);
        });
    }
}

// Portfolio item click handlers
document.addEventListener('click', function(e) {
    const portfolioItem = e.target.closest('.portfolio-item');

    if (portfolioItem) {
        const projectSlug = portfolioItem.getAttribute('data-project');

        if (projectSlug) {
            // Navigate to project detail page
            window.location.href = `project/${projectSlug}.html`;

            // Track click event
            if (window.OliviaPortfolio && window.OliviaPortfolio.trackEvent) {
                window.OliviaPortfolio.trackEvent('portfolio_item_click', { project: projectSlug });
            }
        }
    }
});

// Keyboard navigation for accessibility
document.addEventListener('keydown', function(e) {
    if (e.key === 'Enter' || e.key === ' ') {
        const focusedElement = document.activeElement;

        if (focusedElement.classList.contains('filter-btn')) {
            e.preventDefault();
            focusedElement.click();
        }

        if (focusedElement.classList.contains('portfolio-item')) {
            e.preventDefault();
            focusedElement.click();
        }
    }
});

// Search functionality (can be added in future)
function initializePortfolioSearch() {
    const searchInput = document.querySelector('#portfolio-search');

    if (searchInput) {
        searchInput.addEventListener('input', function() {
            const searchTerm = this.value.toLowerCase();
            const portfolioItems = document.querySelectorAll('.portfolio-item');

            portfolioItems.forEach(item => {
                const title = item.querySelector('.portfolio-item__title').textContent.toLowerCase();
                const description = item.querySelector('.portfolio-item__description').textContent.toLowerCase();
                const tag = item.querySelector('.portfolio-item__tag').textContent.toLowerCase();

                const matches = title.includes(searchTerm) ||
                              description.includes(searchTerm) ||
                              tag.includes(searchTerm);

                if (matches || searchTerm === '') {
                    item.style.display = 'block';
                    item.classList.remove('portfolio-item--hidden');
                } else {
                    item.style.display = 'none';
                    item.classList.add('portfolio-item--hidden');
                }
            });
        });
    }
}