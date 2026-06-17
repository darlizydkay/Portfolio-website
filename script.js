// ===== PRELOADER =====
window.addEventListener('load', () => {
    document.getElementById('preloader').style.display = 'none';
});

// ===== HAMBURGER MENU =====
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navLinks.classList.toggle('active');
});

document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navLinks.classList.remove('active');
    });
});

// ===== NAVBAR SCROLL EFFECT =====
const navbar = document.querySelector('.navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// ===== TYPING EFFECT (Mobile Fallback) =====
if (window.innerWidth <= 768) {
    const typingText = document.querySelector('.typing-text');
    if (typingText) {
        typingText.style.width = '100%';
        typingText.style.borderRight = 'none';
        typingText.style.animation = 'none';
        typingText.textContent = 'Full-Stack Developer | Electrical Engineer | IT Support';
    }
}

// ===== SKILLS TABS =====
const tabBtns = document.querySelectorAll('.tab-btn');
const skillGrids = document.querySelectorAll('.skills-grid');

tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // Remove active from all tabs
        tabBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        // Hide all grids
        skillGrids.forEach(grid => grid.classList.remove('active'));

        // Show selected grid
        const target = document.getElementById(btn.dataset.tab);
        if (target) {
            target.classList.add('active');
            // Trigger skill bar animation
            animateSkillBars(target);
        }
    });
});

// ===== SKILL BAR ANIMATION =====
function animateSkillBars(container) {
    const bars = container.querySelectorAll('.skill-bar div');
    bars.forEach(bar => {
        const width = bar.style.width;
        bar.style.width = '0';
        setTimeout(() => {
            bar.style.width = width;
        }, 100);
    });
}

// Animate skill bars on initial load (Development tab)
setTimeout(() => {
    const devGrid = document.getElementById('development');
    if (devGrid) animateSkillBars(devGrid);
}, 500);

// ===== SKILL BAR SCROLL OBSERVER =====
const allSkillBars = document.querySelectorAll('.skill-bar div');
const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const parentGrid = entry.target.closest('.skills-grid');
            if (parentGrid && parentGrid.classList.contains('active')) {
                const width = entry.target.style.width;
                entry.target.style.width = '0';
                setTimeout(() => {
                    entry.target.style.width = width;
                }, 200);
            }
        }
    });
}, { threshold: 0.3 });

allSkillBars.forEach(bar => skillObserver.observe(bar));

// ===== CONTACT FORM =====
document.getElementById('contact-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const submitBtn = e.target.querySelector('.btn-primary');
    const originalText = submitBtn.innerHTML;
    
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
    submitBtn.disabled = true;

    // Simulate sending (replace with actual form submission)
    setTimeout(() => {
        alert('✅ Thank you, Ikechukwu! Your message has been received. I\'ll get back to you soon.');
        e.target.reset();
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
    }, 1500);
});

// ===== SMOOTH SCROLL FOR ALL ANCHOR LINKS =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const target = document.querySelector(targetId);
        if (target) {
            e.preventDefault();
            const offsetTop = target.offsetTop - 80;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// ===== PARALLAX HERO EFFECT =====
window.addEventListener('scroll', () => {
    const hero = document.querySelector('.hero');
    const scrolled = window.pageYOffset;
    if (hero && window.innerWidth > 768) {
        hero.style.backgroundPositionY = scrolled * 0.3 + 'px';
    }
});

// ===== DYNAMIC YEAR IN FOOTER =====
const footerYear = document.querySelector('footer p');
if (footerYear) {
    footerYear.innerHTML = footerYear.innerHTML.replace('2026', new Date().getFullYear());
}

// ===== IMAGE PLACEHOLDER HANDLING =====
// If images don't load, show fallback icons
document.querySelectorAll('img').forEach(img => {
    img.addEventListener('error', function() {
        this.style.display = 'none';
        const parent = this.closest('.profile-pic, .about-image, .project-image, .foundation-gallery');
        if (parent) {
            const fallback = document.createElement('div');
            fallback.className = 'fallback-icon';
            fallback.innerHTML = '<i class="fas fa-user-circle" style="font-size:100px;color:#333;"></i>';
            fallback.style.cssText = 'display:flex;align-items:center;justify-content:center;width:100%;height:100%;background:rgba(255,255,255,0.02);';
            parent.appendChild(fallback);
        }
    });
});

console.log('🚀 Ikechukwu Darlington Portfolio loaded successfully!');
console.log('💡 Visit ikedike-foundation.org to learn more about the foundation.');