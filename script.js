/* ============================================
   MODERN PREMIUM SAAS WEBSITE - SCRIPTS
   ============================================ */

// ========== ANIMATED COUNTERS ==========
/**
 * Animate counter values when element enters viewport
 * Increments from 0 to target value smoothly
 */
function animateCounters() {
    const statElements = document.querySelectorAll('[data-target]');
    
    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
                const target = parseInt(entry.target.dataset.target);
                animateCounter(entry.target, target);
                entry.target.classList.add('counted');
                counterObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    statElements.forEach(el => counterObserver.observe(el));
}

/**
 * Animate individual counter
 * @param {HTMLElement} element - The counter element
 * @param {number} target - Target value to count to
 */
function animateCounter(element, target) {
    let current = 0;
    const increment = target / 50; // 50 steps
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target + (element.textContent.includes('+') ? '+' : '');
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current) + (element.textContent.includes('+') ? '+' : '');
        }
    }, 30);
}

// Initialize counters on page load
window.addEventListener('DOMContentLoaded', () => {
    animateCounters();
});

// ========== DOM ELEMENTS ==========
const navbar = document.querySelector('.navbar');
const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');
const navLinks = document.querySelectorAll('.nav-link');
const ctaButton = document.getElementById('ctaButton');
const contactForm = document.getElementById('contactForm');

// ========== STICKY NAVBAR ==========
/**
 * Add active state to navbar when scrolling
 * Creates a sticky effect with shadow
 */
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('active');
    } else {
        navbar.classList.remove('active');
    }
});

// ========== MOBILE NAVIGATION TOGGLE ==========
/**
 * Toggle mobile menu visibility
 * Also handles animation of hamburger icon
 */
navToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    
    // Animate hamburger icon
    const spans = navToggle.querySelectorAll('span');
    spans[0].style.transform = navMenu.classList.contains('active') 
        ? 'rotate(45deg) translate(10px, 10px)' 
        : '';
    spans[1].style.opacity = navMenu.classList.contains('active') 
        ? '0' 
        : '1';
    spans[2].style.transform = navMenu.classList.contains('active') 
        ? 'rotate(-45deg) translate(7px, -7px)' 
        : '';
});

// ========== SMOOTH SCROLLING FOR NAVIGATION LINKS ==========
/**
 * Close mobile menu and smooth scroll to section
 * Prevents default link behavior for smooth experience
 */
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        // Close mobile menu after clicking
        navMenu.classList.remove('active');
        
        // Reset hamburger icon
        const spans = navToggle.querySelectorAll('span');
        spans[0].style.transform = '';
        spans[1].style.opacity = '1';
        spans[2].style.transform = '';
        
        // Smooth scroll is handled by CSS 'scroll-behavior: smooth'
    });
});

// ========== SCROLL ANIMATIONS ==========
/**
 * Intersection Observer for scroll animations
 * Triggers fade-in animations when elements enter viewport
 */
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.animation = entry.target.classList.contains('fade-in-up')
                ? 'fadeInUp 0.6s ease-out forwards'
                : entry.target.classList.contains('fade-in')
                ? 'fadeIn 0.6s ease-out forwards'
                : entry.target.classList.contains('slide-in-left')
                ? 'slideInLeft 0.6s ease-out forwards'
                : 'slideInRight 0.6s ease-out forwards';
            
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe all animated elements
document.querySelectorAll('.fade-in-up, .fade-in, .slide-in-left, .slide-in-right').forEach(el => {
    observer.observe(el);
});

// ========== CTA BUTTON CLICK HANDLER ==========
/**
 * Handle primary CTA button click
 * Shows a message or redirects to signup
 */
ctaButton.addEventListener('click', () => {
    // Scroll to contact section or show modal
    document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
    
    // Optional: Show a toast notification
    showNotification('Welcome! Check out our contact form to get started.', 'success');
});

// ========== CONTACT FORM SUBMISSION ==========
/**
 * Handle contact form submission
 * Validates form and shows success message
 */
contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Get form data
    const formData = new FormData(contactForm);
    const name = contactForm.querySelector('input[placeholder="Your Name"]').value.trim();
    const email = contactForm.querySelector('input[placeholder="Your Email"]').value.trim();
    const subject = contactForm.querySelector('input[placeholder="Subject"]').value.trim();
    const message = contactForm.querySelector('textarea[placeholder="Your Message"]').value.trim();
    
    // Validate form
    if (!name || !email || !subject || !message) {
        showNotification('Please fill in all fields.', 'error');
        return;
    }
    
    // Validate email format
    if (!isValidEmail(email)) {
        showNotification('Please enter a valid email address.', 'error');
        return;
    }
    
    // Show loading state
    const submitButton = contactForm.querySelector('button[type="submit"]');
    const originalText = submitButton.textContent;
    submitButton.textContent = 'Sending...';
    submitButton.disabled = true;
    
    // Simulate form submission (in production, send to backend)
    setTimeout(() => {
        // Reset form
        contactForm.reset();
        
        // Show success message
        showNotification('Thank you! Your message has been sent successfully. We\'ll get back to you soon!', 'success');
        
        // Reset button
        submitButton.textContent = originalText;
        submitButton.disabled = false;
        
        // Log form data (for demo purposes)
        console.log('Form Data:', { name, email, subject, message });
    }, 1500);
});

