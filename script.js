// =============== MOBILE MENU TOGGLE ===============
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');

hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    hamburger.classList.toggle('active');
});

// Close menu when a link is clicked
const navLinks = document.querySelectorAll('.nav-link');
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
    });
});

// =============== MODAL FUNCTIONALITY ===============
const loginModal = document.getElementById('loginModal');
const joinBtn = document.getElementById('joinBtn');
const loginBtn = document.getElementById('loginBtn');
const signupBtn = document.getElementById('signupBtn');
const becomeMemberBtn = document.getElementById('becomeMemberBtn');
const closeModal = document.getElementById('closeModal');
const toggleSignup = document.getElementById('toggleSignup');
const toggleLogin = document.getElementById('toggleLogin');
const authForm = document.getElementById('authForm');
const signupForm = document.getElementById('signupForm');
const signupFormElement = document.getElementById('signupFormElement');
const loginFormContainer = document.getElementById('loginFormContainer');

// Open modal functions
function openModal() {
    loginModal.classList.add('active');
    document.body.classList.add('no-scroll');
}

function closeLoginModal() {
    loginModal.classList.remove('active');
    document.body.classList.remove('no-scroll');
    authForm.reset();
    signupFormElement.reset();
    signupForm.classList.add('hidden');
    loginFormContainer.classList.remove('hidden');
}

// Event listeners for modal buttons
joinBtn.addEventListener('click', openModal);
loginBtn.addEventListener('click', openModal);
signupBtn.addEventListener('click', openModal);
becomeMemberBtn.addEventListener('click', openModal);
closeModal.addEventListener('click', closeLoginModal);

// Close modal when clicking outside
loginModal.addEventListener('click', (e) => {
    if (e.target === loginModal) {
        closeLoginModal();
    }
});

// Toggle between login and signup
toggleSignup.addEventListener('click', (e) => {
    e.preventDefault();
    loginFormContainer.classList.add('hidden');
    signupForm.classList.remove('hidden');
});

toggleLogin.addEventListener('click', (e) => {
    e.preventDefault();
    loginFormContainer.classList.remove('hidden');
    signupForm.classList.add('hidden');
});

// Form submission
authForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const formData = new FormData(authForm);
    console.log('Login submitted:', Object.fromEntries(formData));
    // Here you would typically send data to your backend
    alert('Login functionality - Ready for backend integration');
    closeLoginModal();
});

signupFormElement.addEventListener('submit', (e) => {
    e.preventDefault();
    const formData = new FormData(signupFormElement);
    console.log('Signup submitted:', Object.fromEntries(formData));
    // Here you would typically send data to your backend
    alert('Signup functionality - Ready for backend integration');
    closeLoginModal();
});

// =============== SMOOTH SCROLL ENHANCEMENT ===============
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#' && document.querySelector(href)) {
            e.preventDefault();
            document.querySelector(href).scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// =============== SCROLL-BASED ANIMATIONS ===============
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe all cards and sections
document.querySelectorAll('.card-item, .team-member, .faq-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// =============== NAVBAR BACKGROUND ON SCROLL ===============
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.background = 'rgba(10, 14, 39, 0.95)';
        navbar.style.backdropFilter = 'blur(15px)';
    } else {
        navbar.style.background = 'rgba(10, 14, 39, 0.8)';
        navbar.style.backdropFilter = 'blur(10px)';
    }
});

// =============== BUTTON INTERACTIONS ===============
const allButtons = document.querySelectorAll('button:not(.hamburger)');
allButtons.forEach(btn => {
    btn.addEventListener('click', function() {
        // Create ripple effect
        const ripple = document.createElement('span');
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = event.clientX - rect.left - size / 2;
        const y = event.clientY - rect.top - size / 2;

        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
    });
});

// =============== CARD HOVER EFFECTS ===============
document.querySelectorAll('.card-item').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transition = 'all 0.3s ease';
    });
});

// =============== KEYBOARD NAVIGATION ===============
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && loginModal.classList.contains('active')) {
        closeLoginModal();
    }
});

// =============== PAGE LOAD ANIMATION ===============
window.addEventListener('load', () => {
    document.body.style.animation = 'fadeIn 0.5s ease-in';
});

// Add fade-in animation
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeIn {
        from {
            opacity: 0;
        }
        to {
            opacity: 1;
        }
    }
`;
document.head.appendChild(style);

// =============== ACTIVE NAV LINK TRACKING ===============
const sections = document.querySelectorAll('section[id]');

window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.classList.add('active');
        }
    });
});

// =============== SERVICE WORKER FOR OFFLINE SUPPORT (Optional) ===============
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        // Uncomment to enable service worker
        // navigator.serviceWorker.register('sw.js');
    });
}

// =============== DARK MODE TOGGLE (Optional Enhancement) ===============
function initializeDarkMode() {
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    if (prefersDark) {
        document.documentElement.style.colorScheme = 'dark';
    }
}

initializeDarkMode();

// =============== FORM VALIDATION ===============
function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

const emailInputs = document.querySelectorAll('input[type="email"]');
emailInputs.forEach(input => {
    input.addEventListener('blur', () => {
        if (input.value && !validateEmail(input.value)) {
            input.style.borderColor = '#ff4444';
        } else {
            input.style.borderColor = 'var(--border-light)';
        }
    });
});

console.log('NESTLYTICS Landing Page loaded successfully!');
