// Mobile Navigation Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const closeMenu = document.querySelector('.close-menu');

function toggleMenu() {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
    const expanded = hamburger.classList.contains('active');
    hamburger.setAttribute('aria-expanded', expanded);
    if (closeMenu) closeMenu.style.display = expanded ? 'block' : 'none';
    hamburger.querySelectorAll('.bar').forEach(bar => {
        bar.style.display = expanded ? 'none' : 'block';
    });
}

hamburger.addEventListener('click', (e) => {
    if (e.target.classList.contains('close-menu')) {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
        hamburger.setAttribute('aria-expanded', 'false');
        if (closeMenu) closeMenu.style.display = 'none';
        hamburger.querySelectorAll('.bar').forEach(bar => {
            bar.style.display = 'block';
        });
    } else {
        toggleMenu();
    }
});

if (closeMenu) {
    closeMenu.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
        hamburger.setAttribute('aria-expanded', 'false');
        closeMenu.style.display = 'none';
        hamburger.querySelectorAll('.bar').forEach(bar => {
            bar.style.display = 'block';
        });
    });
}

document.querySelectorAll('.nav-link').forEach(n => n.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navMenu.classList.remove('active');
    hamburger.setAttribute('aria-expanded', 'false');
    if (closeMenu) closeMenu.style.display = 'none';
    hamburger.querySelectorAll('.bar').forEach(bar => {
        bar.style.display = 'block';
    });
}));

// FAQ Accordion
const faqItems = document.querySelectorAll('.faq-item');

faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    
    question.addEventListener('click', () => {
        const isActive = item.classList.contains('active');
        faqItems.forEach(faqItem => faqItem.classList.remove('active'));
        if (!isActive) item.classList.add('active');
    });
});

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
});

// Header background change on scroll
window.addEventListener('scroll', () => {
    const header = document.querySelector('.header');
    if (window.scrollY > 100) {
        header.style.background = 'rgba(0, 0, 0, 0.7)';
    } else {
        header.style.background = 'rgba(0, 0, 0, 0.5)';
    }
});

// Card Animations
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0) rotateX(0) rotateY(0) scale(1)';
        } else {
            entry.target.style.opacity = '0';
            entry.target.style.transform = 'translateY(80px) rotateX(-20deg) rotateY(-10deg) scale(0.9)';
        }
    });
}, { threshold: 0.1 });

document.addEventListener('DOMContentLoaded', () => {
    const animatedElements = document.querySelectorAll('.service-card, .service-item, .spec-item, .stat-item, .client-logo');
    animatedElements.forEach((el, index) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(80px) rotateX(-20deg) rotateY(-10deg) scale(0.9)';
        el.style.transition = `opacity 0.6s cubic-bezier(0.19, 1, 0.22, 1) ${index * 0.05}s, transform 0.6s cubic-bezier(0.19, 1, 0.22, 1) ${index * 0.05}s`;
        observer.observe(el);
    });
});

// Form submission handling
const contactForm = document.querySelector('.contact-form form');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
           // alert('Thank you for your message! We will get back to you soon.');
            contactForm.reset();
    });
}

// Counter animation for stats
function animateCounter(element, target, duration = 2000) {
    let start = 0;
    const increment = target / (duration / 16);
    const timer = setInterval(() => {
        start += increment;
        if (start >= target) {
            element.textContent = target;
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(start);
        }
    }, 16);
}

const statsObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const statNumber = entry.target.querySelector('h3');
            statNumber.style.color = '#ee2128'; // Ensure counter number is red
            const target = parseInt(statNumber.textContent, 10);
            if (!isNaN(target)) animateCounter(statNumber, target);
            observer.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

document.querySelectorAll('.stat-item').forEach(stat => {
    statsObserver.observe(stat);
});

// Back to top button
const backToTopBtn = document.createElement('button');
backToTopBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
backToTopBtn.className = 'back-to-top';
document.body.appendChild(backToTopBtn);

window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
        backToTopBtn.style.opacity = '1';
        backToTopBtn.style.visibility = 'visible';
    } else {
        backToTopBtn.style.opacity = '0';
        backToTopBtn.style.visibility = 'hidden';
    }
});

backToTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

