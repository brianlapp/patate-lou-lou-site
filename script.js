// Patate Lou-Lou - Interactive Features
// Following Restaurant Website Master Guide patterns

document.addEventListener('DOMContentLoaded', function() {
    // Mobile Navigation Toggle
    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.getElementById('nav-menu');
    
    if (navToggle && navMenu) {
        navToggle.addEventListener('click', function() {
            const isExpanded = navMenu.classList.contains('active');
            navMenu.classList.toggle('active');
            navToggle.classList.toggle('active');
            
            // Update ARIA attributes
            navToggle.setAttribute('aria-expanded', !isExpanded);
            navMenu.setAttribute('aria-hidden', isExpanded);
        });

        // Close mobile menu when clicking on a link or mobile order button
        const navLinks = document.querySelectorAll('.nav-link, .mobile-order-btn');
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                navMenu.classList.remove('active');
                navToggle.classList.remove('active');
                navToggle.setAttribute('aria-expanded', 'false');
                navMenu.setAttribute('aria-hidden', 'true');
            });
        });

        // Close mobile menu when clicking outside
        document.addEventListener('click', function(event) {
            if (!navToggle.contains(event.target) && !navMenu.contains(event.target)) {
                navMenu.classList.remove('active');
                navToggle.classList.remove('active');
                navToggle.setAttribute('aria-expanded', 'false');
                navMenu.setAttribute('aria-hidden', 'true');
            }
        });
    }

    // Dishes Arrow Navigation (Conveyor Scrolling)
    const conveyor = document.querySelector('.dishes-conveyor');
    const prevBtn = document.querySelector('.dishes-arrow-left');
    const nextBtn = document.querySelector('.dishes-arrow-right');
    
    if (conveyor && prevBtn && nextBtn) {
        const scrollAmount = 320; // close to card width + gap
        
        prevBtn.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            conveyor.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
        });
        
        nextBtn.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            conveyor.scrollBy({ left: scrollAmount, behavior: 'smooth' });
        });
    }

    // CSS Arrow buttons (visible navigation)
    const cssArrows = document.querySelectorAll('.arrow-btn');
    cssArrows.forEach(arrow => {
        arrow.addEventListener('click', (e) => {
            e.preventDefault();
            const isNext = arrow.classList.contains('next');
            const scrollAmount = 320;
            
            if (conveyor) {
                conveyor.scrollBy({ 
                    left: isNext ? scrollAmount : -scrollAmount, 
                    behavior: 'smooth' 
                });
            }
        });
    });

    // Smooth scrolling for navigation links
    const smoothScrollLinks = document.querySelectorAll('a[href^="#"]');
    smoothScrollLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                const navHeight = document.querySelector('.navbar').offsetHeight;
                const targetPosition = targetElement.offsetTop - navHeight - 20;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Navbar background on scroll
    const navbar = document.querySelector('.navbar');
    if (navbar) {
        window.addEventListener('scroll', function() {
            if (window.scrollY > 50) {
                navbar.style.backgroundColor = 'rgba(0, 0, 0, 0.95)';
                navbar.style.backdropFilter = 'blur(10px)';
            } else {
                navbar.style.backgroundColor = '#000000';
                navbar.style.backdropFilter = 'none';
            }
        });
    }

    // Lazy loading for images
    const images = document.querySelectorAll('img[loading="lazy"]');
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.classList.add('loaded');
                observer.unobserve(img);
            }
        });
    });

    images.forEach(img => {
        imageObserver.observe(img);
    });

    // Enhanced touch/swipe support for mobile carousel
    let isDown = false;
    let startX;
    let scrollLeft;

    if (conveyor) {
        conveyor.addEventListener('mousedown', (e) => {
            isDown = true;
            startX = e.pageX - conveyor.offsetLeft;
            scrollLeft = conveyor.scrollLeft;
            conveyor.style.cursor = 'grabbing';
        });

        conveyor.addEventListener('mouseleave', () => {
            isDown = false;
            conveyor.style.cursor = 'grab';
        });

        conveyor.addEventListener('mouseup', () => {
            isDown = false;
            conveyor.style.cursor = 'grab';
        });

        conveyor.addEventListener('mousemove', (e) => {
            if (!isDown) return;
            e.preventDefault();
            const x = e.pageX - conveyor.offsetLeft;
            const walk = (x - startX) * 2;
            conveyor.scrollLeft = scrollLeft - walk;
        });

        // Touch events for mobile
        let touchStartX = 0;
        let touchEndX = 0;

        conveyor.addEventListener('touchstart', (e) => {
            touchStartX = e.changedTouches[0].screenX;
        });

        conveyor.addEventListener('touchend', (e) => {
            touchEndX = e.changedTouches[0].screenX;
            handleSwipe();
        });

        function handleSwipe() {
            const swipeThreshold = 50;
            const diff = touchStartX - touchEndX;
            
            if (Math.abs(diff) > swipeThreshold) {
                if (diff > 0) {
                    // Swiped left, scroll right
                    conveyor.scrollBy({ left: 320, behavior: 'smooth' });
                } else {
                    // Swiped right, scroll left
                    conveyor.scrollBy({ left: -320, behavior: 'smooth' });
                }
            }
        }
    }

    // Animation on scroll for sections
    const sections = document.querySelectorAll('section');
    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    sections.forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(20px)';
        section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        sectionObserver.observe(section);
    });

    // Phone number formatting for Quebec
    const phoneLinks = document.querySelectorAll('a[href^="tel:"]');
    phoneLinks.forEach(link => {
        const phoneNumber = link.getAttribute('href').replace('tel:', '');
        if (phoneNumber.startsWith('819')) {
            // Format Quebec phone numbers: (819) 682-4603
            const formatted = phoneNumber.replace(/(\d{3})(\d{3})(\d{4})/, '($1) $2-$3');
            link.textContent = formatted;
        }
    });

    // Enhanced button hover effects
    const buttons = document.querySelectorAll('.btn, .dish-order-btn, .deal-order-btn');
    buttons.forEach(button => {
        button.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-2px)';
        });
        
        button.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });

    // Gallery lightbox effect (simple version)
    const galleryItems = document.querySelectorAll('.gallery-item img');
    galleryItems.forEach(img => {
        img.addEventListener('click', function() {
            // Simple zoom effect
            this.style.transform = this.style.transform === 'scale(2)' ? 'scale(1)' : 'scale(2)';
            this.style.zIndex = this.style.zIndex === '1000' ? '1' : '1000';
            this.style.position = this.style.position === 'fixed' ? 'relative' : 'fixed';
            this.style.top = this.style.top === '50%' ? 'auto' : '50%';
            this.style.left = this.style.left === '50%' ? 'auto' : '50%';
            this.style.transform = this.style.transform === 'scale(2) translate(-25%, -25%)' ? 'scale(1)' : 'scale(2) translate(-25%, -25%)';
        });
    });

    // Current time display for Quebec timezone
    function updateCurrentTime() {
        const now = new Date();
        const options = {
            timeZone: 'America/Toronto',
            hour: '2-digit',
            minute: '2-digit',
            hour12: false
        };
        const quebecTime = now.toLocaleTimeString('fr-CA', options);
        
        // You can add this to show current time in contact section if desired
        const timeDisplay = document.querySelector('.current-time');
        if (timeDisplay) {
            timeDisplay.textContent = `Heure actuelle: ${quebecTime}`;
        }
    }

    // Update time every minute
    updateCurrentTime();
    setInterval(updateCurrentTime, 60000);

    // Console log for debugging
    console.log('Patate Lou-Lou website loaded successfully! 🍟');
    console.log('Quebec casse-croûte experience initialized');
});
