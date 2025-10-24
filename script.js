// Mobile Navigation Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Navbar background on scroll
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 100) {
        navbar.style.background = 'rgba(10, 35, 66, 0.98)';
    } else {
        navbar.style.background = 'rgba(10, 35, 66, 0.95)';
    }
});

// Testimonials slider
let currentTestimonial = 0;
const testimonials = document.querySelectorAll('.testimonial-card');
const dots = document.querySelectorAll('.dot');

function showTestimonial(index) {
    testimonials.forEach((testimonial, i) => {
        testimonial.classList.remove('active');
        if (i === index) {
            testimonial.classList.add('active');
        }
    });
    
    dots.forEach((dot, i) => {
        dot.classList.remove('active');
        if (i === index) {
            dot.classList.add('active');
        }
    });
}

// Auto-rotate testimonials
setInterval(() => {
    currentTestimonial = (currentTestimonial + 1) % testimonials.length;
    showTestimonial(currentTestimonial);
}, 5000);

// Dot navigation for testimonials
dots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
        currentTestimonial = index;
        showTestimonial(currentTestimonial);
    });
});

// Scroll-triggered animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements for scroll animations
document.addEventListener('DOMContentLoaded', () => {
    const animatedElements = document.querySelectorAll('.feature-card, .service-card, .testimonial-card');
    
    animatedElements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(element);
    });
});

// Parallax effect for hero background
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const heroBackground = document.querySelector('.hero-background');
    const deliveryTruck = document.querySelector('.delivery-truck');
    
    if (heroBackground && scrolled < window.innerHeight) {
        heroBackground.style.transform = `translateY(${scrolled * 0.5}px)`;
        if (deliveryTruck) {
            deliveryTruck.style.transform = `translateY(${scrolled * 0.3}px)`;
        }
    }
});

// 3D hover effects for service cards
document.querySelectorAll('.service-card').forEach(card => {
    card.addEventListener('mouseenter', (e) => {
        card.style.transform = 'translateY(-15px) rotateX(5deg) rotateY(5deg)';
        card.style.boxShadow = '0 25px 50px rgba(0, 0, 0, 0.2)';
    });
    
    card.addEventListener('mouseleave', (e) => {
        card.style.transform = 'translateY(0) rotateX(0deg) rotateY(0deg)';
        card.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.1)';
    });
    
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        const rotateX = (y - centerY) / 10;
        const rotateY = (centerX - x) / 10;
        
        card.style.transform = `translateY(-15px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    });
});

// Floating animation for feature icons
document.querySelectorAll('.feature-icon').forEach(icon => {
    icon.addEventListener('mouseenter', () => {
        icon.style.animation = 'float 1s ease-in-out infinite';
    });
    
    icon.addEventListener('mouseleave', () => {
        icon.style.animation = 'none';
    });
});

// Button hover effects
document.querySelectorAll('.btn-primary, .btn-secondary').forEach(button => {
    button.addEventListener('mouseenter', () => {
        button.style.transform = 'translateY(-3px) scale(1.05)';
    });
    
    button.addEventListener('mouseleave', () => {
        button.style.transform = 'translateY(0) scale(1)';
    });
});

// Loading animation
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease';
    
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
});

// Scroll progress indicator
const scrollProgress = document.createElement('div');
scrollProgress.style.cssText = `
    position: fixed;
    top: 0;
    left: 0;
    width: 0%;
    height: 3px;
    background: linear-gradient(90deg, #FF6B00, #ff8533);
    z-index: 1001;
    transition: width 0.1s ease;
`;
document.body.appendChild(scrollProgress);

window.addEventListener('scroll', () => {
    const scrollTop = window.pageYOffset;
    const docHeight = document.body.offsetHeight - window.innerHeight;
    const scrollPercent = (scrollTop / docHeight) * 100;
    scrollProgress.style.width = scrollPercent + '%';
});

// Intersection Observer for navbar highlighting
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-menu a[href^="#"]');

const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const id = entry.target.getAttribute('id');
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${id}`) {
                    link.classList.add('active');
                }
            });
        }
    });
}, {
    threshold: 0.3
});

sections.forEach(section => {
    sectionObserver.observe(section);
});

// Add active class styles
const style = document.createElement('style');
style.textContent = `
    .nav-menu a.active {
        color: #FF6B00 !important;
    }
    .nav-menu a.active::after {
        width: 100% !important;
    }
`;
document.head.appendChild(style);

// Performance optimization: Throttle scroll events
function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    }
}

// Apply throttling to scroll events
const throttledScroll = throttle(() => {
    // Scroll-based animations here
}, 16); // ~60fps

window.addEventListener('scroll', throttledScroll);

