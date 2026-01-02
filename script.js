/* =========================================
   FUNTOWN STUDIO - Awwwards-Level Interactions
   GSAP Animations + Lenis Smooth Scroll
   ========================================= */

// Wait for DOM to be ready
document.addEventListener('DOMContentLoaded', () => {
    // Register GSAP plugins
    gsap.registerPlugin(ScrollTrigger);
    
    // Initialize all modules
    initLoader();
    initLenis();
    initCustomCursor();
    initMagneticElements();
    initNavigation();
    initHeroAnimations();
    initScrollAnimations();
    initMarquee();
    initServicesAccordion();
    initTestimonialsSlider();
    initBackToTop();
});

/* =========================================
   Page Loader
   ========================================= */

function initLoader() {
    const loader = document.getElementById('loader');
    const loaderWords = document.querySelectorAll('.loader-word');
    const loaderBar = document.querySelector('.loader-bar');
    
    // Loader animation timeline
    const loaderTl = gsap.timeline({
        onComplete: () => {
            // Hide loader
            gsap.to(loader, {
                yPercent: -100,
                duration: 1,
                ease: 'power4.inOut',
                onComplete: () => {
                    loader.style.display = 'none';
                    // Trigger hero animations after loader
                    animateHero();
                }
            });
        }
    });
    
    // Animate loader words
    loaderTl.to(loaderWords, {
        y: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power3.out'
    });
    
    // Animate progress bar
    loaderTl.to(loaderBar, {
        width: '100%',
        duration: 1.5,
        ease: 'power2.inOut'
    }, '-=0.4');
    
    // Hold for a moment
    loaderTl.to({}, { duration: 0.3 });
}

/* =========================================
   Lenis Smooth Scroll
   ========================================= */

let lenis;

function initLenis() {
    lenis = new Lenis({
        duration: 1.2,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        direction: 'vertical',
        gestureDirection: 'vertical',
        smooth: true,
        mouseMultiplier: 1,
        smoothTouch: false,
        touchMultiplier: 2,
        infinite: false,
    });
    
    // Connect Lenis to ScrollTrigger
    lenis.on('scroll', ScrollTrigger.update);
    
    // Use GSAP ticker for smooth animation
    gsap.ticker.add((time) => {
        lenis.raf(time * 1000);
    });
    
    gsap.ticker.lagSmoothing(0);
    
    // Handle anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                lenis.scrollTo(target, {
                    offset: -80,
                    duration: 1.5
                });
            }
        });
    });
}

/* =========================================
   Custom Cursor
   ========================================= */

function initCustomCursor() {
    const cursor = document.getElementById('cursor');
    const cursorDot = cursor.querySelector('.cursor-dot');
    const cursorOutline = cursor.querySelector('.cursor-outline');
    
    let mouseX = 0;
    let mouseY = 0;
    let dotX = 0;
    let dotY = 0;
    let outlineX = 0;
    let outlineY = 0;
    
    // Track mouse position
    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });
    
    // Animate cursor with GSAP
    gsap.ticker.add(() => {
        // Smooth follow for dot (faster)
        dotX += (mouseX - dotX) * 0.2;
        dotY += (mouseY - dotY) * 0.2;
        
        // Smoother follow for outline (slower, creates trail effect)
        outlineX += (mouseX - outlineX) * 0.1;
        outlineY += (mouseY - outlineY) * 0.1;
        
        gsap.set(cursorDot, { x: dotX, y: dotY });
        gsap.set(cursorOutline, { x: outlineX, y: outlineY });
    });
    
    // Hover states for interactive elements
    const hoverElements = document.querySelectorAll('a, button, .magnetic-element');
    
    hoverElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursor.classList.add('hover');
        });
        
        el.addEventListener('mouseleave', () => {
            cursor.classList.remove('hover');
        });
    });
    
    // Hide cursor when leaving window
    document.addEventListener('mouseleave', () => {
        gsap.to(cursor, { opacity: 0, duration: 0.2 });
    });
    
    document.addEventListener('mouseenter', () => {
        gsap.to(cursor, { opacity: 1, duration: 0.2 });
    });
}

/* =========================================
   Magnetic Elements
   ========================================= */

