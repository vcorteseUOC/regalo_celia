/* ===== MISIÓN OPORTO - JAVASCRIPT COMPLETO ===== */

// Global variables
let isEnvelopeOpened = false;
let currentSection = 'mission';

// DOM Elements
const envelopeContainer = document.getElementById('envelopeContainer');
const envelopeOpened = document.getElementById('envelopeOpened');
const missionTexts = document.getElementById('missionTexts');
const openEnvelopeBtn = document.getElementById('openEnvelopeBtn');
const envelopeAnimation = document.getElementById('envelope-animation');
const seePlanBtn = document.getElementById('seePlanBtn');
const seeDestinationBtn = document.getElementById('seeDestinationBtn');
const backToStartBtn = document.getElementById('backToStartBtn');
const seeSurprisesBtn = document.getElementById('seeSurprisesBtn');

// Scroll blocking functions
function preventScroll(e) {
    e.preventDefault();
    e.stopPropagation();
    return false;
}

function preventScrollOnly(e) {
    // Only prevent scroll events, not clicks
    if (e.type === 'wheel' || e.type === 'mousewheel' || e.type === 'touchmove') {
        e.preventDefault();
        e.stopPropagation();
        return false;
    }
}

function blockScroll() {
    // Block wheel events
    window.addEventListener('wheel', preventScrollOnly, { passive: false });
    window.addEventListener('mousewheel', preventScrollOnly, { passive: false });
    
    // Block touch events
    window.addEventListener('touchmove', preventScrollOnly, { passive: false });
    
    // Block keyboard scrolling
    window.addEventListener('keydown', preventScrollOnly, { passive: false });
    
    // Block scroll events
    window.addEventListener('scroll', preventScrollOnly, { passive: false });
    
    // Set body styles
    document.body.style.overflow = 'hidden';
    document.body.style.position = 'fixed';
    document.body.style.top = '0';
    document.body.style.left = '0';
    document.body.style.width = '100%';
    document.body.style.height = '100%';
}

function unblockScroll() {
    // Remove all event listeners
    window.removeEventListener('wheel', preventScrollOnly);
    window.removeEventListener('mousewheel', preventScrollOnly);
    window.removeEventListener('touchmove', preventScrollOnly);
    window.removeEventListener('keydown', preventScrollOnly);
    window.removeEventListener('scroll', preventScrollOnly);
    
    // Reset body styles
    document.body.style.overflow = '';
    document.body.style.position = '';
    document.body.style.top = '';
    document.body.style.left = '';
    document.body.style.width = '';
    document.body.style.height = '';
    
    // Add scroll-enabled class for CSS
    document.body.classList.add('scroll-enabled');
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    // Block scroll initially
    blockScroll();
    
    initializeEventListeners();
    initializeNavigation();
    initializeScrollEffects();
});

// Event Listeners
function initializeEventListeners() {
    // Envelope interactions
    if (envelopeContainer) {
        envelopeContainer.addEventListener('click', handleEnvelopeClick);
    }
    
    if (openEnvelopeBtn) {
        openEnvelopeBtn.addEventListener('click', handleEnvelopeClick);
    }
    
    // Navigation buttons
    if (seePlanBtn) {
        seePlanBtn.addEventListener('click', () => navigateToSection('plan'));
    }
    
    if (seeDestinationBtn) {
        seeDestinationBtn.addEventListener('click', () => navigateToSection('destination'));
    }
    
    if (backToStartBtn) {
        backToStartBtn.addEventListener('click', () => navigateToSection('mission'));
    }
    
    if (seeSurprisesBtn) {
        seeSurprisesBtn.addEventListener('click', () => navigateToSection('surprises'));
    }
    
    // Surprise cards interactions
    initializeSurpriseCards();
}

// Navigation System
function initializeNavigation() {
    // Smooth scroll for navigation dots
    const navDots = document.querySelectorAll('.nav-dot');
    navDots.forEach(dot => {
        dot.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            navigateToSection(targetId);
        });
    });
    
    // Update active nav dot on scroll
    window.addEventListener('scroll', updateActiveNavDot);
}

function navigateToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        // Special handling for envelope animation
        if (sectionId === 'destination' && !isEnvelopeOpened) {
            showEnvelopeAnimation();
            setTimeout(() => {
                scrollToSection(sectionId);
            }, 2000);
        } else {
            scrollToSection(sectionId);
        }
    }
}

function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({ 
            behavior: 'smooth',
            block: 'start'
        });
        currentSection = sectionId;
        updateActiveNavDot();
    }
}

function updateActiveNavDot() {
    const sections = document.querySelectorAll('.screen');
    const navDots = document.querySelectorAll('.nav-dot');
    
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (window.pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });
    
    navDots.forEach(dot => {
        dot.classList.remove('active');
        if (dot.getAttribute('href') === `#${current}`) {
            dot.classList.add('active');
        }
    });
}

// Envelope Animation
function handleEnvelopeClick(e) {
    e.preventDefault();
    console.log('Envelope clicked!');
    
    if (isEnvelopeOpened) {
        console.log('Envelope already opened');
        return;
    }
    
    isEnvelopeOpened = true;
    console.log('Starting envelope opening sequence');
    
    // Step 1: Hide texts
    if (missionTexts) {
        missionTexts.classList.add('hidden');
        console.log('Texts hidden');
    }
    
    // Step 2: Center the envelope
    setTimeout(() => {
        if (envelopeContainer) {
            envelopeContainer.classList.add('centering');
            console.log('Envelope centering');
        }
    }, 500);
    
    // Step 3: Fade in sobre_abierto
    setTimeout(() => {
        if (envelopeOpened) {
            envelopeOpened.classList.remove('hidden');
            setTimeout(() => {
                envelopeOpened.classList.add('visible');
                console.log('Sobre abierto visible');
            }, 50);
        }
    }, 1300);
    
    // Step 4: Fade out sobre_cerrado
    setTimeout(() => {
        if (envelopeContainer) {
            envelopeContainer.classList.add('opening');
            console.log('Sobre cerrado fading out');
        }
    }, 1800);
    
    // Step 5: Show envelope animation after sequence
    setTimeout(() => {
        showEnvelopeAnimation();
    }, 2800);
}

function showEnvelopeAnimation() {
    if (envelopeAnimation) {
        envelopeAnimation.classList.remove('hidden');
        
        // Enable scroll and show navigation dots
        unblockScroll();
        
        // Auto-scroll to destination after animation
        setTimeout(() => {
            scrollToSection('destination');
        }, 3000);
    }
}

// Scroll Effects
function initializeScrollEffects() {
    // Add fade-in animation to sections as they come into view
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
    
    // Observe all sections
    const sections = document.querySelectorAll('.screen');
    sections.forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(30px)';
        section.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
        observer.observe(section);
    });
}

// Surprise Cards System
function initializeSurpriseCards() {
    const surpriseCards = document.querySelectorAll('.surprise-card');
    
    surpriseCards.forEach(card => {
        card.addEventListener('click', function() {
            if (this.classList.contains('locked')) {
                // Could add a shake animation or message
                this.style.animation = 'shake 0.5s ease';
                setTimeout(() => {
                    this.style.animation = '';
                }, 500);
            } else {
                // Could expand or show more details
                this.style.transform = 'scale(1.05)';
                setTimeout(() => {
                    this.style.transform = '';
                }, 200);
            }
        });
    });
}

// Utility function to unlock surprise cards
function unlockSurpriseCard(cardIndex) {
    const cards = document.querySelectorAll('.surprise-card');
    if (cards[cardIndex]) {
        cards[cardIndex].classList.remove('locked');
        cards[cardIndex].classList.add('unlocked');
        
        // Update badge
        const badge = cards[cardIndex].querySelector('.card-badge');
        if (badge) {
            badge.textContent = '¡LISTO! ✓';
        }
    }
}

