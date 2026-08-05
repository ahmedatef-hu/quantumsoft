// QuantumSoft Portfolio Website JavaScript

document.addEventListener('DOMContentLoaded', function () {
    // Initialize quantum loading animation
    initQuantumLoader();
    
    // Initialize scroll animations
    initScrollAnimations();
    
    // Initialize navbar scroll effect
    initNavbarScroll();
    
    // Initialize navbar active link highlighting
    initNavbarActiveLinks();
    
    // Initialize mobile menu
    initMobileMenu();
    
    // Initialize smooth scrolling
    initSmoothScrolling();
    
    // Initialize contact form
    initContactForm();
    
    // Initialize carousels
    initCarousels();
});

// Quantum Loading Animation Controller
function initQuantumLoader() {
    const loader = document.querySelector('.quantum-loader');
    if (!loader) return;

    // Simulate loading progress
    const progressBar = document.querySelector('.quantum-progress-bar');
    let progress = 0;
    
    const updateProgress = () => {
        progress += Math.random() * 15;
        if (progress > 100) progress = 100;
        
        if (progressBar) {
            progressBar.style.width = progress + '%';
        }
        
        if (progress < 100) {
            setTimeout(updateProgress, 100 + Math.random() * 200);
        } else {
            // Hide loader when complete
            setTimeout(() => {
                hideQuantumLoader();
            }, 500);
        }
    };
    
    // Start progress simulation
    setTimeout(updateProgress, 300);
    
    // Ensure loader hides after window load (fallback)
    window.addEventListener('load', () => {
        setTimeout(() => {
            hideQuantumLoader();
        }, 1000);
    });
    
    // Hide loader after maximum time (safety net)
    setTimeout(() => {
        hideQuantumLoader();
    }, 5000);
}

function hideQuantumLoader() {
    const loader = document.querySelector('.quantum-loader');
    if (loader && !loader.classList.contains('hidden')) {
        loader.classList.add('hidden');
        
        // Remove from DOM after transition
        setTimeout(() => {
            if (loader.parentNode) {
                loader.parentNode.removeChild(loader);
            }
        }, 800);
        
        // Trigger page animations after loader disappears
        setTimeout(() => {
            triggerPageAnimations();
        }, 400);
    }
}

function triggerPageAnimations() {
    // Add entrance animations to main content
    const heroContent = document.querySelector('.hero-content');
    const heroLogo = document.querySelector('.hero-logo');
    
    if (heroContent) {
        heroContent.style.animation = 'fadeInUp 1s ease-out forwards';
    }
    
    if (heroLogo) {
        heroLogo.style.animation = 'slideInRight 1s ease-out 0.3s forwards';
    }
}

// Customizable loader colors function
function setLoaderColors(primary, secondary, accent) {
    const root = document.documentElement;
    root.style.setProperty('--loader-primary', primary);
    root.style.setProperty('--loader-secondary', secondary);
    root.style.setProperty('--loader-accent', accent);
    root.style.setProperty('--loader-glow', primary.replace(')', ', 0.3)').replace('rgb', 'rgba'));
}

// Initialize scroll animations
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function (entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);

    const animateElements = document.querySelectorAll('.service-card, .portfolio-item, .feature-item, .contact-info, .contact-form');
    animateElements.forEach(el => {
        observer.observe(el);
    });
}

// Initialize navbar scroll effect
function initNavbarScroll() {
    const navbar = document.getElementById('navbar');
    const logo = document.querySelector('.navbar-logo-img img');
    
    if (!navbar) {
        console.error('Navbar element not found');
        return;
    }
    
    window.addEventListener('scroll', function () {
        if (window.scrollY > 450) {
            navbar.classList.add('scrolled');
            console.log('Added scrolled class'); // Debug log
            if (logo) {
                logo.src = 'images/logo-scroll.png';
            }
        } else {
            navbar.classList.remove('scrolled');
            console.log('Removed scrolled class'); // Debug log
            if (logo) {
                logo.src = 'images/logo1.png';
            }
        }
    });
}

