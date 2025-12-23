// Mobile Menu Toggle
const menuToggle = document.getElementById('menu-toggle');
const mobileMenu = document.getElementById('mobile-menu');

menuToggle.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
});

// Close mobile menu when clicking a link
const mobileLinks = mobileMenu.querySelectorAll('a');
mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
    });
});

// Smooth scroll for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Parallax effect for background
let lastScrollY = window.scrollY;
const pixelBg = document.querySelector('.pixel-bg');
const stars = document.querySelector('.stars');

window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    if (pixelBg) {
        pixelBg.style.transform = `translateY(${scrollY * 0.3}px)`;
    }
    if (stars) {
        stars.style.transform = `translateY(${scrollY * 0.5}px)`;
    }
    lastScrollY = scrollY;
});

// Game card 3D tilt effect
const gameCards = document.querySelectorAll('.game-card');

gameCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = (y - centerY) / 10;
        const rotateY = (centerX - x) / 10;
        
        const inner = card.querySelector('.game-card-inner');
        inner.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
    });
    
    card.addEventListener('mouseleave', () => {
        const inner = card.querySelector('.game-card-inner');
        inner.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)';
    });
});

// Add floating pixels dynamically
function createFloatingPixel() {
    const pixel = document.createElement('div');
    pixel.style.position = 'absolute';
    pixel.style.width = Math.random() * 10 + 5 + 'px';
    pixel.style.height = pixel.style.width;
    pixel.style.background = `hsl(${Math.random() * 360}, 100%, 50%)`;
    pixel.style.left = Math.random() * 100 + '%';
    pixel.style.top = Math.random() * 100 + '%';
    pixel.style.opacity = Math.random() * 0.5 + 0.2;
    pixel.style.pointerEvents = 'none';
    pixel.style.animation = `float ${Math.random() * 10 + 10}s linear infinite`;
    pixel.style.animationDelay = Math.random() * 5 + 's';
    
    const container = document.querySelector('.floating-pixels');
    if (container) {
        container.appendChild(pixel);
    }
    
    // Remove after animation
    setTimeout(() => {
        pixel.remove();
    }, 20000);
}

// Create pixels periodically
setInterval(createFloatingPixel, 3000);

// Initial pixels
for (let i = 0; i < 10; i++) {
    createFloatingPixel();
}

// Add scan line effect
function createScanLine() {
    const scanLine = document.createElement('div');
    scanLine.style.position = 'fixed';
    scanLine.style.top = '0';
    scanLine.style.left = '0';
    scanLine.style.width = '100%';
    scanLine.style.height = '2px';
    scanLine.style.background = 'rgba(0, 255, 255, 0.5)';
    scanLine.style.boxShadow = '0 0 10px rgba(0, 255, 255, 0.8)';
    scanLine.style.pointerEvents = 'none';
    scanLine.style.zIndex = '9998';
    scanLine.style.animation = 'scanLineMove 3s linear infinite';
    
    document.body.appendChild(scanLine);
}

// Add scanline animation
const style = document.createElement('style');
style.textContent = `
    @keyframes scanLineMove {
        0% { top: 0; }
        100% { top: 100%; }
    }
`;
document.head.appendChild(style);

createScanLine();

// Random glitch effect on title
const glitchElements = document.querySelectorAll('.glitch');

function randomGlitch() {
    glitchElements.forEach(element => {
        if (Math.random() > 0.95) {
            element.style.animation = 'none';
            setTimeout(() => {
                element.style.animation = 'glitch-skew 5s infinite';
            }, 50);
        }
    });
}

setInterval(randomGlitch, 2000);

// Form submission (placeholder)
const form = document.querySelector('form');
if (form) {
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('MESSAGE SENT! We will get back to you soon!');
        form.reset();
    });
}

// Add pixel trail to cursor
let cursorTrail = [];
const maxTrailLength = 10;

document.addEventListener('mousemove', (e) => {
    const pixel = document.createElement('div');
    pixel.style.position = 'fixed';
    pixel.style.width = '4px';
    pixel.style.height = '4px';
    pixel.style.background = '#00ffff';
    pixel.style.left = e.clientX + 'px';
    pixel.style.top = e.clientY + 'px';
    pixel.style.pointerEvents = 'none';
    pixel.style.zIndex = '9997';
    pixel.style.opacity = '0.6';
    pixel.style.transition = 'opacity 0.5s';
    
    document.body.appendChild(pixel);
    cursorTrail.push(pixel);
    
    if (cursorTrail.length > maxTrailLength) {
        const oldPixel = cursorTrail.shift();
        oldPixel.style.opacity = '0';
        setTimeout(() => oldPixel.remove(), 500);
    }
});

// Animate elements on scroll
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

// Observe game cards
gameCards.forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(50px)';
    card.style.transition = 'opacity 0.6s, transform 0.6s';
    observer.observe(card);
});

// Easter egg: Konami code
let konamiCode = [];
const konamiSequence = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];

document.addEventListener('keydown', (e) => {
    konamiCode.push(e.key);
    konamiCode = konamiCode.slice(-10);
    
    if (konamiCode.join(',') === konamiSequence.join(',')) {
        document.body.style.animation = 'rainbow 2s linear infinite';
        setTimeout(() => {
            document.body.style.animation = '';
        }, 5000);
    }
});

// Rainbow animation for easter egg
const rainbowStyle = document.createElement('style');
rainbowStyle.textContent = `
    @keyframes rainbow {
        0% { filter: hue-rotate(0deg); }
        100% { filter: hue-rotate(360deg); }
    }
`;
document.head.appendChild(rainbowStyle);

console.log('%c🎮 PIXEL GAMES STUDIO 🎮', 'font-size: 20px; color: #00ffff; text-shadow: 2px 2px #ff00ff;');
console.log('%cTry the Konami Code: ↑ ↑ ↓ ↓ ← → ← → B A', 'color: #ffff00;');