// Additional Logistics Animations
document.addEventListener('DOMContentLoaded', () => {
    // Create floating package elements dynamically
    function createFloatingPackages() {
        const hero = document.querySelector('.hero');
        if (!hero) return;
        
        for (let i = 0; i < 6; i++) {
            const package = document.createElement('div');
            package.className = 'floating-package';
            package.style.cssText = `
                position: absolute;
                width: 15px;
                height: 15px;
                background: #FF6B00;
                border-radius: 2px;
                animation: floatUp ${8 + Math.random() * 4}s linear infinite;
                left: ${Math.random() * 100}%;
                top: 100%;
                z-index: 1;
            `;
            package.style.animationDelay = `${Math.random() * 5}s`;
            hero.appendChild(package);
        }
    }
    
    // Add CSS for floating packages
    const style = document.createElement('style');
    style.textContent = `
        @keyframes floatUp {
            0% {
                transform: translateY(0) rotate(0deg);
                opacity: 0;
            }
            10% {
                opacity: 1;
            }
            90% {
                opacity: 1;
            }
            100% {
                transform: translateY(-100vh) rotate(360deg);
                opacity: 0;
            }
        }
        
        .floating-package::before {
            content: '';
            position: absolute;
            top: -1px;
            left: 1px;
            right: 1px;
            height: 1px;
            background: #e55a00;
            border-radius: 1px;
        }
    `;
    document.head.appendChild(style);
    
    createFloatingPackages();
    
    // Scanning lines animation removed - only for hero section
    
    // Create data flow animation
    function createDataFlow() {
        const about = document.querySelector('.about');
        if (!about) return;
        
        const dataFlow = document.createElement('div');
        dataFlow.className = 'data-flow';
        dataFlow.style.cssText = `
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            pointer-events: none;
            z-index: 1;
        `;
        
        for (let i = 0; i < 3; i++) {
            const flow = document.createElement('div');
            flow.style.cssText = `
                position: absolute;
                width: 2px;
                height: 20px;
                background: linear-gradient(180deg, transparent, #FF6B00, transparent);
                animation: dataFlowMove ${4 + i}s linear infinite;
                left: ${20 + i * 30}%;
                top: 0;
            `;
            flow.style.animationDelay = `${i * 1.5}s`;
            dataFlow.appendChild(flow);
        }
        
        about.appendChild(dataFlow);
    }
    
    // Add data flow animation CSS
    const dataFlowStyle = document.createElement('style');
    dataFlowStyle.textContent = `
        @keyframes dataFlowMove {
            0% {
                transform: translateY(-100%);
                opacity: 0;
            }
            50% {
                opacity: 1;
            }
            100% {
                transform: translateY(100vh);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(dataFlowStyle);
    
    createDataFlow();
    
    // Create pulse effect for warehouse icons
    function addWarehousePulse() {
        const warehouses = document.querySelectorAll('.warehouse');
        warehouses.forEach((warehouse, index) => {
            warehouse.addEventListener('mouseenter', () => {
                warehouse.style.animation = 'warehousePulse 0.5s ease-in-out infinite';
            });
            warehouse.addEventListener('mouseleave', () => {
                warehouse.style.animation = 'warehousePulse 3s ease-in-out infinite';
            });
        });
    }
    
    addWarehousePulse();
    
    // Create package tracking simulation
    function simulatePackageTracking() {
        const serviceCards = document.querySelectorAll('.service-card');
        serviceCards.forEach((card, index) => {
            card.addEventListener('mouseenter', () => {
                // Create tracking dots
                const trackingDots = document.createElement('div');
                trackingDots.className = 'tracking-simulation';
                trackingDots.style.cssText = `
                    position: absolute;
                    top: 0;
                    left: 0;
                    width: 100%;
                    height: 100%;
                    pointer-events: none;
                    z-index: 10;
                `;
                
                for (let i = 0; i < 5; i++) {
                    const dot = document.createElement('div');
                    dot.style.cssText = `
                        position: absolute;
                        width: 4px;
                        height: 4px;
                        background: #FF6B00;
                        border-radius: 50%;
                        top: ${20 + i * 15}%;
                        left: ${10 + i * 20}%;
                        animation: trackingPulse 1s ease-in-out infinite;
                        animation-delay: ${i * 0.2}s;
                    `;
                    trackingDots.appendChild(dot);
                }
                
                card.appendChild(trackingDots);
            });
            
            card.addEventListener('mouseleave', () => {
                const trackingDots = card.querySelector('.tracking-simulation');
                if (trackingDots) {
                    trackingDots.remove();
                }
            });
        });
    }
    
    // Add tracking pulse animation CSS
    const trackingStyle = document.createElement('style');
    trackingStyle.textContent = `
        @keyframes trackingPulse {
            0%, 100% {
                transform: scale(1);
                opacity: 0.5;
            }
            50% {
                transform: scale(1.5);
                opacity: 1;
            }
        }
    `;
    document.head.appendChild(trackingStyle);
    
    simulatePackageTracking();
});