// WOW Animations
document.addEventListener('DOMContentLoaded', () => {
    // 1. Plexus Background
    const canvas = document.getElementById('plexus-canvas');
    if (canvas) {
        const ctx = canvas.getContext('2d');
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;

        let mouse = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
        window.addEventListener('mousemove', e => {
            mouse.x = e.x;
            mouse.y = e.y;
        });

        let particlesArray = [];
        const numberOfParticles = 120;

        class Particle {
            constructor(x, y) {
                this.x = x;
                this.y = y;
                this.z = Math.random() * 0.8 + 0.2; // Depth for parallax
                this.baseSize = this.z * 2.5;
                this.size = this.baseSize;
                this.angle = Math.random() * Math.PI * 2;
                this.baseX = this.x;
                this.baseY = this.y;
            }
            draw() {
                // Pulsation logic
                this.angle += 0.02;
                this.size = this.baseSize + Math.sin(this.angle) * (this.baseSize * 0.3);

                const opacity = (Math.sin(this.angle + Math.PI / 2) + 1) / 4 + 0.1;
                ctx.fillStyle = `rgba(238, 33, 40, ${this.z * opacity})`;

                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                ctx.closePath();
                ctx.fill();
            }
            update() {
                let dx = mouse.x - canvas.width / 2;
                let dy = mouse.y - canvas.height / 2;
                
                // Parallax effect
                this.x = this.baseX - (dx * this.z * 0.05);
                this.y = this.baseY - (dy * this.z * 0.05);
            }
        }

        function init() {
            particlesArray = [];
            for (let i = 0; i < numberOfParticles; i++) {
                let x = Math.random() * canvas.width;
                let y = Math.random() * canvas.height;
                particlesArray.push(new Particle(x, y));
            }
        }
        init();

        function connect() {
            let opacityValue = 1;
            for (let a = 0; a < particlesArray.length; a++) {
                for (let b = a; b < particlesArray.length; b++) {
                    let distance = ((particlesArray[a].x - particlesArray[b].x) * (particlesArray[a].x - particlesArray[b].x)) +
                                   ((particlesArray[a].y - particlesArray[b].y) * (particlesArray[a].y - particlesArray[b].y));
                    if (distance < (canvas.width / 7) * (canvas.height / 7)) {
                        opacityValue = 1 - (distance / 20000);
                        ctx.strokeStyle = `rgba(238, 33, 40, ${opacityValue})`;
                        ctx.lineWidth = 1;
                        ctx.beginPath();
                        ctx.moveTo(particlesArray[a].x, particlesArray[a].y);
                        ctx.lineTo(particlesArray[b].x, particlesArray[b].y);
                        ctx.stroke();
                    }
                }
            }
        }

        function animate() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            for (let i = 0; i < particlesArray.length; i++) {
                particlesArray[i].draw();
                particlesArray[i].update();
            }
            connect();
            requestAnimationFrame(animate);
        }
        animate();

        window.addEventListener('resize', () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
            init();
        });
    }

    // 2. Advanced Cursor Animation
    const cursorDot = document.createElement('div');
    cursorDot.className = 'cursor-dot';
    document.body.appendChild(cursorDot);

    const cursorOutline = document.createElement('div');
    cursorOutline.className = 'cursor-outline';
    document.body.appendChild(cursorOutline);

    let mouseX = 0, mouseY = 0;
    let dotX = 0, dotY = 0;
    let outlineX = 0, outlineY = 0;

    window.addEventListener('mousemove', e => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });

    // Handle hover effects for interactive elements
    function addHoverListeners() {
        const hoverEls = document.querySelectorAll('a, button, .service-card, .spec-item, .faq-question, .opening-card, .apply-now-btn');
        hoverEls.forEach(el => {
            el.addEventListener('mouseenter', () => {
                cursorOutline.classList.add('hover');
            });
            el.addEventListener('mouseleave', () => {
                cursorOutline.classList.remove('hover');
            });
        });
    }
    addHoverListeners();
    // For dynamically added elements
    const observer = new MutationObserver(addHoverListeners);
    observer.observe(document.body, { childList: true, subtree: true });

    function animateCursor() {
        // Animate dot with lerp for smoothness
        dotX += (mouseX - dotX) * 0.7;
        dotY += (mouseY - dotY) * 0.7;
        cursorDot.style.left = dotX + 'px';
        cursorDot.style.top = dotY + 'px';

        // Animate outline with a slower lerp for a trailing effect
        outlineX += (mouseX - outlineX) * 0.2;
        outlineY += (mouseY - outlineY) * 0.2;
        cursorOutline.style.left = outlineX + 'px';
        cursorOutline.style.top = outlineY + 'px';

        requestAnimationFrame(animateCursor);
    }
    animateCursor();

    // 3. Vanilla Tilt Initialization
    const tiltElements = document.querySelectorAll('.service-card, .service-item, .spec-item');
    if (window.VanillaTilt) {
        VanillaTilt.init(tiltElements, {
            max: 20,
            speed: 400,
            glare: true,
            "max-glare": 0.4,
            perspective: 1000
        });
    }

    // Magic Orbs
    const orbContainer = document.querySelector('.orb-container');
    if (orbContainer) {
        const numberOfOrbs = 6;
        for (let i = 0; i < numberOfOrbs; i++) {
            const orb = document.createElement('div');
            orb.className = 'magic-orb';
            
            const size = Math.random() * 120 + 40; // 40px to 160px
            orb.style.width = `${size}px`;
            orb.style.height = `${size}px`;
            
            orb.style.left = `${Math.random() * 100}vw`;
            orb.style.top = `${Math.random() * 100}vh`;
            
            const duration = Math.random() * 15 + 15; // 15-30 seconds
            const delay = Math.random() * -15;
            
            orb.style.animationDuration = `${duration}s`;
            orb.style.animationDelay = `${delay}s`;
            
            orbContainer.appendChild(orb);

            setTimeout(() => {
                orb.style.opacity = Math.random() * 0.25 + 0.05;
            }, 100);
    }
    }
});

