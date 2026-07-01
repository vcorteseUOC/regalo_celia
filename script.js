/* ===== MISIÓN OPORTO - JAVASCRIPT LIMPIO ===== */

// Global variables
let isEnvelopeOpened = false;
let currentSection = 'mission';
let autoScrolledToDestination = false;

// DOM Elements
const envelopeContainer = document.getElementById('envelopeContainer');
const envelopeOpened = document.getElementById('envelopeOpened');
const missionTexts = document.getElementById('missionTexts');
const openEnvelopeBtn = document.getElementById('openEnvelopeBtn');
const envelopeAnimation = document.getElementById('envelope-animation');
const seeDestinationBtn = document.getElementById('seeDestinationBtn');
const backToStartBtn = document.getElementById('backToStartBtn');
const seeSurprisesBtn = document.getElementById('seeSurprisesBtn');
const scrollToPlan = document.getElementById('scrollToPlan');

// Scroll blocking functions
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
    
    // Trigger loading animations
    setTimeout(() => {
        triggerLoadingAnimations();
    }, 300);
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
    if (scrollToPlan) {
        scrollToPlan.addEventListener('click', () => navigateToSection('plan'));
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
        if (sectionId === 'envelope-animation') {
            showEnvelopeAnimation();
            return;
        }
        
        // Smooth scroll to section
        section.scrollIntoView({ behavior: 'smooth' });
        currentSection = sectionId;
        updateActiveNavDot();
    }
}

function scrollToSection(sectionId) {
    navigateToSection(sectionId);
}

function updateScrollIndicatorVisibility(sectionId) {
    if (scrollToPlan) {
        if (sectionId === 'destination') {
            scrollToPlan.classList.remove('hidden');
            
            // Add controlled scroll functionality with debounce
            let scrollTimeout;
            const handleDestinationScroll = () => {
                clearTimeout(scrollTimeout);
                scrollTimeout = setTimeout(() => {
                    scrollToPlan.classList.add('fade-out');
                    setTimeout(() => {
                        scrollToPlan.classList.add('hidden');
                        scrollToPlan.classList.remove('fade-out');
                    }, 500);
                    
                    // Scroll to plan section
                    setTimeout(() => {
                        navigateToSection('plan');
                    }, 100);
                    
                    // Remove event listener
                    window.removeEventListener('scroll', handleDestinationScroll);
                }, 300); // Wait 300ms after scroll stops
            };
            
            // Add scroll listener
            window.addEventListener('scroll', handleDestinationScroll);
        } else {
            scrollToPlan.classList.add('hidden');
        }
    }
}

function updateActiveNavDot() {
    const navDots = document.querySelectorAll('.nav-dot');
    navDots.forEach(dot => {
        dot.classList.remove('active');
        if (dot.getAttribute('href') === `#${current}`) {
            dot.classList.add('active');
        }
    });
}

// Envelope Animation - CORRECTA Y LIMPIA
function handleEnvelopeClick(e) {
    e.preventDefault();
    console.log('Envelope clicked!');
    
    if (isEnvelopeOpened) {
        console.log('Envelope already opened');
        return;
    }
    
    isEnvelopeOpened = true;
    console.log('Starting envelope opening sequence');
    
    // Step 1: Hide texts with animation (envelope stays in place)
    if (missionTexts) {
        missionTexts.classList.add('hidden');
        console.log('Texts hiding with animation');
    }
    
    // Step 2: Wait for texts to hide, then show/hide envelopes simultaneously (faster)
    setTimeout(() => {
        if (envelopeOpened) {
            envelopeOpened.classList.add('visible');
            console.log('Sobre abierto visible (simultaneous)');
        }
        
        // Step 3: Hide sobre_cerrado at the same time
        if (envelopeContainer) {
            envelopeContainer.classList.add('opening');
            console.log('Sobre cerrado fading out (simultaneous)');
        }
        
        // Step 4: Show scroll indicator instead of auto-scroll
        setTimeout(() => {
            showScrollIndicator();
        }, 500);
    }, 600); // Faster - wait for text animation to complete
}

