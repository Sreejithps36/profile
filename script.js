// Mobile Navigation Toggle
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');
const navLinksItems = document.querySelectorAll('.nav-links a');

hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    
    // Toggle icon between bars and times
    const icon = hamburger.querySelector('i');
    if (navLinks.classList.contains('active')) {
        icon.classList.remove('fa-bars');
        icon.classList.add('fa-times');
    } else {
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
    }
});

// Close mobile menu when a link is clicked
navLinksItems.forEach(item => {
    item.addEventListener('click', () => {
        navLinks.classList.remove('active');
        const icon = hamburger.querySelector('i');
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
    });
});

// Navbar Scroll Effect
const header = document.querySelector('header');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// Scroll Animations using Intersection Observer
const faders = document.querySelectorAll('.glass-card, .section-header');

const appearOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px"
};

const appearOnScroll = new IntersectionObserver(function(
    entries,
    appearOnScroll
) {
    entries.forEach(entry => {
        if (!entry.isIntersecting) {
            return;
        } else {
            entry.target.classList.add('appear');
            appearOnScroll.unobserve(entry.target);
        }
    });
}, appearOptions);

// Add initial class to fade elements
faders.forEach(fader => {
    fader.classList.add('fade-in');
    appearOnScroll.observe(fader);
});

// Implement Simple Contact Form Submission handling
document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const btn = this.querySelector('button');
    const originalText = btn.innerHTML;
    
    btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
    btn.disabled = true;

    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const subject = document.getElementById('subject').value;
    const message = document.getElementById('message').value;

    const formData = new URLSearchParams();
    formData.append('entry.983335435', name);
    formData.append('entry.116332149', email);
    formData.append('entry.1241156097', subject);
    formData.append('entry.1388328641', message);

    fetch('https://docs.google.com/forms/d/e/1FAIpQLSc7-Fmlfj_dCg2MvgMzyAexjLbHGy1XtAs1LO0uwTJ9ZZ8V5w/formResponse', {
        method: 'POST',
        mode: 'no-cors',
        headers: {
            'Content-Type': 'application/x-www-form-urlencoded'
        },
        body: formData
    }).then(() => {
        document.getElementById('formMessage').innerHTML = '<span style="color: #4ade80;">Message sent successfully! I will get back to you soon.</span>';
        document.getElementById('formMessage').style.display = 'block';
        document.getElementById('formMessage').style.marginTop = '1rem';
        this.reset();
        
        btn.innerHTML = originalText;
        btn.disabled = false;
        
        setTimeout(() => {
            document.getElementById('formMessage').style.display = 'none';
        }, 5000);
    }).catch(error => {
        document.getElementById('formMessage').innerHTML = '<span style="color: #f87171;">Failed to send message. Please try again.</span>';
        document.getElementById('formMessage').style.display = 'block';
        document.getElementById('formMessage').style.marginTop = '1rem';
        
        btn.innerHTML = originalText;
        btn.disabled = false;
        
        setTimeout(() => {
            document.getElementById('formMessage').style.display = 'none';
        }, 5000);
    });
});
