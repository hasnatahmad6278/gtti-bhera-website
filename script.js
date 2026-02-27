// DOM Elements
const header = document.getElementById('header');
const hamburger = document.getElementById('hamburger');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');
const filterBtns = document.querySelectorAll('.filter-btn');
const programCards = document.querySelectorAll('.program-card');
const form = document.getElementById('contactForm');
const formSuccess = document.getElementById('formSuccess');
const scrollTopBtn = document.getElementById('scrollToTopBtn');

// 1. Mobile Menu Toggle
hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

navLinks.forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// 2. Sticky Header
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        header.style.boxShadow = '0 4px 10px rgba(0, 0, 0, 0.1)';
        header.style.height = '70px';
    } else {
        header.style.boxShadow = '0 4px 6px rgba(0, 0, 0, 0.05)';
        header.style.height = '80px';
    }
});

// 3. Smooth Scroll to Sections
navLinks.forEach(link => {
    link.addEventListener('click', function(e) {
        const targetId = this.getAttribute('href').substring(1);
        const targetSection = document.getElementById(targetId);
        if (targetSection) {
            e.preventDefault();
            window.scrollTo({
                top: targetSection.offsetTop - 70, // Offset for sticky header
                behavior: 'smooth'
            });
        }
    });
});

// 4. Scroll to Top Button
window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
        if(scrollTopBtn) {
            scrollTopBtn.classList.add('show');
        }
    } else {
        if(scrollTopBtn) {
            scrollTopBtn.classList.remove('show');
        }
    }
});

if(scrollTopBtn) {
    scrollTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}


// 5. Scroll Fade-in Animation using Intersection Observer
const fadeElements = document.querySelectorAll('.fade-in-scroll');
const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.2
};

const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

fadeElements.forEach(element => {
    observer.observe(element);
});

// 6. Programs Filtering
filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // Remove active class from all buttons
        filterBtns.forEach(b => b.classList.remove('active'));
        // Add active class to clicked button
        btn.classList.add('active');

        const filterValue = btn.getAttribute('data-filter');

        programCards.forEach(card => {
            if (filterValue === 'all' || card.getAttribute('data-category') === filterValue) {
                card.classList.remove('hidden');
                setTimeout(() => {
                    card.style.opacity = '1';
                    card.style.transform = 'translateY(0)';
                }, 10);
            } else {
                card.style.opacity = '0';
                card.style.transform = 'translateY(20px)';
                setTimeout(() => {
                    card.classList.add('hidden');
                }, 300); // Wait for transition
            }
        });
    });
});

// 7. Lightbox for Gallery
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const closeLightbox = document.querySelector('.close-lightbox');
const galleryItems = document.querySelectorAll('.gallery-item');

galleryItems.forEach(item => {
    item.addEventListener('click', () => {
        const imgSrc = item.querySelector('img').getAttribute('src');
        lightboxImg.setAttribute('src', imgSrc);
        lightbox.style.display = 'block';
    });
});

closeLightbox.addEventListener('click', () => {
    lightbox.style.display = 'none';
});

window.addEventListener('click', (e) => {
    if (e.target === lightbox) {
        lightbox.style.display = 'none';
    }
});

// 8. Testimonials Slider
let currentSlide = 0;
const slides = document.querySelectorAll('.testimonial-slide');
const dots = document.querySelectorAll('.dot');
let slideInterval;

function showSlide(n) {
    // Hide all slides
    slides.forEach(slide => slide.classList.remove('active'));
    // Remove active from all dots
    dots.forEach(dot => dot.classList.remove('active'));

    // Reset to first slide if reached the end
    if (n >= slides.length) currentSlide = 0;
    // Go to last slide if backward from 0
    if (n < 0) currentSlide = slides.length - 1;

    // Show current slide
    slides[currentSlide].classList.add('active');
    dots[currentSlide].classList.add('active');
}

function nextSlide() {
    currentSlide++;
    showSlide(currentSlide);
}

// Initialize slider auto-rotate (5 seconds)
if (slides.length > 0) {
    slideInterval = setInterval(nextSlide, 5000);
    
    // Dot click interaction
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            currentSlide = index;
            showSlide(currentSlide);
            // Reset timer
            clearInterval(slideInterval);
            slideInterval = setInterval(nextSlide, 5000);
        });
    });
}

// 9. Contact Form Simulation
if (form) {
    form.addEventListener('submit', (e) => {
        e.preventDefault(); // Prevent page reload
        
        // Hide form and show success message
        form.style.display = 'none';
        formSuccess.classList.remove('hidden');
        
        // Setup button animation logic (optional, but already covered with CSS hover)
    });
}
