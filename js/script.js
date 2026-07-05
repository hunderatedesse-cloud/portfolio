/* ========================================
   HAMBURGER MENU
   ======================================== */

const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
        navMenu.classList.toggle('active');
    });

    // Close menu when clicking a link
    document.querySelectorAll('.nav-menu a').forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
        });
    });
}

/* ========================================
   SMOOTH SCROLLING
   ======================================== */

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offsetTop = target.offsetTop - 80;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

/* ========================================
   ACTIVE NAV LINK ON SCROLL
   ======================================== */

const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-menu a');

window.addEventListener('scroll', () => {
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        if (window.scrollY >= sectionTop) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

/* ========================================
   CONTACT FORM
   ======================================== */

const contactForm = document.getElementById('contactForm');
const formStatus = document.getElementById('formStatus');

if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form data
        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const subject = document.getElementById('subject').value.trim();
        const message = document.getElementById('message').value.trim();
        
        // Validate
        if (!name || !email || !message) {
            formStatus.className = 'form-status error';
            formStatus.textContent = '⚠️ Please fill in all required fields.';
            return;
        }
        
        // Show success
        formStatus.className = 'form-status success';
        formStatus.textContent = `✅ Thank you ${name}! I will get back to you soon.`;
        
        // Reset form
        this.reset();
        
        // Clear status after 5 seconds
        setTimeout(() => {
            formStatus.className = 'form-status';
            formStatus.textContent = '';
        }, 5000);
    });
}

/* ========================================
   SCROLL REVEAL ANIMATIONS
   ======================================== */

function isInViewport(element) {
    const rect = element.getBoundingClientRect();
    return (
        rect.top >= 0 &&
        rect.left >= 0 &&
        rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
        rect.right <= (window.innerWidth || document.documentElement.clientWidth)
    );
}

// Animate skill bars
function animateSkillBars() {
    const bars = document.querySelectorAll('.skill-fill');
    bars.forEach(bar => {
        if (isInViewport(bar)) {
            const width = bar.style.width;
            bar.style.width = '0%';
            setTimeout(() => {
                bar.style.width = width;
            }, 300);
        }
    });
}

// Animate cards
function animateCards() {
    const cards = document.querySelectorAll('.skill-card, .project-card, .stat-item');
    cards.forEach((card, index) => {
        if (isInViewport(card)) {
            setTimeout(() => {
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
            }, index * 100);
        }
    });
}

// Initialize cards with hidden state
document.querySelectorAll('.skill-card, .project-card, .stat-item').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = 'all 0.6s ease';
});

// Listen for scroll
window.addEventListener('scroll', () => {
    animateSkillBars();
    animateCards();
});

window.addEventListener('load', () => {
    setTimeout(animateSkillBars, 500);
    setTimeout(animateCards, 500);
});

/* ========================================
   PAGE LOAD CONSOLE MESSAGE
   ======================================== */

console.log('🚀 Hundera Tedessa Portfolio loaded successfully!');
console.log('👋 Welcome! Built with ❤️');
