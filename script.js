/* ====== VividVerse Graphic Design Scripts ====== */

// Smooth scrolling for navigation links
document.querySelectorAll('nav ul li a').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href').substring(1);
        const section = document.getElementById(targetId);
        if (section) {
            window.scrollTo({
                top: section.offsetTop - 60,
                behavior: 'smooth'
            });
        }

        // Highlight active link
        document.querySelectorAll('nav ul li a').forEach(link => link.classList.remove('active'));
        this.classList.add('active');
    });
});

// Change active link on scroll
window.addEventListener('scroll', () => {
    const scrollY = window.scrollY + 70; // offset
    document.querySelectorAll('section').forEach(section => {
        if (scrollY >= section.offsetTop && scrollY < section.offsetTop + section.offsetHeight) {
            const currentId = section.getAttribute('id');
            document.querySelectorAll('nav ul li a').forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href').substring(1) === currentId) {
                    link.classList.add('active');
                }
            });
        }
    });
});

// Contact form submission
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
        e.preventDefault();

        // Simple animation feedback
        const button = this.querySelector('button');
        button.textContent = 'Sending...';
        button.disabled = true;

        setTimeout(() => {
            alert('Thank you! Your message has been sent successfully.');
            button.textContent = 'Send Message';
            button.disabled = false;
            this.reset();
        }, 1500);
    });
}

// Sticky header shadow on scroll
window.addEventListener('scroll', () => {
    const header = document.querySelector('header');
    if (window.scrollY > 50) {
        header.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)';
    } else {
        header.style.boxShadow = 'none';
    }
});
