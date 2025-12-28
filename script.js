// Global Variables
let isLoggedIn = false;
let currentUser = null;
let animationObserver = null;

// DOM Elements
const loginOverlay = document.getElementById('loginOverlay');
const mainWebsite = document.getElementById('mainWebsite');
const navbar = document.querySelector('.navbar');
const backToTop = document.getElementById('backToTop');
const hamburger = document.querySelector('.hamburger');
const navMenu = document. querySelector('.nav-menu');
const contactForm = document.getElementById('contactForm');

// Initialization
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
    setupEventListeners();
    setupAnimations();
    setupScrollEffects();
});

// App Initialization
function initializeApp() {
    console.log('🚀 Initializing Aditya Computer Academy Website.. .');
    
    // Initialize components directly
    initializeCounters();
    initializeGallery();
    initializeTypingEffect();
    
    console.log('✅ Website initialized successfully!');
}

// Event Listeners Setup
function setupEventListeners() {
    // Navigation
    setupNavigation();
    
    // Scroll events
    window.addEventListener('scroll', handleScroll);
    
    // Form submissions
    if (contactForm) {
        contactForm.addEventListener('submit', handleContactForm);
    }
    
    // Gallery filters
    setupGalleryFilters();
    
    // Button clicks
    setupButtonClicks();
    
    // Resize handler
    window.addEventListener('resize', handleResize);
}

// Google Login Callback (for real implementation)
function handleCredentialResponse(response) {
    console.log('Google Login Response:', response);
    
    // Decode JWT token (in real app, send to server for verification)
    try {
        const payload = JSON.parse(atob(response.credential.split('.')[1]));
        const user = {
            name: payload.name,
            email: payload.email,
            picture: payload.picture,
            loginTime: new Date().toISOString()
        };
        
        simulateLogin(user);
    } catch (error) {
        console.error('Login error:', error);
        showNotification('Login failed. Please try again.', 'error');
    }
}

// Simulate Login (for demo purposes)
function simulateLogin(user = null) {
    const demoUser = user || {
        name: 'Tribute Student',
        email: 'student@academy.com',
        picture: 'https://via.placeholder.com/150x150/4a90e2/ffffff?text=S',
        loginTime: new Date().toISOString()
    };
    
    // Store user data
    currentUser = demoUser;
    isLoggedIn = true;
    localStorage.setItem('academyUser', JSON. stringify(demoUser));
    
    // Show main website with animation
    loginOverlay.style.opacity = '0';
    setTimeout(() => {
        loginOverlay.style.display = 'none';
        mainWebsite.style.display = 'block';
        
        // Trigger entry animation
        setTimeout(() => {
            document.body.classList.add('app-loaded');
            initializeWelcomeAnimation();
        }, 100);
    }, 500);
    
    showNotification(`Welcome ${demoUser.name}! 🎉`, 'success');
    
    // Log analytics
    console.log('🔐 User logged in:', demoUser.name);
}

// Logout Function
function logout() {
    const confirmLogout = confirm('Are you sure you want to logout?');
    if (!confirmLogout) return;
    
    // Clear data
    currentUser = null;
    isLoggedIn = false;
    localStorage.removeItem('academyUser');
    
    // Show login screen
    mainWebsite.style.display = 'none';
    loginOverlay.style.display = 'flex';
    loginOverlay.style.opacity = '1';
    
    showNotification('Logged out successfully!  👋', 'info');
}

// Navigation Setup
function setupNavigation() {
    // Mobile menu toggle
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
            document.body.classList.toggle('menu-open');
        });
        
        // Close menu when clicking outside
        document.addEventListener('click', (e) => {
            if (!hamburger.contains(e.target) && !navMenu.contains(e.target)) {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
                document.body. classList.remove('menu-open');
            }
        });
    }
    
    // Smooth scroll for navigation links
    document.querySelectorAll('. nav-link').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href').substring(1);
            scrollToSection(targetId);
            
            // Close mobile menu
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
            document.body.classList.remove('menu-open');
            
            // Update active link
            updateActiveNavLink(link);
        });
    });
    
    // Back to top button
    if (backToTop) {
        backToTop.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }
}