// Utility function to lock surprise cards
function lockSurpriseCard(cardIndex) {
    const cards = document.querySelectorAll('.surprise-card');
    if (cards[cardIndex]) {
        cards[cardIndex].classList.add('locked');
        cards[cardIndex].classList.remove('unlocked');
        
        // Update badge
        const badge = cards[cardIndex].querySelector('.card-badge');
        if (badge) {
            badge.textContent = 'PRÓXIMAMENTE 🔒';
        }
    }
}

// Keyboard Navigation
document.addEventListener('keydown', function(e) {
    switch(e.key) {
        case 'ArrowDown':
            e.preventDefault();
            navigateToNextSection();
            break;
        case 'ArrowUp':
            e.preventDefault();
            navigateToPreviousSection();
            break;
        case 'Escape':
            navigateToSection('mission');
            break;
    }
});

function navigateToNextSection() {
    const sections = ['mission', 'destination', 'plan', 'surprises', 'clues', 'final'];
    const currentIndex = sections.indexOf(currentSection);
    const nextIndex = (currentIndex + 1) % sections.length;
    navigateToSection(sections[nextIndex]);
}

function navigateToPreviousSection() {
    const sections = ['mission', 'destination', 'plan', 'surprises', 'clues', 'final'];
    const currentIndex = sections.indexOf(currentSection);
    const prevIndex = currentIndex === 0 ? sections.length - 1 : currentIndex - 1;
    navigateToSection(sections[prevIndex]);
}

// Touch/Swipe Support for Mobile
let touchStartY = 0;
let touchEndY = 0;

document.addEventListener('touchstart', function(e) {
    touchStartY = e.changedTouches[0].screenY;
});

document.addEventListener('touchend', function(e) {
    touchEndY = e.changedTouches[0].screenY;
    handleSwipe();
});

function handleSwipe() {
    const swipeThreshold = 50;
    const diff = touchStartY - touchEndY;
    
    if (Math.abs(diff) > swipeThreshold) {
        if (diff > 0) {
            // Swipe up - next section
            navigateToNextSection();
        } else {
            // Swipe down - previous section
            navigateToPreviousSection();
        }
    }
}

// Performance optimization - Debounce scroll events
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Debounced scroll handler
const debouncedScrollHandler = debounce(updateActiveNavDot, 100);
window.addEventListener('scroll', debouncedScrollHandler);

// Add shake animation for locked cards
const style = document.createElement('style');
style.textContent = `
    @keyframes shake {
        0%, 100% { transform: translateX(0); }
        25% { transform: translateX(-10px); }
        75% { transform: translateX(10px); }
    }
`;
document.head.appendChild(style);

// Export functions for external use if needed
window.MissionOporto = {
    unlockSurpriseCard,
    lockSurpriseCard,
    navigateToSection,
    isEnvelopeOpened: () => isEnvelopeOpened
};

// Console Easter Egg
console.log('%c🌊 Misión Oporto 🌊', 'font-size: 20px; color: #1f5f85; font-weight: bold;');
console.log('%cUn regalo especial para un cumpleaños inolvidable', 'font-style: italic; color: #7c2638;');
console.log('Usa MissionOporto.unlockSurpriseCard(index) para desbloquear sorpresas');

// ===== Event Listeners =====
function setupEventListeners() {
    // Main action button
    const mainActionBtn = document.getElementById('main-action');
    if (mainActionBtn) {
        mainActionBtn.addEventListener('click', handleMainAction);
    }
    
    // Envelope container
    const envelopeContainer = document.getElementById('envelope-container');
    if (envelopeContainer) {
        envelopeContainer.addEventListener('click', handleEnvelopeClick);
    }
}

// ===== Main Action Handler =====
function handleMainAction() {
    // This will be implemented based on the specific interaction needed
    console.log('Main action clicked');
    
    // Example: Show next section or trigger animation
    showRevealSection();
}

            
                            }
            }, 400); // Wait for centering animation to complete
        }
    }, 100); // Reduced delay before centering
}