// Initialize mobile menu
function initMobileMenu() {
    const navbarToggler = document.querySelector('.navbar-toggler');
    const navbarCollapse = document.querySelector('.navbar-collapse');
    const navLinks = document.querySelectorAll('.navbar-nav .nav-link');

    navLinks.forEach(link => {
        link.addEventListener('click', function () {
            if (navbarCollapse.classList.contains('show')) {
                navbarToggler.click();
            }
        });
    });
}

// Initialize smooth scrolling
function initSmoothScrolling() {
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
}

// Initialize carousels
function initCarousels() {
    // Bootstrap carousels are automatically initialized
    // This function can be used for custom carousel functionality if needed
}

// Initialize navbar active link highlighting
function initNavbarActiveLinks() {
    const navLinks = document.querySelectorAll('.navbar-nav .nav-link');
    
    function updateActiveLink() {
        let current = '';
        const sections = document.querySelectorAll('section[id]');
        const scrollPosition = window.scrollY + 150; // Offset for navbar height

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;

            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });

        // Handle case when at top of page
        if (window.scrollY < 100) {
            current = 'home';
        }

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    }

    // Update on scroll
    window.addEventListener('scroll', updateActiveLink);
    
    // Update on page load
    updateActiveLink();
}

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

// Scroll to top button
function initScrollToTop() {
    // Create scroll to top button
    const scrollToTopBtn = document.createElement('div');
    scrollToTopBtn.className = 'scroll-to-top';
    scrollToTopBtn.innerHTML = '<i class="fas fa-chevron-up"></i>';
    document.body.appendChild(scrollToTopBtn);

    // Show/hide button based on scroll position
    window.addEventListener('scroll', function () {
        if (window.scrollY > 300) {
            scrollToTopBtn.classList.add('show');
        } else {
            scrollToTopBtn.classList.remove('show');
        }
    });

    // Scroll to top functionality
    scrollToTopBtn.addEventListener('click', function () {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// Intersection Observer for animations
function initAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function (entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);

    // Observe elements for animation
    const animateElements = document.querySelectorAll('.service-card, .portfolio-item, .feature-item, .contact-info, .contact-form');
    animateElements.forEach(el => {
        observer.observe(el);
    });
}



// Portfolio items interaction
function initPortfolioItems() {
    const portfolioItems = document.querySelectorAll('.portfolio-item');

    portfolioItems.forEach(item => {
        item.addEventListener('mouseenter', function () {
            this.style.transform = 'translateY(-10px) scale(1.02)';
        });

        item.addEventListener('mouseleave', function () {
            this.style.transform = 'translateY(0) scale(1)';
        });

        // Add click functionality for portfolio items
        item.addEventListener('click', function (e) {
            // Check if clicked on a link
            if (e.target.tagName === 'A' || e.target.closest('a')) {
                return; // Let the link handle the click
            }

            const title = this.querySelector('.portfolio-overlay h5').textContent;
            const description = this.querySelector('.portfolio-overlay p').textContent;

            showPortfolioModal(title, description);
        });
    });
}

// Loading animations
function initLoadingAnimations() {
    // Add loading class to elements
    const loadingElements = document.querySelectorAll('.service-card, .portfolio-item, .feature-item');

    loadingElements.forEach((el, index) => {
        el.classList.add('loading');

        setTimeout(() => {
            el.classList.add('loaded');
        }, index * 100);
    });
}

// Utility functions
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas ${getNotificationIcon(type)}"></i>
            <span>${message}</span>
        </div>
    `;

    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${getNotificationColor(type)};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 10px;
        box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
        z-index: 10000;
        transform: translateX(100%);
        transition: transform 0.3s ease;
        max-width: 300px;
    `;

    document.body.appendChild(notification);

    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);

    // Remove after 5 seconds
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 5000);
}