// Advanced Text Animation
document.addEventListener('DOMContentLoaded', () => {
    // Unique 3D animation for the hero title with magical typing effect
    const heroTitle = document.querySelector('.hero-title');
    if (heroTitle) {
        const text = 'Best Advertising Agency in Bangalore';
        let typingIndex = 0;
        let isErasing = false;
        let typingTimeout;
        let chars = [];

        function createCharSpan(char, index) {
            const charSpan = document.createElement('span');
            charSpan.className = 'hero-title-char typing-3d-char';
            charSpan.textContent = char === ' ' ? '\u00A0' : char;
            charSpan.style.transitionDelay = `${index * 0.04}s`;
            return charSpan;
        }

        function sparkleBurst(x, y) {
            for (let i = 0; i < 8; i++) {
                const sparkle = document.createElement('div');
                sparkle.className = 'magic-dust';
                sparkle.style.left = `${x}px`;
                sparkle.style.top = `${y}px`;
                sparkle.style.opacity = '1';
                sparkle.style.background = `hsl(${Math.random() * 360}, 100%, 70%)`;
                sparkle.style.transform = `scale(1)`;
                document.body.appendChild(sparkle);
                setTimeout(() => {
                    sparkle.style.transition = 'all 0.6s cubic-bezier(0.19,1,0.22,1)';
                    sparkle.style.left = `${x + Math.cos((i/8)*2*Math.PI)*30}px`;
                    sparkle.style.top = `${y + Math.sin((i/8)*2*Math.PI)*30}px`;
                    sparkle.style.opacity = '0';
                    sparkle.style.transform = 'scale(0.2)';
                }, 10);
                setTimeout(() => sparkle.remove(), 700);
            }
        }

        function typeEffect() {
            heroTitle.innerHTML = '';
            chars = [];
            for (let i = 0; i < typingIndex; i++) {
                const charSpan = createCharSpan(text[i], i);
                charSpan.classList.add('visible');
                heroTitle.appendChild(charSpan);
                chars.push(charSpan);
            }
            if (!isErasing && typingIndex < text.length) {
                // Animate next character
                const nextChar = createCharSpan(text[typingIndex], typingIndex);
                heroTitle.appendChild(nextChar);
                setTimeout(() => {
                    nextChar.classList.add('visible');
                    // Sparkle burst at the character position
                    const rect = nextChar.getBoundingClientRect();
                    sparkleBurst(rect.left + rect.width/2, rect.top + rect.height/2);
                }, 50);
                chars.push(nextChar);
                typingIndex++;
                typingTimeout = setTimeout(typeEffect, 90 + Math.random()*60);
            } else if (!isErasing && typingIndex === text.length) {
                // Pause before erasing
                typingTimeout = setTimeout(() => {
                    isErasing = true;
                    typingTimeout = setTimeout(typeEffect, 1200);
                }, 1200);
            } else if (isErasing && typingIndex > 0) {
                // Erase one character at a time
                chars[typingIndex-1].classList.remove('visible');
                typingIndex--;
                typingTimeout = setTimeout(typeEffect, 40 + Math.random()*40);
            } else if (isErasing && typingIndex === 0) {
                isErasing = false;
                typingTimeout = setTimeout(typeEffect, 600);
            }
        }
        // Start the typing effect
        typeEffect();
    }

    // Hero Button Animation
    const heroButtons = document.querySelectorAll('.hero-buttons .btn');
    heroButtons.forEach((btn, index) => {
        setTimeout(() => {
            btn.classList.add('visible');
        }, 500 + index * 200); // Stagger the button appearance
    });

    // Hero Embers Effect
    const fxContainer = document.querySelector('.hero-fx-container');
    if (fxContainer) {
        const numberOfEmbers = 25;
        for (let i = 0; i < numberOfEmbers; i++) {
            const ember = document.createElement('div');
            ember.className = 'hero-ember';
            ember.style.left = `${Math.random() * 100}%`;
            ember.style.animationDelay = `${Math.random() * 15}s`;
            ember.style.animationDuration = `${Math.random() * 10 + 10}s`;
            fxContainer.appendChild(ember);
        }
}

    // General 3D "Typing" animation for other text elements
    const animatedTextElements = document.querySelectorAll('.hero-subtitle, .section-header h2, .section-header p, .about-text h2, .about-text p');
    animatedTextElements.forEach(el => {
        const text = el.textContent;
        el.innerHTML = ''; // Clear original text
        text.split('').forEach(char => {
            const charSpan = document.createElement('span');
            charSpan.className = 'typing-3d-char';
            charSpan.textContent = char === ' ' ? '\u00A0' : char; // Handle spaces
            el.appendChild(charSpan);
        });
    });

    const textObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
            const spans = entry.target.querySelectorAll('.typing-3d-char');
        if (entry.isIntersecting) {
                spans.forEach((span, index) => {
                    setTimeout(() => {
                        span.classList.add('visible');
                    }, index * 10); // Minimum staggered delay
                });
            } else {
                spans.forEach(span => {
                    span.classList.remove('visible');
                });
        }
    });
    }, { threshold: 0.1 });

    animatedTextElements.forEach(el => {
        textObserver.observe(el);
    });

    // 3D Parallax effect for text blocks
    const parallaxTextElements = document.querySelectorAll('.hero-container, .section-header, .about-text');

    window.addEventListener('mousemove', e => {
        const centerX = window.innerWidth / 2;
        const centerY = window.innerHeight / 2;
        const mouseX = e.clientX - centerX;
        const mouseY = e.clientY - centerY;

        parallaxTextElements.forEach(el => {
            const rotateX = (-1 * mouseY / centerY) * 4; // Max rotation of 4 degrees
            const rotateY = (mouseX / centerX) * 4;     // Max rotation of 4 degrees
            el.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
        });
    });
});