// Scroll Handler
function handleScroll() {
    const scrollTop = window.pageYOffset;
    
    // Navbar scroll effect
    if (navbar) {
        if (scrollTop > 100) {
            navbar.classList. add('scrolled');
        } else {
            navbar.classList. remove('scrolled');
        }
    }
    
    // Back to top button
    if (backToTop) {
        if (scrollTop > 300) {
            backToTop.classList. add('show');
        } else {
            backToTop.classList.remove('show');
        }
    }
    
    // Update active navigation based on scroll position
    updateActiveNavOnScroll();
    
    // Parallax effect for hero section
    const hero = document.querySelector('.hero');
    if (hero) {
        const offset = scrollTop * 0.5;
        hero.style.transform = `translateY(${offset}px)`;
    }
}

// Update Active Navigation Link
function updateActiveNavLink(activeLink) {
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
    });
    activeLink.classList.add('active');
}

// Update Active Nav on Scroll
function updateActiveNavOnScroll() {
    const sections = document.querySelectorAll('section[id]');
    const scrollPos = window.pageYOffset + 150;
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section. offsetHeight;
        const sectionId = section.getAttribute('id');
        
        if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
            document.querySelectorAll('.nav-link').forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${sectionId}`) {
                    link.classList. add('active');
                }
            });
        }
    });
}

// Smooth Scroll to Section
function scrollToSection(targetId) {
    const targetElement = document.getElementById(targetId);
    if (targetElement) {
        const headerOffset = 80;
        const elementPosition = targetElement.offsetTop;
        const offsetPosition = elementPosition - headerOffset;
        
        window.scrollTo({
            top: offsetPosition,
            behavior: 'smooth'
        });
    }
}

// Initialize Counter Animations
function initializeCounters() {
    const counters = document.querySelectorAll('.stat-number');
    
    const observerOptions = {
        threshold: 0.5,
        rootMargin: '0px 0px -100px 0px'
    };
    
    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counter = entry.target;
                const target = parseInt(counter.getAttribute('data-target'));
                animateCounter(counter, target);
                counterObserver.unobserve(counter);
            }
        });
    }, observerOptions);
    
    counters. forEach(counter => {
        counterObserver.observe(counter);
    });
}

// Animate Counter
function animateCounter(element, target) {
    let current = 0;
    const increment = target / 100;
    const duration = 2000;
    const stepTime = duration / 100;
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            current = target;
            clearInterval(timer);
        }
        element.textContent = Math.floor(current);
    }, stepTime);
}

// Initialize Typing Effect
function initializeTypingEffect() {
    const typingTexts = [
        'Excellence in Computer Education',
        'Practical Learning Approach',
        'Building Future Professionals',
        'Your Success, Our Priority'
    ];
    
    const typingElement = document.querySelector('.typing-text');
    if (! typingElement) return;
    
    let currentTextIndex = 0;
    let currentCharIndex = 0;
    let isDeleting = false;
    
    function typeText() {
        const currentText = typingTexts[currentTextIndex];
        
        if (isDeleting) {
            currentCharIndex--;
            typingElement.textContent = currentText.substring(0, currentCharIndex);
            
            if (currentCharIndex === 0) {
                isDeleting = false;
                currentTextIndex = (currentTextIndex + 1) % typingTexts.length;
                setTimeout(typeText, 500);
                return;
            }
        } else {
            currentCharIndex++;
            typingElement.textContent = currentText.substring(0, currentCharIndex);
            
            if (currentCharIndex === currentText.length) {
                isDeleting = true;
                setTimeout(typeText, 2000);
                return;
            }
        }
        
        const typingSpeed = isDeleting ? 50 : 100;
        setTimeout(typeText, typingSpeed);
    }
    
    // Start typing effect after a delay
    setTimeout(typeText, 1000);
}

// Gallery Setup
function initializeGallery() {
    const galleryItems = document.querySelectorAll('.gallery-item');
    
    galleryItems.forEach(item => {
        item.addEventListener('click', () => {
            openLightbox(item);
        });
    });
}

// Gallery Filter Setup
function setupGalleryFilters() {
    const filterButtons = document.querySelectorAll('.tab-btn');
    const galleryItems = document.querySelectorAll('.gallery-item');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            const filter = button.getAttribute('data-category');
            
            // Update active button
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            
            // Filter items with animation
            galleryItems.forEach((item, index) => {
                const itemCategory = item.getAttribute('data-category');
                
                setTimeout(() => {
                    if (filter === 'all' || itemCategory === filter) {
                        item.style.display = 'block';
                        item.style.animation = 'fadeInUp 0.5s ease forwards';
                    } else {
                        item.style.animation = 'fadeOut 0.3s ease forwards';
                        setTimeout(() => {
                            item. style.display = 'none';
                        }, 300);
                    }
                }, index * 100);
            });
        });
    });
}

// Lightbox for Gallery
function openLightbox(item) {
    const img = item.querySelector('img');
    const title = item.querySelector('h4').textContent;
    const description = item.querySelector('p').textContent;
    
    // Create lightbox
    const lightbox = document.createElement('div');
    lightbox.className = 'lightbox';
    lightbox.innerHTML = `
        <div class="lightbox-content">
            <button class="lightbox-close">&times;</button>
            <img src="${img.src}" alt="${img.alt}">
            <div class="lightbox-info">
                <h3>${title}</h3>
                <p>${description}</p>
            </div>
        </div>
    `;
    
    document.body.appendChild(lightbox);
    
    // Add styles
    lightbox.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width:  100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.9);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 10000;
        animation: fadeIn 0.3s ease;
    `;
    
    // Close lightbox
    const closeBtn = lightbox.querySelector('.lightbox-close');
    closeBtn.addEventListener('click', () => {
        lightbox.style.animation = 'fadeOut 0.3s ease';
        setTimeout(() => {
            document.body. removeChild(lightbox);
        }, 300);
    });
    
    // Close on outside click
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) {
            closeBtn.click();
        }
    });
}

