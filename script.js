// ========================================
// MODERN PORTFOLIO WEBSITE - JAVASCRIPT
// Adds interactivity and form validation
// ========================================

// ========================================
// 1. CONTACT FORM HANDLING
// ========================================

// Get the contact form element
const contactForm = document.getElementById('contactForm');

// Add event listener for form submission
contactForm.addEventListener('submit', function(e) {
    // Prevent the form from doing the default action (reloading page)
    e.preventDefault();

    // Get form input values
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();

    // Validate form inputs are not empty
    if (!name || !email || !message) {
        showAlert('Please fill in all fields!', 'error');
        return;
    }

    // Validate email format using regular expression
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        showAlert('Please enter a valid email address!', 'error');
        return;
    }

    // If validation passes, show success message
    showAlert('Message sent successfully! I\'ll get back to you soon.', 'success');

    // Reset form fields to empty
    contactForm.reset();

    // In a real application, you would send the form data to a backend server here
    // For now, we're just showing a success message
});

// ========================================
// 2. ALERT/NOTIFICATION SYSTEM
// ========================================

/**
 * Shows a temporary alert message to the user
 * @param {string} message - The message to display
 * @param {string} type - Type of alert: 'success' or 'error'
 */
function showAlert(message, type) {
    // Create alert element
    const alert = document.createElement('div');
    alert.className = `alert alert-${type}`;
    alert.textContent = message;

    // Style the alert with inline CSS
    alert.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 1rem 1.5rem;
        border-radius: 0.5rem;
        font-weight: 600;
        z-index: 9999;
        animation: slideIn 0.3s ease;
    `;

    // Set different colors for success and error messages
    if (type === 'success') {
        alert.style.backgroundColor = '#10b981';  // Green for success
        alert.style.color = 'white';
    } else {
        alert.style.backgroundColor = '#ef4444';  // Red for error
        alert.style.color = 'white';
    }

    // Add alert to page
    document.body.appendChild(alert);

    // Remove alert after 4 seconds
    setTimeout(() => {
        alert.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => alert.remove(), 300);
    }, 4000);
}

// ========================================
// 3. SCROLL ANIMATIONS
// ========================================

/**
 * Detects when elements come into view and triggers animations
 * This adds fade-in effects as you scroll down the page
 */
function initScrollAnimations() {
    // Get all elements that should animate
    const observerElements = document.querySelectorAll('.skill-card, .about-text, .contact-card');

    // Create an Intersection Observer to detect when elements enter viewport
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            // When element comes into view
            if (entry.isIntersecting) {
                // Remove hidden class to trigger animation
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                // Stop observing this element (animation done)
                observer.unobserve(entry.target);
            }
        });
    }, {
        // Animation triggers when element is 100px from bottom of viewport
        rootMargin: '0px 0px -100px 0px'
    });

    // Start observing all elements
    observerElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'all 0.6s ease';
        observer.observe(el);
    });
}

// ========================================
// 4. SMOOTH SCROLL BEHAVIOR
// ========================================

/**
 * Smoothly scroll to a section when clicking navigation links
 * This provides a better user experience than instant scrolling
 */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        // Only prevent default for valid section links
        const href = this.getAttribute('href');
        const targetElement = document.querySelector(href);

        if (targetElement) {
            e.preventDefault();
            
            // Scroll smoothly to the target element
            targetElement.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ========================================
// 5. NAVIGATION HIGHLIGHT ON SCROLL
// ========================================

/**
 * Highlights the current section in navigation as you scroll
 * This shows users which section they're currently viewing
 */
window.addEventListener('scroll', () => {
    // Get all sections
    const sections = document.querySelectorAll('section[id]');
    
    let currentSection = '';

    // Loop through sections to find which one is in view
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;

        // Check if this section is currently in viewport
        if (window.pageYOffset >= sectionTop - 200) {
            currentSection = section.getAttribute('id');
        }
    });

    // Update navigation links - highlight the current section
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.style.color = '';
        // If this link corresponds to current section, highlight it
        if (link.getAttribute('href').slice(1) === currentSection) {
            link.style.color = '#6366f1';  // Primary color
            link.style.fontWeight = '700';
        }
    });
});

// ========================================
// 6. NAVBAR SCROLL EFFECT
// ========================================

/**
 * Changes navbar appearance when user scrolls down
 * Adds shadow effect for better visual separation
 */
let lastScrollTop = 0;
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    let scrollTop = window.pageYOffset || document.documentElement.scrollTop;

    // If scrolled past 50px, add shadow effect
    if (scrollTop > 50) {
        navbar.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.1)';
    } else {
        navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.05)';
    }

    lastScrollTop = scrollTop;
});

// ========================================
// 7. INITIALIZATION
// ========================================

/**
 * Run all initialization functions when page loads
 * This ensures all interactive features are ready
 */
document.addEventListener('DOMContentLoaded', () => {
    // Initialize scroll animations
    initScrollAnimations();

    // Log that the script loaded successfully
    console.log('Portfolio website loaded successfully! ✨');
});

// ========================================
// 8. ADD ANIMATION STYLES DYNAMICALLY
// ========================================

/**
 * Add slide-in and slide-out animations to document
 * These are used by the alert system
 */
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }

    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);