// GSAP SVG Line Animation with White Sparks
gsap.registerPlugin(ScrollTrigger);

// Create particle container
const particleContainer = document.createElement('div');
particleContainer.className = 'scroll-particles';
document.body.appendChild(particleContainer);

// Particle generation function
function createParticle(x, y) {
    const particle = document.createElement('div');
    particle.className = 'particle';
    particle.style.left = `${x}px`;
    particle.style.top = `${y}px`;
    particleContainer.appendChild(particle);
    
    // Remove particle after animation
    setTimeout(() => {
        particle.remove();
    }, 1000);
}

// Generate particles on scroll
let lastScroll = 0;
let scrollDirection = 0;

window.addEventListener('scroll', () => {
    const scrollPosition = window.scrollY;
    const direction = scrollPosition > lastScroll ? 1 : -1;
    
    // Only create particles if scroll direction changes
    if (direction !== scrollDirection) {
        const particles = 5; // Number of particles to create
        const particleX = window.innerWidth - 10; // Right side of screen
        const particleY = window.innerHeight / 2; // Middle of screen
        
        for (let i = 0; i < particles; i++) {
            // Create particles with slight variations in position
            createParticle(
                particleX + (Math.random() - 0.5) * 20,
                particleY + (Math.random() - 0.5) * 20
            );
        }
        
        scrollDirection = direction;
    }
    
    lastScroll = scrollPosition;
});