// ========== UTILITY FUNCTIONS ==========

/**
 * Validate email format using regex
 * @param {string} email - Email address to validate
 * @returns {boolean} - True if valid email format
 */
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

/**
 * Show notification/toast message
 * @param {string} message - Message to display
 * @param {string} type - Type of notification (success, error, info, warning)
 * @param {number} duration - Duration in milliseconds (default: 3000)
 */
function showNotification(message, type = 'info', duration = 3000) {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 16px 24px;
        background-color: ${getNotificationColor(type)};
        color: white;
        border-radius: 8px;
        font-size: 14px;
        font-weight: 500;
        box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
        z-index: 9999;
        animation: slideInRight 0.3s ease-out;
        max-width: 350px;
    `;
    notification.textContent = message;
    
    // Add close button
    const closeBtn = document.createElement('button');
    closeBtn.innerHTML = '×';
    closeBtn.style.cssText = `
        background: none;
        border: none;
        color: white;
        font-size: 24px;
        cursor: pointer;
        padding: 0;
        margin-left: 12px;
    `;
    closeBtn.addEventListener('click', () => notification.remove());
    notification.appendChild(closeBtn);
    
    // Add to DOM
    document.body.appendChild(notification);
    
    // Auto remove after duration
    setTimeout(() => {
        notification.style.animation = 'fadeOut 0.3s ease-out forwards';
        setTimeout(() => notification.remove(), 300);
    }, duration);
}

/**
 * Get notification color based on type
 * @param {string} type - Type of notification
 * @returns {string} - Color hex code
 */
function getNotificationColor(type) {
    const colors = {
        success: '#48bb78',
        error: '#f56565',
        warning: '#f6ad55',
        info: '#667eea'
    };
    return colors[type] || colors.info;
}

/**
 * Add fade-out animation if not already defined
 */
if (!document.styleSheets[0].cssRules.toString().includes('fadeOut')) {
    const style = document.createElement('style');
    style.textContent = `
        @keyframes fadeOut {
            from {
                opacity: 1;
                transform: translateY(0);
            }
            to {
                opacity: 0;
                transform: translateY(-20px);
            }
        }
    `;
    document.head.appendChild(style);
}

// ========== PARALLAX EFFECT (Optional Enhancement) ==========
/**
 * Create subtle parallax effect on hero section
 * Not critical but adds polish
 */
window.addEventListener('scroll', () => {
    const heroContent = document.querySelector('.hero-content');
    if (heroContent) {
        const scrolled = window.scrollY;
        heroContent.style.transform = `translateY(${scrolled * 0.5}px)`;
    }
});

// ========== PAGE LOAD ANALYTICS ==========
/**
 * Log when page has fully loaded
 * Can be extended for analytics tracking
 */
document.addEventListener('DOMContentLoaded', () => {
    console.log('ModernSaaS website loaded successfully!');
    
    // Add any initialization code here
    initializeAnimations();
});

/**
 * Initialize animations on page load
 * Ensures all animations are set up correctly
 */
function initializeAnimations() {
    // Get all animated elements
    const animatedElements = document.querySelectorAll('[class*="fade"], [class*="slide"]');
    
    // Set initial state for elements not yet in viewport
    animatedElements.forEach(el => {
        if (!el.classList.contains('fade-in-up') && 
            !el.classList.contains('fade-in') && 
            !el.classList.contains('slide-in-left') && 
            !el.classList.contains('slide-in-right')) {
            return;
        }
        
        const rect = el.getBoundingClientRect();
        if (rect.top > window.innerHeight) {
            el.style.opacity = '0';
        }
    });
}

// ========== KEYBOARD NAVIGATION ==========
/**
 * Close mobile menu on Escape key
 */
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && navMenu.classList.contains('active')) {
        navMenu.classList.remove('active');
        
        // Reset hamburger icon
        const spans = navToggle.querySelectorAll('span');
        spans[0].style.transform = '';
        spans[1].style.opacity = '1';
        spans[2].style.transform = '';
    }
});

// ========== PERFORMANCE OPTIMIZATION ==========
/**
 * Lazy load images if any exist
 * Improves initial page load performance
 */
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src || img.src;
                img.classList.add('loaded');
                imageObserver.unobserve(img);
            }
        });
    });
    
    document.querySelectorAll('img[data-src]').forEach(img => imageObserver.observe(img));
}

// ========== SERVICE WORKER FOR PWA (Optional) ==========
/**
 * Register service worker for progressive web app functionality
 * Uncomment if you want PWA support
 */
// if ('serviceWorker' in navigator) {
//     navigator.serviceWorker.register('/service-worker.js').catch(error => {
//         console.log('Service Worker registration failed:', error);
//     });
// }

// ========== EXPORT FOR TESTING ==========
// Expose functions for testing purposes
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        isValidEmail,
        showNotification,
        getNotificationColor
    };
}