function initMagneticElements() {
    const magneticElements = document.querySelectorAll('.magnetic-element');
    
    magneticElements.forEach(elem => {
        let boundingRect = elem.getBoundingClientRect();
        
        // Update bounding rect on resize
        window.addEventListener('resize', () => {
            boundingRect = elem.getBoundingClientRect();
        });
        
        elem.addEventListener('mousemove', (e) => {
            boundingRect = elem.getBoundingClientRect();
            
            const centerX = boundingRect.left + boundingRect.width / 2;
            const centerY = boundingRect.top + boundingRect.height / 2;
            
            const deltaX = e.clientX - centerX;
            const deltaY = e.clientY - centerY;
            
            // Magnetic pull strength
            const strength = 0.3;
            
            gsap.to(elem, {
                x: deltaX * strength,
                y: deltaY * strength,
                duration: 0.4,
                ease: 'power2.out'
            });
        });
        
        elem.addEventListener('mouseleave', () => {
            gsap.to(elem, {
                x: 0,
                y: 0,
                duration: 0.7,
                ease: 'elastic.out(1, 0.5)'
            });
        });
    });
}

/* =========================================
   Navigation
   ========================================= */

function initNavigation() {
    const nav = document.getElementById('nav');
    const navToggle = document.getElementById('nav-toggle');
    const mobileMenu = document.getElementById('mobile-menu');
    const mobileLinks = document.querySelectorAll('.mobile-link');
    
    // Scroll effect for nav background
    ScrollTrigger.create({
        start: 'top -100',
        onUpdate: (self) => {
            if (self.scroll() > 100) {
                nav.classList.add('scrolled');
            } else {
                nav.classList.remove('scrolled');
            }
        }
    });
    
    // Mobile menu toggle
    navToggle.addEventListener('click', () => {
        navToggle.classList.toggle('active');
        mobileMenu.classList.toggle('active');
        
        // Toggle body scroll
        if (mobileMenu.classList.contains('active')) {
            lenis.stop();
        } else {
            lenis.start();
        }
    });
    
    // Close mobile menu on link click
    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            navToggle.classList.remove('active');
            mobileMenu.classList.remove('active');
            lenis.start();
        });
    });
}

/* =========================================
   Hero Animations
   ========================================= */

function initHeroAnimations() {
    // Hero animations will be triggered after loader completes
    // Initial states are set here
    gsap.set('.hero-eyebrow', { opacity: 0, y: 20 });
    gsap.set('.title-line .word', { y: '100%', opacity: 0 });
    gsap.set('.hero-description', { opacity: 0, y: 20 });
    gsap.set('.hero-cta', { opacity: 0, y: 20 });
    gsap.set('.hero-scroll', { opacity: 0 });
}

function animateHero() {
    const heroTl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    
    // Animate eyebrow
    heroTl.to('.hero-eyebrow', {
        opacity: 1,
        y: 0,
        duration: 0.8
    });
    
    // Animate title words with stagger
    heroTl.to('.title-line .word', {
        y: 0,
        opacity: 1,
        duration: 1,
        stagger: 0.05,
        ease: 'power4.out'
    }, '-=0.4');
    
    // Animate description
    heroTl.to('.hero-description', {
        opacity: 1,
        y: 0,
        duration: 0.8
    }, '-=0.6');
    
    // Animate CTA
    heroTl.to('.hero-cta', {
        opacity: 1,
        y: 0,
        duration: 0.8
    }, '-=0.6');
    
    // Animate scroll indicator
    heroTl.to('.hero-scroll', {
        opacity: 1,
        duration: 0.8
    }, '-=0.4');
}

/* =========================================
   Scroll Animations
   ========================================= */

