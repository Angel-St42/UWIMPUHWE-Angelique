// Add a subtle shadow to the navbar when scrolling down
window.addEventListener('scroll', () => {
    const navbar = document.getElementById('navbar');
    if (window.scrollY > 50) {
        navbar.style.boxShadow = '0 4px 10px rgba(0,0,0,0.1)';
        navbar.style.padding = '0.8rem 5%';
    } else {
        navbar.style.boxShadow = 'none';
        navbar.style.padding = '1rem 5%';
    }
});

// Handle contact form submission (prevents page reload)
document.getElementById('contact-form').addEventListener('submit', function(e) {
    e.preventDefault();
    alert('Thank you for reaching out! Your message has been sent.');
    this.reset();
});