// Clean up particles when window is resized
window.addEventListener('resize', () => {
    particleContainer.innerHTML = '';
});

// Clean up particles when page is unloaded
window.addEventListener('beforeunload', () => {
    particleContainer.innerHTML = '';
});

function createSparkle(x, y) {
    const sparkle = document.createElement('div');
    document.body.appendChild(sparkle);
    const size = Math.random() * 8 + 4;
    sparkle.style.cssText = `
        position: fixed;
        left: ${x}px;
        top: ${y}px;
        width: ${size}px;
        height: ${size}px;
        pointer-events: none;
        z-index: 10000;
        background: hsl(${Math.random() * 60 + 330}, 100%, 70%); /* Red/magenta hues */
        border-radius: 50%;
        box-shadow: 0 0 8px hsl(${Math.random() * 60 + 330}, 100%, 70%);
    `;
    sparkle.animate([
        { transform: 'translate(0, 0) scale(1)', opacity: 1 },
        { 
            transform: `translate(${(Math.random() - 0.5) * 80}px, ${(Math.random() - 0.5) * 80}px) scale(0)`, 
            opacity: 0,
        }
    ], {
        duration: Math.random() * 800 + 400,
        easing: 'ease-out'
    }).onfinish = () => sparkle.remove();
}

document.addEventListener('DOMContentLoaded', () => {
    const scrollPath = document.querySelector("#scroll-path");
    if (scrollPath) {
        const pathLength = scrollPath.getTotalLength();

        // Set initial state for the animation
        gsap.set(scrollPath, {
            strokeDasharray: pathLength,
            strokeDashoffset: pathLength
        });

        gsap.to(scrollPath, {
            strokeDashoffset: 0,
            ease: "none",
            scrollTrigger: {
                trigger: "body",
                start: "top top",
                end: "bottom bottom", // Animate over the full page height
                scrub: 1,
                onUpdate: self => {
                    const currentLength = pathLength * self.progress;
                    if (Math.abs(self.progress - (self.lastProgress || 0)) > 0.001) {
                        const point = scrollPath.getPointAtLength(currentLength);
                        const svg = scrollPath.ownerSVGElement;
                        const ctm = svg.getScreenCTM();
                        if (ctm) {
                            const screenX = ctm.a * point.x + ctm.c * point.y + ctm.f;
                            const screenY = ctm.b * point.x + ctm.d * point.y + ctm.f;
                            if(self.progress > 0.01 && self.progress < 0.99) {
                                for (let i = 0; i < 3; i++) createSparkle(screenX, screenY); // More sparkles
                            }
                        }
                        self.lastProgress = self.progress;
                    }
                }
            }
        });
    }

    // Animate SVG squiggle behind video
    const path = document.getElementById('squiggle-path');
    if (path) {
        let t = 0;
        function animateSquiggle() {
            t += 0.03;
            // Animate the control points for a wavy effect
            const amplitude = 80;
            const freq = 1.5;
            const y1 = 160 + Math.sin(t) * amplitude;
            const y2 = 160 + Math.cos(t * freq) * amplitude * 0.7;
            const y3 = 160 + Math.sin(t * 0.7) * amplitude * 0.5;
            path.setAttribute('d',
                `M 0 160 Q 300 ${y1} 600 ${y2} T 1200 ${y3}`
            );
            requestAnimationFrame(animateSquiggle);
        }
        animateSquiggle();
    }

    // Video expand on scroll - expand closer to cards
    const videoBox = document.querySelector('.video-animate-on-scroll');
    const servicesOverview = document.querySelector('.services-overview');
    if (videoBox && servicesOverview && window.ScrollTrigger && window.gsap) {
        gsap.set(videoBox, { clearProps: "all" }); // Reset on reload
        ScrollTrigger.create({
            trigger: videoBox,
            start: "top top",
            endTrigger: servicesOverview,
            end: "top-=60 top",
            onEnter: () => videoBox.classList.add('expanded'),
            onLeaveBack: () => videoBox.classList.remove('expanded'),
            toggleActions: "play none none reverse"
        });
    }
});

// Scroll Progress Bar Animation
gsap.to(".progress-bar", {
    width: "100%",
    ease: "none",
    scrollTrigger: {
        trigger: "body",
        start: "top top",
        end: "bottom bottom",
        scrub: true,
    }
});