function initScrollAnimations() {
    // Reveal up animations
    const revealElements = document.querySelectorAll('.reveal-up');
    
    revealElements.forEach(elem => {
        gsap.fromTo(elem, 
            {
                opacity: 0,
                y: 40
            },
            {
                opacity: 1,
                y: 0,
                duration: 1,
                ease: 'power3.out',
                scrollTrigger: {
                    trigger: elem,
                    start: 'top 85%',
                    toggleActions: 'play none none none'
                }
            }
        );
    });
    
    // Section titles with word animation
    const sectionTitles = document.querySelectorAll('.section-title');
    
    sectionTitles.forEach(title => {
        const words = title.querySelectorAll('.word');
        
        if (words.length > 0) {
            gsap.fromTo(words,
                {
                    opacity: 0,
                    y: 30,
                    rotateX: -40
                },
                {
                    opacity: 1,
                    y: 0,
                    rotateX: 0,
                    duration: 1,
                    stagger: 0.1,
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: title,
                        start: 'top 80%',
                        toggleActions: 'play none none none'
                    }
                }
            );
        }
    });
    
    // Work cards parallax and reveal
    const workCards = document.querySelectorAll('.work-card');
    
    workCards.forEach((card, index) => {
        // Reveal animation
        gsap.fromTo(card,
            {
                opacity: 0,
                y: 60
            },
            {
                opacity: 1,
                y: 0,
                duration: 1,
                delay: index * 0.1,
                ease: 'power3.out',
                scrollTrigger: {
                    trigger: card,
                    start: 'top 85%',
                    toggleActions: 'play none none none'
                }
            }
        );
        
        // Parallax on scroll
        const image = card.querySelector('.work-image');
        
        gsap.to(image, {
            y: -30,
            ease: 'none',
            scrollTrigger: {
                trigger: card,
                start: 'top bottom',
                end: 'bottom top',
                scrub: true
            }
        });
    });
    
    // Blog cards stagger animation
    const blogCards = document.querySelectorAll('.blog-card');
    
    gsap.fromTo(blogCards,
        {
            opacity: 0,
            y: 50
        },
        {
            opacity: 1,
            y: 0,
            duration: 0.8,
            stagger: 0.15,
            ease: 'power3.out',
            scrollTrigger: {
                trigger: '.blog-grid',
                start: 'top 80%',
                toggleActions: 'play none none none'
            }
        }
    );
    
    // Value cards animation
    const valueCards = document.querySelectorAll('.value-card');
    
    gsap.fromTo(valueCards,
        {
            opacity: 0,
            x: 50
        },
        {
            opacity: 1,
            x: 0,
            duration: 0.8,
            stagger: 0.12,
            ease: 'power3.out',
            scrollTrigger: {
                trigger: '.about-values',
                start: 'top 80%',
                toggleActions: 'play none none none'
            }
        }
    );
    
    // Contact section animation
    const contactTitle = document.querySelector('.contact-title');
    if (contactTitle) {
        const contactWords = contactTitle.querySelectorAll('.word');
        
        gsap.fromTo(contactWords,
            {
                opacity: 0,
                y: 50,
                rotateY: 30
            },
            {
                opacity: 1,
                y: 0,
                rotateY: 0,
                duration: 1,
                stagger: 0.08,
                ease: 'power3.out',
                scrollTrigger: {
                    trigger: contactTitle,
                    start: 'top 80%',
                    toggleActions: 'play none none none'
                }
            }
        );
    }
    
    // Contact CTA animation
    gsap.fromTo('.contact-cta',
        {
            opacity: 0,
            scale: 0.8
        },
        {
            opacity: 1,
            scale: 1,
            duration: 1,
            ease: 'elastic.out(1, 0.8)',
            scrollTrigger: {
                trigger: '.contact-cta',
                start: 'top 85%',
                toggleActions: 'play none none none'
            }
        }
    );
}

/* =========================================
   Marquee Animation
   ========================================= */

function initMarquee() {
    const marqueeContent = document.querySelector('.marquee-content');
    
    if (!marqueeContent) return;
    
    // Clone content for seamless loop
    const clone = marqueeContent.cloneNode(true);
    marqueeContent.parentElement.appendChild(clone);
    
    // Speed up on scroll
    ScrollTrigger.create({
        trigger: '.marquee-section',
        start: 'top bottom',
        end: 'bottom top',
        onUpdate: (self) => {
            const velocity = Math.abs(self.getVelocity() / 1000);
            const speed = Math.min(velocity * 0.1, 2);
            
            gsap.to('.marquee-content', {
                animationDuration: `${20 - speed * 5}s`,
                ease: 'none'
            });
        }
    });
}

/* =========================================
   Services Accordion
   ========================================= */

function initServicesAccordion() {
    const serviceItems = document.querySelectorAll('.service-item');
    
    // Open first item by default
    if (serviceItems.length > 0) {
        serviceItems[0].classList.add('active');
    }
    
    serviceItems.forEach(item => {
        const header = item.querySelector('.service-header');
        
        header.addEventListener('click', () => {
            const isActive = item.classList.contains('active');
            
            // Close all items
            serviceItems.forEach(si => {
                si.classList.remove('active');
            });
            
            // Toggle clicked item
            if (!isActive) {
                item.classList.add('active');
                
                // Animate content
                const content = item.querySelector('.service-content');
                const listItems = content.querySelectorAll('li');
                
                gsap.fromTo(listItems,
                    { opacity: 0, x: -20 },
                    {
                        opacity: 1,
                        x: 0,
                        duration: 0.5,
                        stagger: 0.05,
                        ease: 'power2.out',
                        delay: 0.2
                    }
                );
            }
        });
    });
    
    // Scroll-triggered reveal for service items
    serviceItems.forEach((item, index) => {
        gsap.fromTo(item,
            { opacity: 0, y: 30 },
            {
                opacity: 1,
                y: 0,
                duration: 0.8,
                delay: index * 0.1,
                ease: 'power3.out',
                scrollTrigger: {
                    trigger: item,
                    start: 'top 85%',
                    toggleActions: 'play none none none'
                }
            }
        );
    });
}

