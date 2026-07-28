// Mobile Menu Logic
const openBtn = document.getElementById('openMenu');
const closeBtn = document.getElementById('closeMenu');
const mobileMenu = document.getElementById('mobileMenu');
const mLinks = document.querySelectorAll('.m-link');

openBtn.addEventListener('click', () => {
    mobileMenu.classList.add('active');
    document.body.style.overflow = 'hidden'; // Prevent scroll
});

const closeAction = () => {
    mobileMenu.classList.remove('active');
    document.body.style.overflow = 'auto';
};

closeBtn.addEventListener('click', closeAction);
mLinks.forEach(link => link.addEventListener('click', closeAction));

// ScrollSpy & Header Animation
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('.n-link');
const headerContainer = document.querySelector('.nav-container');

window.addEventListener('scroll', () => {
    // Header effect
    if (window.scrollY > 100) {
        headerContainer.style.background = 'rgba(5, 10, 21, 0.8)';
        headerContainer.style.padding = '8px 25px';
    } else {
        headerContainer.style.background = 'var(--glass-white)';
        headerContainer.style.padding = '12px 30px';
    }

    // Active Section Link
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        if (pageYOffset >= (sectionTop - 150)) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').includes(current)) {
            link.classList.add('active');
        }
    });

    mLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').includes(current)) {
            link.classList.add('active');
        }
    });
});

// Entrance Animations (Simple Fade-in)
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, { threshold: 0.1 });

document.querySelectorAll('.hero-badges, .main-title, .hero-desc, .hero-action').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = '1s cubic-bezier(0.22, 1, 0.36, 1)';
    observer.observe(el);
});
const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const counters = entry.target.querySelectorAll('.counter');
            counters.forEach(counter => {
                const target = +counter.getAttribute('data-target');
                let count = 0;
                const update = () => {
                    const increment = target / 80;
                    if (count < target) {
                        count += increment;
                        counter.innerText = Math.ceil(count);
                        setTimeout(update, 20);
                    } else {
                        counter.innerText = target;
                    }
                };
                update();
            });
        }
    });
}, { threshold: 0.5 });

document.querySelectorAll('.about-stats-side').forEach(sec => counterObserver.observe(sec));
// انميشن ظهور السكاشن بشكل احترافي
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
        }
    });
}, { threshold: 0.15 });

document.querySelectorAll('[data-reveal]').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(60px)';
    el.style.transition = 'all 1s cubic-bezier(0.25, 1, 0.5, 1)';
    revealObserver.observe(el);
});

// إضافة كلاس التحكم في الأنيميشن
document.addEventListener('scroll', () => {
    document.querySelectorAll('[data-reveal]').forEach(el => {
        const pos = el.getBoundingClientRect().top;
        if (pos < window.innerHeight - 100) {
            el.style.opacity = '1';
            el.style.transform = 'translateY(0)';
        }
    });
});
// منع تشغيل أكثر من فيديو في وقت واحد
const vids = document.querySelectorAll('.video-card video');

vids.forEach(v => {
    v.addEventListener('play', () => {
        vids.forEach(otherV => {
            if (otherV !== v) otherV.pause();
        });
    });
});

// انميشن ظهور ناعم للكروت
const observerGallery = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, { threshold: 0.1 });

document.querySelectorAll('.video-card').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    card.style.transition = 'all 0.5s ease-out';
    observerGallery.observe(card);
});