// Video Modal Functions
function openVideoModal() {
    const modal = document.getElementById('videoModal');
    const video = document.getElementById('modalVideo');
    
    if (modal && video) {
        modal.classList.add('active');
        modal.style.display = 'flex';
        
        // Prevent body scrolling when modal is open
        document.body.style.overflow = 'hidden';
        
        // Reset and play video
        video.currentTime = 0;
        video.muted = false; // Ensure video is not muted
        
        // Play video with error handling
        const playPromise = video.play();
        if (playPromise !== undefined) {
            playPromise.catch(error => {
                console.log('Autoplay prevented, user interaction required:', error);
                // Video will still have controls for manual play
            });
        }
    }
}

function closeVideoModal() {
    const modal = document.getElementById('videoModal');
    const video = document.getElementById('modalVideo');
    
    if (modal && video) {
        // Pause and reset video
        video.pause();
        video.currentTime = 0;
        
        // Hide modal with animation
        modal.classList.remove('active');
        
        // Restore body scrolling
        document.body.style.overflow = 'auto';
        
        // Hide modal after animation completes
        setTimeout(() => {
            modal.style.display = 'none';
        }, 300);
    }
}

// Initialize video modal event listeners
document.addEventListener('DOMContentLoaded', function() {
    const modal = document.getElementById('videoModal');
    
    if (modal) {
        // Close on Escape key
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape' && modal.classList.contains('active')) {
                closeVideoModal();
            }
        });
        
        // Prevent video clicks from closing modal
        const videoContainer = modal.querySelector('.video-container');
        if (videoContainer) {
            videoContainer.addEventListener('click', function(e) {
                e.stopPropagation();
            });
        }
        
        // Ensure video loads properly
        const video = document.getElementById('modalVideo');
        if (video) {
            video.addEventListener('loadeddata', function() {
                console.log('Video loaded successfully');
            });
            
            video.addEventListener('error', function(e) {
                console.error('Video loading error:', e);
            });
        }
    }
});

function getNotificationIcon(type) {
    switch (type) {
        case 'success': return 'fa-check-circle';
        case 'error': return 'fa-exclamation-circle';
        case 'warning': return 'fa-exclamation-triangle';
        default: return 'fa-info-circle';
    }
}

function getNotificationColor(type) {
    switch (type) {
        case 'success': return '#10b981';
        case 'error': return '#ef4444';
        case 'warning': return '#f59e0b';
        default: return '#004aad';
    }
}

