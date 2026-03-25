// --- 1. Mobile Hamburger Menu Toggle ---
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

// Toggle menu on click
hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

// Close menu when a link is clicked (for mobile users)
document.querySelectorAll('.nav-links a').forEach(n => n.addEventListener('click', () => {
    navLinks.classList.remove('active');
}));

// --- 2. Navbar Background Change on Scroll ---
const header = document.getElementById('header');

window.addEventListener('scroll', () => {
    // If scrolled past 50px, add a subtle drop shadow to header
    if (window.scrollY > 50) {
        header.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.3)';
    } else {
        header.style.boxShadow = 'none';
    }
});

// --- 3. Scroll Reveal Animations (Intersection Observer) ---
const faders = document.querySelectorAll('.fade-in');

const appearOptions = {
    threshold: 0.15, // Triggers when 15% of the element is visible
    rootMargin: "0px 0px -50px 0px"
};

const appearOnScroll = new IntersectionObserver(function(entries, appearOnScroll) {
    entries.forEach(entry => {
        if (!entry.isIntersecting) {
            return;
        } else {
            entry.target.classList.add('appear');
            appearOnScroll.unobserve(entry.target); // Stop observing once it has appeared
        }
    });
}, appearOptions);

// Attach observer to every element with fade-in class
faders.forEach(fader => {
    appearOnScroll.observe(fader);
});

// --- 4. Dummy Contact Form Submission ---
const contactForm = document.getElementById('contact-form');

contactForm.addEventListener('submit', (e) => {
    e.preventDefault(); // Prevent page reload
    
    // Grab input values
    const name = contactForm.querySelector('input[type="text"]').value;
    
    // Simulate a successful send
    alert(`Thank you, ${name}! Your message has been sent. (This is a frontend demo).`);
    
    // Clear the form fields
    contactForm.reset();
});