// Services Tab Switching based on URL hash
function activateServicesTabFromHash() {
    const onlineTabBtn = document.querySelector('.tab-btn[data-tab="online"]');
    const offlineTabBtn = document.querySelector('.tab-btn[data-tab="offline"]');
    const onlineContent = document.getElementById('online');
    const offlineContent = document.getElementById('offline');
    if (!onlineTabBtn || !offlineTabBtn || !onlineContent || !offlineContent) return;

    // Remove active from all
    onlineTabBtn.classList.remove('active');
    offlineTabBtn.classList.remove('active');
    onlineContent.style.display = 'none';
    offlineContent.style.display = 'none';

    if (window.location.hash === '#offline') {
        offlineTabBtn.classList.add('active');
        offlineContent.style.display = 'block';
    } else {
        onlineTabBtn.classList.add('active');
        onlineContent.style.display = 'block';
    }
}

document.addEventListener('DOMContentLoaded', () => {
    if (window.location.pathname.includes('services.html')) {
        activateServicesTabFromHash();
        // Also handle tab button clicks
        document.querySelectorAll('.tab-btn').forEach(btn => {
            btn.addEventListener('click', function() {
                document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
                this.classList.add('active');
                document.getElementById('online').style.display = this.dataset.tab === 'online' ? 'block' : 'none';
                document.getElementById('offline').style.display = this.dataset.tab === 'offline' ? 'block' : 'none';
            });
        });
        // Listen for hash changes
        window.addEventListener('hashchange', activateServicesTabFromHash);
        // Listen for clicks on the dropdown links to #online and #offline
        document.querySelectorAll('a[href="#online"], a[href="#offline"]').forEach(link => {
            link.addEventListener('click', function(e) {
                e.preventDefault();
                const hash = this.getAttribute('href');
                if (window.location.hash !== hash) {
                    window.location.hash = hash;
                } else {
                    // If hash is already set, update it without reloading
                    if (history.replaceState) {
                        history.replaceState(null, null, hash);
                    } else {
                        window.location.hash = hash;
                    }
                }
                activateServicesTabFromHash();
            });
        });
    }
});

// === Red Cursor Dot & Outline (No Rainbow) ===
(function() {
    // Create cursor elements
    const cursorDot = document.createElement('div');
    cursorDot.className = 'cursor-dot';
    document.body.appendChild(cursorDot);

    const cursorOutline = document.createElement('div');
    cursorOutline.className = 'cursor-outline';
    document.body.appendChild(cursorOutline);

    let mouseX = 0, mouseY = 0;
    let dotX = 0, dotY = 0;
    let outlineX = 0, outlineY = 0;

    window.addEventListener('mousemove', e => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });

    // Handle hover effects for interactive elements
    function addHoverListeners() {
        const hoverEls = document.querySelectorAll('a, button, .service-card, .spec-item, .faq-question, .opening-card, .apply-now-btn');
        hoverEls.forEach(el => {
            el.addEventListener('mouseenter', () => {
                cursorOutline.classList.add('hover');
            });
            el.addEventListener('mouseleave', () => {
                cursorOutline.classList.remove('hover');
            });
        });
    }
    addHoverListeners();
    // For dynamically added elements
    const observer = new MutationObserver(addHoverListeners);
    observer.observe(document.body, { childList: true, subtree: true });

    function animateCursor() {
        // Animate dot with lerp for smoothness
        dotX += (mouseX - dotX) * 0.7;
        dotY += (mouseY - dotY) * 0.7;
        cursorDot.style.left = dotX + 'px';
        cursorDot.style.top = dotY + 'px';

        // Animate outline with a slower lerp for a trailing effect
        outlineX += (mouseX - outlineX) * 0.2;
        outlineY += (mouseY - outlineY) * 0.2;
        cursorOutline.style.left = outlineX + 'px';
        cursorOutline.style.top = outlineY + 'px';

        requestAnimationFrame(animateCursor);
    }
    animateCursor();

    // Hide on mobile
    function checkMobile() {
        if (window.innerWidth < 700) {
            cursorDot.style.display = 'none';
            cursorOutline.style.display = 'none';
        } else {
            cursorDot.style.display = '';
            cursorOutline.style.display = '';
        }
    }
    window.addEventListener('resize', checkMobile);
    checkMobile();
})();