// Contact Form Handler
function handleContactForm(e) {
    e.preventDefault();
    
    const formData = new FormData(contactForm);
    const data = Object.fromEntries(formData. entries());
    
    // Validate form
    if (!validateContactForm(data)) {
        return;
    }
    
    // Show loading
    const submitBtn = contactForm.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
    submitBtn.disabled = true;
    
    // Simulate form submission
    setTimeout(() => {
        // Reset button
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
        
        // Show success message
        showNotification('Thank you for your message! We will contact you soon.  📧', 'success');
        
        // Reset form
        contactForm.reset();
        
        // Reset floating labels
        contactForm.querySelectorAll('.form-group').forEach(group => {
            const input = group.querySelector('input, textarea, select');
            const label = group.querySelector('label');
            if (input && label && ! input.value) {
                label.style.top = input.tagName === 'TEXTAREA' ?  '25px' : '50%';
                label.style.fontSize = '16px';
                label.style.color = 'var(--text-light)';
            }
        });
        
        // Log submission
        console.log('📧 Contact form submitted:', data);
        
    }, 2000);
}

// Validate Contact Form
function validateContactForm(data) {
    const { name, email, phone, course, message } = data;
    
    if (!name || name.length < 2) {
        showNotification('Please enter a valid name', 'error');
        return false;
    }
    
    if (!email || !isValidEmail(email)) {
        showNotification('Please enter a valid email address', 'error');
        return false;
    }
    
    if (!phone || phone.length < 10) {
        showNotification('Please enter a valid phone number', 'error');
        return false;
    }
    
    if (!course) {
        showNotification('Please select your course interest', 'error');
        return false;
    }
    
    if (!message || message.length < 10) {
        showNotification('Please enter a detailed message', 'error');
        return false;
    }
    
    return true;
}

// Email Validation
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Button Clicks Setup
function setupButtonClicks() {
    // Course enrollment buttons
    document.querySelectorAll('.course-card . btn').forEach(btn => {
        btn.addEventListener('click', () => {
            scrollToSection('contact');
            showNotification('Please fill the contact form to enroll!  📚', 'info');
        });
    });
    
    // Hero buttons
    const exploreCourses = document.querySelector('[onclick="scrollToSection(\'courses\')"]');
    if (exploreCourses) {
        exploreCourses.addEventListener('click', (e) => {
            e. preventDefault();
            scrollToSection('courses');
        });
    }
    
    const readTribute = document.querySelector('[onclick="scrollToSection(\'tribute\')"]');
    if (readTribute) {
        readTribute. addEventListener('click', (e) => {
            e.preventDefault();
            scrollToSection('tribute');
        });
    }
}

