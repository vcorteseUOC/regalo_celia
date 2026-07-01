/* ===== MISIÓN OPORTO - JAVASCRIPT LIMPIO ===== */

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
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);
    
    // Observe all sections
    const sections = document.querySelectorAll('.screen');
    sections.forEach(section => {
        observer.observe(section);
    });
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

// Initialize everything when DOM is ready
document.addEventListener('DOMContentLoaded', function() {
    console.log('Misión Oporto initialized');
    
    // Add smooth scroll behavior
    document.documentElement.style.scrollBehavior = 'smooth';
    
    // Initialize all components
    initializeEventListeners();
    initializeNavigation();
    initializeScrollEffects();
    
    // Block scroll initially
    blockScroll();
});