// ===== Open Envelope Click Handler =====
function handleOpenEnvelopeClick(e) {
    e.stopPropagation(); // Prevent envelope container click
    
    console.log('Open envelope clicked - revealing trip content');
    
    // Show trip reveal section
    const tripReveal = document.getElementById('tripReveal');
    
    if (tripReveal) {
        tripReveal.classList.add('active');
        
        // Start countdown only once
        if (!letterOpen) {
            letterOpen = true;
            startTripCountdown();
        }
    }
}


function startTripCountdown() {
    // Trip date: September 5, 2026
    const tripDate = new Date('2026-09-05T09:00:00').getTime();
    
    // Update immediately
    updateTripCountdown(tripDate);
    
    // Then update every second
    countdownInterval = setInterval(() => {
        updateTripCountdown(tripDate);
    }, 1000);
}

function updateTripCountdown(tripDate) {
    const now = new Date().getTime();
    const distance = tripDate - now;
    
    if (distance < 0) {
        // Countdown expired
        document.getElementById('trip-days').textContent = '00';
        document.getElementById('trip-hours').textContent = '00';
        document.getElementById('trip-minutes').textContent = '00';
        document.getElementById('trip-seconds').textContent = '00';
        
        if (countdownInterval) {
            clearInterval(countdownInterval);
            countdownInterval = null;
        }
        return;
    }
    
    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);
    
    document.getElementById('trip-days').textContent = String(days).padStart(2, '0');
    document.getElementById('trip-hours').textContent = String(hours).padStart(2, '0');
    document.getElementById('trip-minutes').textContent = String(minutes).padStart(2, '0');
    document.getElementById('trip-seconds').textContent = String(seconds).padStart(2, '0');
}

// ===== Section Navigation =====
function showRevealSection() {
    const welcomeSection = document.getElementById('welcome');
    const revealSection = document.getElementById('reveal');
    
    if (welcomeSection && revealSection) {
        // Hide welcome section
        welcomeSection.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        welcomeSection.style.opacity = '0';
        welcomeSection.style.transform = 'scale(0.95)';
        
        setTimeout(() => {
            welcomeSection.style.display = 'none';
            
            // Show reveal section
            revealSection.style.display = 'flex';
            revealSection.style.opacity = '0';
            revealSection.style.transform = 'scale(0.95)';
            
            setTimeout(() => {
                revealSection.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
                revealSection.style.opacity = '1';
                revealSection.style.transform = 'scale(1)';
            }, 50);
        }, 600);
    }
}

// ===== Animations =====
function animateEnvelope() {
    const envelope = document.getElementById('envelope-container');
    if (envelope) {
        envelope.style.transform = 'scale(1.1) rotate(5deg)';
        envelope.style.transition = 'transform 0.3s ease';
        
        setTimeout(() => {
            envelope.style.transform = 'scale(1) rotate(0deg)';
        }, 300);
    }
}

function addInitialAnimations() {
    // Add fade-in animations to elements
    const elements = [
        { selector: '.subtitle', delay: 0 },
        { selector: '.main-title', delay: 200 },
        { selector: '.description', delay: 400 },
        { selector: '.envelope-container', delay: 600 },
        { selector: '.primary-btn', delay: 800 },
        { selector: '.instruction-text', delay: 1000 }
    ];
    
    elements.forEach(({ selector, delay }) => {
        const element = document.querySelector(selector);
        if (element) {
            element.style.opacity = '0';
            element.style.transform = 'translateY(20px)';
            
            setTimeout(() => {
                element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
                element.style.opacity = '1';
                element.style.transform = 'translateY(0)';
            }, delay);
        }
    });
}

// ===== Utility Functions =====
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// ===== Responsive Handling =====
function handleResize() {
    // Handle responsive adjustments if needed
    const width = window.innerWidth;
    
    if (width < 768) {
        // Mobile adjustments
        document.body.classList.add('mobile-view');
    } else {
        document.body.classList.remove('mobile-view');
    }
}

window.addEventListener('resize', debounce(handleResize, 250));

// Initialize responsive handling
handleResize();