// Share Appreciation Function
function shareAppreciation() {
    if (navigator.share) {
        navigator. share({
            title: 'Tribute to Sawan Kumar Aditya Sir',
            text: 'A heartfelt tribute to an amazing teacher at Aditya Computer Academy',
            url: window.location. href
        }).then(() => {
            showNotification('Thank you for sharing! 🙏', 'success');
        }).catch(err => {
            console.log('Share failed:', err);
            fallbackShare();
        });
    } else {
        fallbackShare();
    }
}

// Fallback Share
function fallbackShare() {
    const shareText = `Check out this beautiful tribute to Sawan Kumar Aditya Sir at Aditya Computer Academy! 🙏\n\n${window.location.href}`;
    
    if (navigator.clipboard) {
        navigator.clipboard. writeText(shareText).then(() => {
            showNotification('Link copied to clipboard! 📋', 'success');
        });
    } else {
        // Fallback for older browsers
        const textArea = document.createElement('textarea');
        textArea.value = shareText;
        document.body. appendChild(textArea);
        textArea.select();
        document.execCommand('copy');
        document.body.removeChild(textArea);
        showNotification('Link copied to clipboard!  📋', 'success');
    }
}

// Animation Setup
function setupAnimations() {
    // Intersection Observer for scroll animations
    const observerOptions = {
        threshold:  0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    animationObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                
                // Add stagger animation for children
                const children = entry.target.querySelectorAll('.fade-in, .slide-left, .slide-right, .scale-up');
                children.forEach((child, index) => {
                    setTimeout(() => {
                        child.classList.add('visible');
                    }, index * 100);
                });
            }
        });
    }, observerOptions);
    
    // Observe elements for animation
    const animatedElements = document.querySelectorAll('.fade-in, .slide-left, .slide-right, .scale-up');
    animatedElements. forEach(el => {
        animationObserver.observe(el);
    });
    
    // Add animation classes to elements
    addAnimationClasses();
}

// Add Animation Classes
function addAnimationClasses() {
    // About cards
    document.querySelectorAll('.about-card').forEach((card, index) => {
        card.classList.add(index % 2 === 0 ?  'slide-left' : 'slide-right');
    });
    
    // Course cards
    document.querySelectorAll('.course-card').forEach(card => {
        card.classList.add('fade-in');
    });
    
    // Gallery items
    document.querySelectorAll('.gallery-item').forEach(item => {
        item.classList.add('scale-up');
    });
    
    // Feature items
    document.querySelectorAll('.feature-item').forEach(item => {
        item.classList. add('fade-in');
    });
}

// Welcome Animation
function initializeWelcomeAnimation() {
    const heroTitle = document.querySelector('.hero-title');
    const heroDescription = document.querySelector('.hero-description');
    const heroButtons = document.querySelector('.hero-buttons');
    const heroImage = document.querySelector('.hero-image');
    
    if (heroTitle) {
        heroTitle.style. animation = 'slideInLeft 1s ease 0.2s both';
    }
    if (heroDescription) {
        heroDescription.style.animation = 'slideInLeft 1s ease 0.4s both';
    }
    if (heroButtons) {
        heroButtons.style.animation = 'slideInLeft 1s ease 0.6s both';
    }
    if (heroImage) {
        heroImage.style.animation = 'slideInRight 1s ease 0.8s both';
    }
}