/* =========================================
   Testimonials Slider
   ========================================= */

function initTestimonialsSlider() {
    const slides = document.querySelectorAll('.testimonial-slide');
    const dots = document.querySelectorAll('.testimonial-dot');
    let currentSlide = 0;
    let autoPlayInterval;
    
    function goToSlide(index) {
        // Update slides
        slides.forEach((slide, i) => {
            slide.classList.remove('active');
            if (i === index) {
                slide.classList.add('active');
                
                // Animate quote
                const quote = slide.querySelector('.testimonial-quote');
                gsap.fromTo(quote,
                    { opacity: 0, y: 20 },
                    { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' }
                );
            }
        });
        
        // Update dots
        dots.forEach((dot, i) => {
            dot.classList.toggle('active', i === index);
        });
        
        currentSlide = index;
    }
    
    function nextSlide() {
        const next = (currentSlide + 1) % slides.length;
        goToSlide(next);
    }
    
    // Dot click handlers
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            goToSlide(index);
            resetAutoPlay();
        });
    });
    
    // Auto-play
    function startAutoPlay() {
        autoPlayInterval = setInterval(nextSlide, 5000);
    }
    
    function resetAutoPlay() {
        clearInterval(autoPlayInterval);
        startAutoPlay();
    }
    
    startAutoPlay();
    
    // Pause on hover
    const slider = document.querySelector('.testimonials-wrapper');
    
    slider.addEventListener('mouseenter', () => {
        clearInterval(autoPlayInterval);
    });
    
    slider.addEventListener('mouseleave', () => {
        startAutoPlay();
    });
}

/* =========================================
   Back to Top
   ========================================= */

function initBackToTop() {
    const backToTop = document.getElementById('back-to-top');
    
    if (!backToTop) return;
    
    backToTop.addEventListener('click', () => {
        lenis.scrollTo(0, {
            duration: 2,
            easing: (t) => 1 - Math.pow(1 - t, 4)
        });
    });
}

/* =========================================
   Text Splitting Utility (for advanced animations)
   ========================================= */

function splitTextIntoChars(element) {
    const text = element.textContent;
    element.innerHTML = '';
    
    [...text].forEach(char => {
        const span = document.createElement('span');
        span.classList.add('char');
        span.textContent = char === ' ' ? '\u00A0' : char;
        span.style.display = 'inline-block';
        element.appendChild(span);
    });
    
    return element.querySelectorAll('.char');
}

function splitTextIntoWords(element) {
    const text = element.textContent;
    const words = text.split(' ');
    element.innerHTML = '';
    
    words.forEach((word, index) => {
        const span = document.createElement('span');
        span.classList.add('word');
        span.textContent = word;
        span.style.display = 'inline-block';
        span.style.marginRight = '0.25em';
        element.appendChild(span);
    });
    
    return element.querySelectorAll('.word');
}

/* =========================================
   Parallax Images
   ========================================= */

function initParallaxImages() {
    const images = document.querySelectorAll('[data-parallax]');
    
    images.forEach(img => {
        const speed = parseFloat(img.dataset.parallax) || 0.2;
        
        gsap.to(img, {
            yPercent: speed * 100,
            ease: 'none',
            scrollTrigger: {
                trigger: img.parentElement,
                start: 'top bottom',
                end: 'bottom top',
                scrub: true
            }
        });
    });
}

/* =========================================
   Hover Effects for Work Cards
   ========================================= */

// Enhanced hover effects are handled in CSS and magnetic elements
// This is a placeholder for any additional JS-based hover effects

/* =========================================
   Resize Handler
   ========================================= */

let resizeTimeout;

window.addEventListener('resize', () => {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(() => {
        ScrollTrigger.refresh();
    }, 250);
});

/* =========================================
   Page Visibility Handler
   ========================================= */

document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
        // Pause animations when page is not visible
        gsap.globalTimeline.pause();
    } else {
        // Resume animations
        gsap.globalTimeline.resume();
    }
});