function showScrollIndicator() {
    // Create scroll indicator element
    const scrollIndicator = document.createElement('div');
    scrollIndicator.className = 'scroll-indicator';
    scrollIndicator.innerHTML = `
        <div class="scroll-arrow">↓</div>
        <div class="scroll-text">Desliza para descubrir</div>
        <div class="scroll-dots">
            <span></span>
            <span></span>
            <span></span>
        </div>
    `;
    
    // Add to page
    document.body.appendChild(scrollIndicator);
    
    // Enable scroll
    unblockScroll();
    
    // Handle scroll - simplified approach
    let hasScrolled = false;
    const handleScroll = () => {
        if (!hasScrolled) {
            hasScrolled = true;
            
            // Remove indicator
            scrollIndicator.classList.add('fade-out');
            setTimeout(() => {
                if (scrollIndicator.parentNode) {
                    scrollIndicator.parentNode.removeChild(scrollIndicator);
                }
            }, 500);
            
            // Scroll to destination section
            setTimeout(() => {
                autoScrolledToDestination = true;
                scrollToSection('destination');
                // Show destination scroll indicator after scroll completes
                setTimeout(() => {
                    autoScrolledToDestination = false;
                    currentSection = 'destination';
                    updateScrollIndicatorVisibility('destination');
                }, 1200);
            }, 100);
            
            // Remove event listener
            window.removeEventListener('scroll', handleScroll);
        }
    };
    
    // Add scroll event listener
    window.addEventListener('scroll', handleScroll);
    
    // Auto-remove after 8 seconds
    setTimeout(() => {
        if (!hasScrolled && scrollIndicator.parentNode) {
            scrollIndicator.classList.add('fade-out');
            setTimeout(() => {
                if (scrollIndicator.parentNode) {
                    scrollIndicator.parentNode.removeChild(scrollIndicator);
                }
            }, 500);
            window.removeEventListener('scroll', handleScroll);
        }
    }, 8000);
}

function enableControlledScroll() {
    // Allow scroll but with controlled behavior
    document.body.classList.add('scroll-enabled');
}

function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({ 
            behavior: 'smooth',
            block: 'start'
        });
    }
}

// Loading animations for mission screen
function triggerLoadingAnimations() {
    const missionScreen = document.querySelector('.mission-screen');
    if (missionScreen) {
        missionScreen.classList.add('loaded');
    }
    
    // Initialize countdown timer
    initializeCountdown();
}

// Countdown Timer Function
function initializeCountdown() {
    // Set target date: September 5, 2026
    const targetDate = new Date('September 5, 2026 00:00:00').getTime();
    
    const countdownInterval = setInterval(function() {
        const now = new Date().getTime();
        const distance = targetDate - now;
        
        if (distance < 0) {
            clearInterval(countdownInterval);
            document.getElementById('days').innerText = '00';
            document.getElementById('hours').innerText = '00';
            document.getElementById('minutes').innerText = '00';
            return;
        }
        
        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        
        document.getElementById('days').innerText = String(days).padStart(2, '0');
        document.getElementById('hours').innerText = String(hours).padStart(2, '0');
        document.getElementById('minutes').innerText = String(minutes).padStart(2, '0');
    }, 1000);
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
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);
    
    // Observe all sections
    const sections = document.querySelectorAll('.screen');
    sections.forEach(section => {
        observer.observe(section);
    });
    
    // Show destination scroll indicator when destination section is visible
    const destinationSection = document.getElementById('destination');
    if (destinationSection) {
        let destinationIndicatorShown = false;
        const destinationObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !destinationIndicatorShown && !autoScrolledToDestination) {
                    destinationIndicatorShown = true;
                    currentSection = 'destination';
                    updateScrollIndicatorVisibility('destination');
                }
            });
        }, { threshold: 0.3 });
        
        destinationObserver.observe(destinationSection);
    }
}

// Surprise Cards
function initializeSurpriseCards() {
    const surpriseCards = document.querySelectorAll('.surprise-card');
    
    surpriseCards.forEach(card => {
        card.addEventListener('click', function() {
            this.classList.toggle('revealed');
        });
    });
}

// Utility Functions
function showRevealSection() {
    const revealSection = document.getElementById('reveal');
    if (revealSection) {
        revealSection.classList.remove('hidden');
        scrollToSection('reveal');
    }
}

