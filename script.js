/**
 * JJ Revit Studio - Portfolio Website JavaScript
 * Author: Janidu Jayamanna
 * Description: Interactive functionality for portfolio website
 */

document.addEventListener('DOMContentLoaded', function() {
    
    // ==========================================
    // 1. MOBILE HAMBURGER MENU
    // ==========================================
    
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');
    
    // Toggle mobile menu when hamburger is clicked
    hamburger.addEventListener('click', function() {
        // Toggle active class on hamburger for animation (X icon)
        hamburger.classList.toggle('active');
        // Toggle active class on nav menu to show/hide
        navMenu.classList.toggle('active');
        // Prevent body scroll when menu is open
        document.body.classList.toggle('menu-open');
    });
    
    // Close mobile menu when clicking on a navigation link
    navLinks.forEach(function(link) {
        link.addEventListener('click', function() {
            // Remove active classes to close menu
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
            document.body.classList.remove('menu-open');
        });
    });
    
    // Close mobile menu when clicking outside
    document.addEventListener('click', function(event) {
        const isClickInsideMenu = navMenu.contains(event.target);
        const isClickOnHamburger = hamburger.contains(event.target);
        
        // If menu is open and click is outside menu and not on hamburger
        if (navMenu.classList.contains('active') && !isClickInsideMenu && !isClickOnHamburger) {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
            document.body.classList.remove('menu-open');
        }
    });
    
    
    // ==========================================
    // 2. SMOOTH SCROLLING
    // ==========================================
    
    // Select all links that start with # (anchor links)
    const anchorLinks = document.querySelectorAll('a[href^="#"]');
    
    anchorLinks.forEach(function(anchor) {
        anchor.addEventListener('click', function(event) {
            // Prevent default jump behavior
            event.preventDefault();
            
            // Get the target section ID from href attribute
            const targetId = this.getAttribute('href');
            
            // Skip if href is just "#" (empty anchor)
            if (targetId === '#') return;
            
            // Select the target section
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                // Get header height for offset (so section doesn't hide under sticky header)
                const headerHeight = document.querySelector('.header').offsetHeight;
                
                // Calculate position to scroll to
                const targetPosition = targetSection.getBoundingClientRect().top + window.pageYOffset - headerHeight - 20;
                
                // Perform smooth scroll
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    
    // ==========================================
    // 3. SCROLL REVEAL ANIMATION
    // ==========================================
    
    // Select elements to animate on scroll
    const revealElements = document.querySelectorAll(
        '.service-card, ' +
        '.portfolio-item, ' +
        '.timeline-item, ' +
        '.skill-item, ' +
        '.about-text, ' +
        '.about-image, ' +
        '.contact-card, ' +
        '.contact-form'
    );
    
    // Add initial hidden class to all elements
    revealElements.forEach(function(element) {
        element.classList.add('reveal-hidden');
    });
    
    // Intersection Observer configuration
    const revealOptions = {
        root: null, // viewport
        threshold: 0.15, // trigger when 15% of element is visible
        rootMargin: '0px 0px -50px 0px' // trigger slightly before element is fully in view
    };
    
    // Create Intersection Observer
    const revealObserver = new IntersectionObserver(function(entries, observer) {
        entries.forEach(function(entry) {
            // If element is intersecting (visible in viewport)
            if (entry.isIntersecting) {
                // Add reveal class to trigger CSS animation
                entry.target.classList.add('reveal-visible');
                // Stop observing this element (animate only once)
                observer.unobserve(entry.target);
            }
        });
    }, revealOptions);
    
    // Start observing all reveal elements
    revealElements.forEach(function(element) {
        revealObserver.observe(element);
    });
    
    
    // ==========================================
    // 4. STICKY HEADER BACKGROUND
    // ==========================================
    
    const header = document.querySelector('.header');
    
    function updateHeader() {
        // Add sticky class when scrolled past 100px
        if (window.scrollY > 100) {
            header.classList.add('sticky');
        } else {
            header.classList.remove('sticky');
        }
    }
    
    // Listen for scroll events
    window.addEventListener('scroll', updateHeader);
    
    // Run once on load to set initial state
    updateHeader();
    
    
    // ==========================================
    // 5. TYPING EFFECT (Dynamic Text)
    // ==========================================
    
    const dynamicText = document.getElementById('dynamicText');
    
    // Array of titles to type
    const titles = [
        'Quantity Surveying Undergraduate',
        'BIM Modeler',
        'Data Analyst'
    ];
    
    let titleIndex = 0;      // Current title index
    let charIndex = 0;       // Current character index
    let isDeleting = false;  // Whether we're deleting or typing
    
    function typeEffect() {
        const currentTitle = titles[titleIndex];
        
        if (isDeleting) {
            // Remove characters
            dynamicText.textContent = currentTitle.substring(0, charIndex - 1);
            charIndex--;
        } else {
            // Add characters
            dynamicText.textContent = currentTitle.substring(0, charIndex + 1);
            charIndex++;
        }
        
        // Set typing speed
        let typeSpeed;
        
        if (isDeleting) {
            typeSpeed = 50; // Faster when deleting
        } else {
            typeSpeed = 100; // Normal typing speed
        }
        
        // If finished typing word
        if (!isDeleting && charIndex === currentTitle.length) {
            typeSpeed = 2000; // Pause at end of word
            isDeleting = true;
        } 
        // If finished deleting word
        else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            titleIndex = (titleIndex + 1) % titles.length; // Move to next title
            typeSpeed = 500; // Pause before typing next word
        }
        
        // Schedule next iteration
        setTimeout(typeEffect, typeSpeed);
    }
    
    // Start typing effect
    if (dynamicText) {
        typeEffect();
    }
    
    
    // ==========================================
    // 6. PORTFOLIO FILTERING
    // ==========================================
    
    const filterButtons = document.querySelectorAll('.filter-btn');
    const portfolioItems = document.querySelectorAll('.portfolio-item');
    
    filterButtons.forEach(function(button) {
        button.addEventListener('click', function() {
            // Remove active class from all buttons
            filterButtons.forEach(function(btn) {
                btn.classList.remove('active');
            });
            
            // Add active class to clicked button
            this.classList.add('active');
            
            // Get filter value
            const filterValue = this.getAttribute('data-filter');
            
            // Filter portfolio items
            portfolioItems.forEach(function(item) {
                const itemCategory = item.getAttribute('data-category');
                
                if (filterValue === 'all' || itemCategory === filterValue) {
                    // Show item
                    item.style.display = 'block';
                    // Small delay for fade-in effect
                    setTimeout(function() {
                        item.style.opacity = '1';
                        item.style.transform = 'scale(1)';
                    }, 10);
                } else {
                    // Hide item with fade-out
                    item.style.opacity = '0';
                    item.style.transform = 'scale(0.8)';
                    setTimeout(function() {
                        item.style.display = 'none';
                    }, 300);
                }
            });
        });
    });
    
    
    // ==========================================
    // 7. ACTIVE NAVIGATION LINK HIGHLIGHTING
    // ==========================================
    
    const sections = document.querySelectorAll('section[id]');
    
    function highlightNavLink() {
        const scrollPosition = window.scrollY + 200; // Offset for header
        
        sections.forEach(function(section) {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');
            
            // Check if we're within this section
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                // Remove active class from all nav links
                navLinks.forEach(function(link) {
                    link.classList.remove('active');
                });
                
                // Add active class to current section's nav link
                const activeLink = document.querySelector('.nav-link[href="#' + sectionId + '"]');
                if (activeLink) {
                    activeLink.classList.add('active');
                }
            }
        });
    }
    
    window.addEventListener('scroll', highlightNavLink);
    
    
    // ==========================================
    // 8. FORM SUBMISSION HANDLER
    // ==========================================
    
    const contactForm = document.querySelector('.contact-form');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(event) {
            event.preventDefault();
            
            // Get form data
            const formData = new FormData(this);
            const name = this.querySelector('input[type="text"]').value;
            
            // Simple validation feedback
            alert('Thank you, ' + name + '! Your message has been sent successfully. I will get back to you soon.');
            
            // Reset form
            this.reset();
        });
    }
    
}); // End DOMContentLoaded