function showPortfolioModal(title, description) {
    // Create modal
    const modal = document.createElement('div');
    modal.className = 'portfolio-modal';
    modal.innerHTML = `
        <div class="modal-overlay">
            <div class="modal-content">
                <div class="modal-header">
                    <h3>${title}</h3>
                    <button class="modal-close">&times;</button>
                </div>
                <div class="modal-body">
                    <p>${description}</p>
                    <div class="modal-features">
                        <h4>Key Features:</h4>
                        <ul>
                            <li>Responsive Design</li>
                            <li>Modern UI/UX</li>
                            <li>Performance Optimized</li>
                            <li>Cross-platform Compatibility</li>
                        </ul>
                    </div>
                </div>
                <div class="modal-footer">
                    <button class="btn btn-primary">View Project</button>
                    <button class="btn btn-outline-secondary modal-close">Close</button>
                </div>
            </div>
        </div>
    `;

    // Add modal styles
    const style = document.createElement('style');
    style.textContent = `
        .portfolio-modal {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            z-index: 10000;
            animation: fadeIn 0.3s ease;
        }
        .modal-overlay {
            background: rgba(0, 0, 0, 0.8);
            width: 100%;
            height: 100%;
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 1rem;
        }
        .modal-content {
            background: white;
            border-radius: 15px;
            max-width: 500px;
            width: 100%;
            max-height: 80vh;
            overflow-y: auto;
            animation: slideIn 0.3s ease;
        }
        .modal-header {
            padding: 1.5rem;
            border-bottom: 1px solid #e5e7eb;
            display: flex;
            justify-content: space-between;
            align-items: center;
        }
        .modal-header h3 {
            margin: 0;
            color: #004aad;
        }
        .modal-close {
            background: none;
            border: none;
            font-size: 1.5rem;
            cursor: pointer;
            color: #6b7280;
        }
        .modal-body {
            padding: 1.5rem;
        }
        .modal-features {
            margin-top: 1rem;
        }
        .modal-features ul {
            list-style: none;
            padding: 0;
        }
        .modal-features li {
            padding: 0.25rem 0;
            padding-left: 1.5rem;
            position: relative;
        }
        .modal-features li::before {
            content: '✓';
            position: absolute;
            left: 0;
            color: #004aad;
            font-weight: bold;
        }
        .modal-footer {
            padding: 1.5rem;
            border-top: 1px solid #e5e7eb;
            display: flex;
            gap: 1rem;
            justify-content: flex-end;
        }
        @keyframes slideIn {
            from {
                opacity: 0;
                transform: translateY(-50px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }
    `;

    document.head.appendChild(style);
    document.body.appendChild(modal);

    // Close modal functionality
    const closeButtons = modal.querySelectorAll('.modal-close');
    closeButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            modal.style.animation = 'fadeOut 0.3s ease';
            setTimeout(() => {
                document.body.removeChild(modal);
                document.head.removeChild(style);
            }, 300);
        });
    });

    // Close on overlay click
    modal.querySelector('.modal-overlay').addEventListener('click', (e) => {
        if (e.target === modal.querySelector('.modal-overlay')) {
            closeButtons[0].click();
        }
    });
}

// Add CSS for animations
const animationCSS = `
    .animate-in {
        animation: fadeInUp 0.6s ease forwards;
    }
    
    @keyframes fadeInUp {
        from {
            opacity: 0;
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
    
    @keyframes fadeOut {
        from {
            opacity: 1;
        }
        to {
            opacity: 0;
        }
    }
    
    .notification-content {
        display: flex;
        align-items: center;
        gap: 0.5rem;
    }
    
    .notification-content i {
        font-size: 1.2rem;
    }
`;

// Inject animation CSS
const styleSheet = document.createElement('style');
styleSheet.textContent = animationCSS;
document.head.appendChild(styleSheet);

// Parallax effect for hero section
window.addEventListener('scroll', function () {
    const scrolled = window.pageYOffset;
    const heroSection = document.querySelector('.hero-section');

    if (heroSection) {
        const rate = scrolled * -0.5;
        heroSection.style.transform = `translateY(${rate}px)`;
    }
});

// Typing effect removed to prevent interference with CSS animations

// Add counter animation for statistics
function animateCounters() {
    const counters = document.querySelectorAll('.counter');

    counters.forEach(counter => {
        const target = parseInt(counter.getAttribute('data-target'));
        const duration = 2000; // 2 seconds
        const increment = target / (duration / 16); // 60fps
        let current = 0;

        const updateCounter = () => {
            current += increment;
            if (current < target) {
                counter.textContent = Math.floor(current);
                requestAnimationFrame(updateCounter);
            } else {
                counter.textContent = target;
            }
        };

        updateCounter();
    });
}

// Initialize counter animation when in view
const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            animateCounters();
            counterObserver.unobserve(entry.target);
        }
    });
});

// Observe counter section if it exists
const counterSection = document.querySelector('.counter-section');
if (counterSection) {
    counterObserver.observe(counterSection);
}

// Initialize project page animations
function initProjectPageAnimations() {
    const animateElements = document.querySelectorAll('.animate-on-scroll');
    
    const projectObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate');
                projectObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    animateElements.forEach(el => {
        projectObserver.observe(el);
    });
}

// Initialize project page animations on load
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initProjectPageAnimations);
} else {
    initProjectPageAnimations();
}