// Notification System
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    
    const icons = {
        success: '✅',
        error: '❌',
        warning: '⚠️',
        info: 'ℹ️'
    };
    
    notification. innerHTML = `
        <div class="notification-content">
            <span class="notification-icon">${icons[type]}</span>
            <span class="notification-message">${message}</span>
            <button class="notification-close">&times;</button>
        </div>
    `;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: var(--white);
        color: var(--text-dark);
        padding: 15px 20px;
        border-radius:  var(--border-radius);
        box-shadow: var(--shadow-hover);
        border-left: 4px solid ${getNotificationColor(type)};
        z-index: 10000;
        transform: translateX(400px);
        transition: transform 0.3s ease;
        max-width: 300px;
        font-family: var(--font-primary);
    `;
    
    document.body.appendChild(notification);
    
    // Show notification
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Close button
    const closeBtn = notification.querySelector('.notification-close');
    closeBtn.addEventListener('click', () => {
        hideNotification(notification);
    });
    
    // Auto hide after 5 seconds
    setTimeout(() => {
        if (document.body.contains(notification)) {
            hideNotification(notification);
        }
    }, 5000);
    
    // Log notification
    console.log(`📢 ${type. toUpperCase()}: ${message}`);
}

// Hide Notification
function hideNotification(notification) {
    notification.style.transform = 'translateX(400px)';
    setTimeout(() => {
        if (document.body.contains(notification)) {
            document.body.removeChild(notification);
        }
    }, 300);
}

// Get Notification Color
function getNotificationColor(type) {
    const colors = {
        success: '#4CAF50',
        error: '#f44336',
        warning: '#FF9800',
        info: '#2196F3'
    };
    return colors[type] || colors.info;
}

// Scroll Effects Setup
function setupScrollEffects() {
    // Parallax effect for shapes
    const shapes = document.querySelectorAll('. shape');
    
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const rate = scrolled * -0.3;
        
        shapes.forEach((shape, index) => {
            const speed = (index + 1) * 0.1;
            shape.style.transform = `translateY(${rate * speed}px) rotate(${scrolled * 0.1}deg)`;
        });
    });
}

// Handle Resize
function handleResize() {
    // Update gallery layout
    const galleryGrid = document.querySelector('.gallery-grid');
    if (galleryGrid) {
        // Recalculate masonry layout if needed
        console.log('🔄 Handling resize');
    }
}

// Preload Images
function preloadImages() {
    const imageUrls = [
        'https://images.unsplash.com/photo-1517180102446-f3ece451e9d8?w=600&h=400&fit=crop',
        'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=400&h=300&fit=crop',
        'https://images.unsplash.com/photo-1523580494863-6f3031224c94?w=400&h=300&fit=crop'
    ];
    
    imageUrls.forEach(url => {
        const img = new Image();
        img.src = url;
    });
}

// Performance Monitoring
function initializePerformanceMonitoring() {
    if ('performance' in window) {
        window.addEventListener('load', () => {
            const perfData = performance.getEntriesByType('navigation')[0];
            console.log('🚀 Page Load Performance:', {
                loadTime: Math.round(perfData.loadEventEnd - perfData.loadEventStart),
                domReady: Math.round(perfData.domContentLoadedEventEnd - perfData.domContentLoadedEventStart),
                totalTime: Math.round(perfData.loadEventEnd - perfData.fetchStart)
            });
        });
    }
}

// Error Handling
window.addEventListener('error', (e) => {
    console.error('🔴 JavaScript Error:', e. error);
    console.log('An error occurred. Please try again.');
});

// Unhandled Promise Rejections
window.addEventListener('unhandledrejection', (e) => {
    console.error('🔴 Unhandled Promise Rejection:', e.reason);
    e.preventDefault();
});

// Page Visibility API
document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
        console.log('👁️ Page hidden');
    } else {
        console.log('👁️ Page visible');
    }
});

// Service Worker Registration (for PWA features)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker. register('/sw.js')
            .then(registration => {
                console.log('🔧 Service Worker registered:', registration);
            })
            .catch(error => {
                console.log('🔧 Service Worker registration failed:', error);
            });
    });
}

// Analytics Tracking (placeholder)
function trackEvent(category, action, label) {
    console.log('📊 Analytics Event:', { category, action, label });
    
    // Google Analytics 4 example: 
    // gtag('event', action, {
    //     event_category: category,
    //     event_label: label
    // });
}

// Initialize performance monitoring
initializePerformanceMonitoring();

// Preload critical images
preloadImages();

// Export functions for global access
window.simulateLogin = simulateLogin;
window. logout = logout;
window.scrollToSection = scrollToSection;
window.shareAppreciation = shareAppreciation;
window.trackEvent = trackEvent;

// Final initialization message
console.log('✨ Aditya Computer Academy Website Ready!  ✨');
console.log('🙏 Tribute website for Sawan Kumar Aditya Sir');
console.log('Made with ❤️ by a grateful student');