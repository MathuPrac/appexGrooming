/* ========================================
   APEX GROOMING - Premium Men's Barbershop
   JavaScript File
   ======================================== */

document.addEventListener('DOMContentLoaded', function() {
    
    // ========== DOM ELEMENTS ==========
    const header = document.getElementById('header');
    const navMenu = document.getElementById('nav-menu');
    const navToggle = document.getElementById('nav-toggle');
    const navClose = document.getElementById('nav-close');
    const navLinks = document.querySelectorAll('.nav__link');
    const lightbox = document.getElementById('lightbox');
    const lightboxImage = document.getElementById('lightbox-image');
    const lightboxClose = document.getElementById('lightbox-close');
    const galleryItems = document.querySelectorAll('.gallery-item');
    const contactForm = document.getElementById('contact-form');
    const toast = document.getElementById('toast');
    const toastMessage = document.getElementById('toast-message');
    const yearSpan = document.getElementById('year');

    // ========== SET CURRENT YEAR ==========
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }

    // ========== STICKY HEADER ==========
    function handleScroll() {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
        
        // Update active nav link based on scroll position
        updateActiveNavLink();
    }
    
    window.addEventListener('scroll', handleScroll);

    // ========== MOBILE MENU TOGGLE ==========
    function openMenu() {
        navMenu.classList.add('show');
        document.body.style.overflow = 'hidden';
    }
    
    function closeMenu() {
        navMenu.classList.remove('show');
        document.body.style.overflow = '';
    }
    
    if (navToggle) {
        navToggle.addEventListener('click', openMenu);
    }
    
    if (navClose) {
        navClose.addEventListener('click', closeMenu);
    }
    
    // Close menu when clicking on a nav link
    navLinks.forEach(link => {
        link.addEventListener('click', closeMenu);
    });
    
    // Close menu when clicking outside
    document.addEventListener('click', function(e) {
        if (navMenu.classList.contains('show') && 
            !navMenu.contains(e.target) && 
            !navToggle.contains(e.target)) {
            closeMenu();
        }
    });

    // ========== SMOOTH SCROLLING ==========
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const headerHeight = header.offsetHeight;
                const targetPosition = targetSection.offsetTop - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Smooth scroll for all anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            
            if (targetId === '#') return;
            
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const headerHeight = header.offsetHeight;
                const targetPosition = targetSection.offsetTop - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // ========== ACTIVE NAV LINK ==========
    function updateActiveNavLink() {
        const sections = document.querySelectorAll('section[id]');
        const scrollPosition = window.scrollY + 100;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop - header.offsetHeight;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');
            const correspondingLink = document.querySelector(`.nav__link[href="#${sectionId}"]`);
            
            if (correspondingLink) {
                if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                    navLinks.forEach(link => link.classList.remove('active'));
                    correspondingLink.classList.add('active');
                }
            }
        });
    }

    // ========== GALLERY LIGHTBOX ==========
    function openLightbox(imageSrc) {
        lightboxImage.src = imageSrc;
        lightbox.classList.add('show');
        document.body.style.overflow = 'hidden';
    }
    
    function closeLightbox() {
        lightbox.classList.remove('show');
        document.body.style.overflow = '';
        // Clear image source after animation
        setTimeout(() => {
            lightboxImage.src = '';
        }, 300);
    }
    
    galleryItems.forEach(item => {
        item.addEventListener('click', function() {
            const imageSrc = this.getAttribute('data-src');
            if (imageSrc) {
                openLightbox(imageSrc);
            }
        });
    });
    
    if (lightboxClose) {
        lightboxClose.addEventListener('click', closeLightbox);
    }
    
    // Close lightbox when clicking outside the image
    if (lightbox) {
        lightbox.addEventListener('click', function(e) {
            if (e.target === lightbox) {
                closeLightbox();
            }
        });
    }
    
    // Close lightbox with Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && lightbox.classList.contains('show')) {
            closeLightbox();
        }
    });

    // ========== CONTACT FORM VALIDATION ==========
    function showToast(message, isSuccess = true) {
        toastMessage.textContent = message;
        const icon = toast.querySelector('.toast__icon');
        
        if (isSuccess) {
            icon.className = 'fas fa-check-circle toast__icon';
            icon.style.color = '#4ade80';
        } else {
            icon.className = 'fas fa-exclamation-circle toast__icon';
            icon.style.color = '#ef4444';
        }
        
        toast.classList.add('show');
        
        setTimeout(() => {
            toast.classList.remove('show');
        }, 4000);
    }
    
    function validateEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }
    
    function validatePhone(phone) {
        const phoneRegex = /^[\+]?[(]?[0-9]{3}[)]?[-\s\.]?[0-9]{3}[-\s\.]?[0-9]{4,6}$/;
        return phoneRegex.test(phone.replace(/\s/g, ''));
    }
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const name = document.getElementById('name').value.trim();
            const phone = document.getElementById('phone').value.trim();
            const email = document.getElementById('email').value.trim();
            const message = document.getElementById('message').value.trim();
            
            // Validation
            if (!name) {
                showToast('Please enter your name.', false);
                return;
            }
            
            if (name.length < 2 || name.length > 100) {
                showToast('Name must be between 2 and 100 characters.', false);
                return;
            }
            
            if (!phone) {
                showToast('Please enter your phone number.', false);
                return;
            }
            
            if (!validatePhone(phone)) {
                showToast('Please enter a valid phone number.', false);
                return;
            }
            
            if (email && !validateEmail(email)) {
                showToast('Please enter a valid email address.', false);
                return;
            }
            
            if (!message) {
                showToast('Please enter your message.', false);
                return;
            }
            
            if (message.length < 10 || message.length > 1000) {
                showToast('Message must be between 10 and 1000 characters.', false);
                return;
            }
            
            // Simulate form submission (replace with actual form submission)
            const submitBtn = contactForm.querySelector('button[type="submit"]');
            const originalText = submitBtn.innerHTML;
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
            submitBtn.disabled = true;
            
            // Simulate API call
            setTimeout(() => {
                showToast('Message sent successfully! We\'ll get back to you within 24 hours.', true);
                contactForm.reset();
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;
            }, 1500);
        });
    }

    // ========== SCROLL REVEAL ANIMATIONS ==========
    function revealOnScroll() {
        const reveals = document.querySelectorAll('.reveal');
        const windowHeight = window.innerHeight;
        
        reveals.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;
            const revealPoint = 150;
            
            if (elementTop < windowHeight - revealPoint) {
                element.classList.add('active');
            }
        });
    }
    
    window.addEventListener('scroll', revealOnScroll);
    
    // Add reveal class to animatable elements
    function initRevealElements() {
        const animatableElements = document.querySelectorAll(
            '.stat-card, .staff-card, .service-category, .testimonial-card, .gallery-item, .contact-card'
        );
        
        animatableElements.forEach((element, index) => {
            element.classList.add('reveal');
            element.style.transitionDelay = `${index * 0.1}s`;
        });
        
        // Trigger initial check
        revealOnScroll();
    }
    
    initRevealElements();

    // ========== INTERSECTION OBSERVER FOR ANIMATIONS ==========
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, observerOptions);
    
    document.querySelectorAll('.reveal').forEach(element => {
        observer.observe(element);
    });

    // ========== PREVENT SCROLL WHEN MODAL IS OPEN ==========
    function preventScroll(e) {
        if (lightbox.classList.contains('show') || navMenu.classList.contains('show')) {
            e.preventDefault();
        }
    }
    
    // ========== KEYBOARD NAVIGATION ==========
    document.addEventListener('keydown', function(e) {
        // Close mobile menu with Escape
        if (e.key === 'Escape' && navMenu.classList.contains('show')) {
            closeMenu();
        }
    });

    // ========== LAZY LOADING IMAGES ==========
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    if (img.dataset.src) {
                        img.src = img.dataset.src;
                        img.removeAttribute('data-src');
                    }
                    observer.unobserve(img);
                }
            });
        });
        
        document.querySelectorAll('img[data-src]').forEach(img => {
            imageObserver.observe(img);
        });
    }

    // ========== PERFORMANCE: THROTTLE SCROLL EVENT ==========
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
    
    // Apply throttle to scroll handlers
    window.removeEventListener('scroll', handleScroll);
    window.addEventListener('scroll', throttle(handleScroll, 100));

    console.log('Apex Grooming website loaded successfully!');
});
