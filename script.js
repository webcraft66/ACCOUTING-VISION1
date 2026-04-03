// DOM Elements
const header = document.getElementById('header');
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const nav = document.getElementById('nav');
const contactForm = document.getElementById('contactForm');

// Header Scroll Effect
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// Mobile Menu Toggle
mobileMenuBtn.addEventListener('click', () => {
    nav.classList.toggle('active');
    
    // Change icon
    const icon = mobileMenuBtn.querySelector('i');
    if (nav.classList.contains('active')) {
        icon.classList.remove('fa-bars');
        icon.classList.add('fa-times');
    } else {
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
    }
});

// Close mobile menu when clicking outside
document.addEventListener('click', (e) => {
    if (!nav.contains(e.target) && !mobileMenuBtn.contains(e.target)) {
        nav.classList.remove('active');
        const icon = mobileMenuBtn.querySelector('i');
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
    }
});

// Smooth scroll for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const headerHeight = header.offsetHeight;
            const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - headerHeight;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
            
            // Close mobile menu after click
            nav.classList.remove('active');
            const icon = mobileMenuBtn.querySelector('i');
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        }
    });
});

// Form Submission
contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Get form data
    const formData = new FormData(contactForm);
    const data = Object.fromEntries(formData.entries());
    
    // Simple validation
    if (!data.name || !data.email || !data.service || !data.message) {
        alert('Please fill in all required fields.');
        return;
    }
    
    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(data.email)) {
        alert('Please enter a valid email address.');
        return;
    }
    
    // Show success message (in production, you would send data to server)
    alert(`Thank you, ${data.name}! Your message has been received. We will contact you at ${data.email} soon.`);
    
    // Reset form
    contactForm.reset();
});

// Add animation on scroll for service cards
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

// Observe service cards
document.querySelectorAll('.service-card').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(card);
});

// Nav link active state on scroll
const sections = document.querySelectorAll('section[id]');

window.addEventListener('scroll', () => {
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (scrollY >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });
    
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// Add parallax effect to hero shapes
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const shapes = document.querySelectorAll('.hero-shape');
    
    shapes.forEach((shape, index) => {
        const speed = (index + 1) * 0.05;
        shape.style.transform = `translateY(${scrolled * speed}px)`;
    });
});

// Button hover sound effect (optional - comment out if not needed)
// Uncomment the following to enable subtle hover sounds
/*
const hoverSound = new Audio('data:audio/wav;base64,UklGRnoGAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQoGAACBhYqFbF1fdJivrJBhNjVgodDbq2EcBj+a2teleScAQpTS6aJqMhA7gtXi25tTJiE3bLb38L0mKUI7UNT8+MEkHzo6W+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITk8X+Dx+JohIjk8X+Dx+JohIjk8X+Dx+JohIjk7X+Dx+JohIjk7X+Dx+JohIjk7X+Dx+JohIjk7X+Dx+JohIjk7X+Dx+JohIjk7X+Dx+JohIjk7X+Dx+JohIjk7X+Dx+JohIjk7X+Dx+JohIjk7X+Dx+JohIjk7X+Dx+JohIjk7X+Dx+JohIjk7X+Dx+JohIjk7X+Dx+JohIjk7X+Dx+JohIjk7X+Dx+JohIjk7X+Dx+JohIjk7X+Dx+JohIjk7X+Dx+JohIjk7X+Dx+JohIjk7X+Dx+JohIjk7X+Dx+JohIjk7X+Dx+JohIjk7X+Dx+JohIjk7X+Dx+JohIjk7X+Dx+JohIjk7X+Dx+JohIjk7X+Dx+JohIjk7X+Dx+JohIjk7X+Dx+JohIjk7X+Dx+JohIjk7X+Dx+JohIjk7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dg7X+Dx+JohITx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+Dx+JohITg7X+D
