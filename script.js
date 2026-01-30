// Bootstrap navbar collapse on link click
document.querySelectorAll('.navbar-collapse a').forEach(link => {
    link.addEventListener('click', () => {
        const collapseElement = document.querySelector('.navbar-collapse');
        if (collapseElement.classList.contains('show')) {
            const bsCollapse = new bootstrap.Collapse(collapseElement, { toggle: true });
            bsCollapse.hide();
        }
    });
});

// Menu Filter Functionality
const filterButtons = document.querySelectorAll('.filter-btn');
const menuCategories = document.querySelectorAll('.menu-category');

filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        // Remove active class from all buttons
        filterButtons.forEach(btn => btn.classList.remove('active'));
        
        // Add active class to clicked button
        button.classList.add('active');
        
        // Get filter value
        const filterValue = button.getAttribute('data-filter');
        
        // Filter menu categories with animation
        menuCategories.forEach(category => {
            if (filterValue === 'all') {
                category.classList.remove('hidden');
                category.style.display = 'block';
                category.style.animation = 'fadeInUp 0.6s ease';
            } else {
                const categoryValue = category.getAttribute('data-category');
                if (filterValue === categoryValue) {
                    category.classList.remove('hidden');
                    category.style.display = 'block';
                    category.style.animation = 'fadeInUp 0.6s ease';
                } else {
                    category.classList.add('hidden');
                    category.style.display = 'none';
                }
            }
        });
    });
});

// Smooth scroll offset for fixed navbar
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#') {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                const headerOffset = 80;
                const elementPosition = target.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        }
    });
});

// Add animation to elements on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe menu items for animation
document.querySelectorAll('.menu-card').forEach(item => {
    item.style.opacity = '0';
    item.style.transform = 'translateY(20px)';
    item.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    observer.observe(item);
});

// Add active class to nav links based on scroll position
window.addEventListener('scroll', () => {
    let current = '';
    const sections = document.querySelectorAll('section');
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });
    
    document.querySelectorAll('.nav-link-custom').forEach(item => {
        item.classList.remove('active');
        if (item.getAttribute('href').slice(1) === current) {
            item.classList.add('active');
        }
    });
});

// Add hover effects to cards
document.querySelectorAll('.menu-card, .card, .hover-card').forEach(item => {
    item.addEventListener('mouseenter', function() {
        this.style.cursor = 'pointer';
    });
});

// Page load animation
window.addEventListener('load', () => {
    document.body.style.opacity = '1';
});

// Initial opacity
document.body.style.opacity = '0';
document.body.style.transition = 'opacity 0.3s ease';
setTimeout(() => {
    document.body.style.opacity = '1';
}, 100);

// Console greeting
console.log('%cWelcome to Sai Sogadu! 🍽️', 'font-size: 20px; color: #d4744e; font-weight: bold;');
console.log('%cEnjoy our authentic Karnataka cuisine!', 'font-size: 14px; color: #2d3436;');
