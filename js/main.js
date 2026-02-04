// ============================================
// BANARASI BHAUKAL - ENHANCED ANIMATIONS
// Three.js + GSAP + Anime.js
// ============================================

// --- Three.js Background Effect (Golden Particles) ---
function initThreeJS() {
    const container = document.getElementById('canvas-container');
    if (!container) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });

    renderer.setSize(window.innerWidth, window.innerHeight);
    container.appendChild(renderer.domElement);

    // Create multiple particle systems for depth
    const createParticles = (count, size, color, spread) => {
        const geometry = new THREE.BufferGeometry();
        const posArray = new Float32Array(count * 3);

        for (let i = 0; i < count * 3; i++) {
            posArray[i] = (Math.random() - 0.5) * spread;
        }

        geometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));

        const material = new THREE.PointsMaterial({
            size: size,
            color: color,
            transparent: true,
            opacity: 0.8,
            blending: THREE.AdditiveBlending
        });

        return new THREE.Points(geometry, material);
    };

    // Layer 1: Large gold particles
    const particles1 = createParticles(600, 0.025, 0xFFD700, 15);
    scene.add(particles1);

    // Layer 2: Small white sparkles
    const particles2 = createParticles(400, 0.01, 0xFFFFFF, 12);
    scene.add(particles2);

    // Layer 3: Deep orange accent
    const particles3 = createParticles(300, 0.015, 0xFF6B35, 10);
    scene.add(particles3);

    camera.position.z = 3;

    // Mouse Interaction
    let mouseX = 0;
    let mouseY = 0;
    let targetX = 0;
    let targetY = 0;

    document.addEventListener('mousemove', (event) => {
        mouseX = (event.clientX / window.innerWidth - 0.5) * 2;
        mouseY = (event.clientY / window.innerHeight - 0.5) * 2;
    });

    // Animation Loop
    const clock = new THREE.Clock();

    function animate() {
        requestAnimationFrame(animate);
        const elapsedTime = clock.getElapsedTime();

        // Smooth mouse following
        targetX += (mouseX - targetX) * 0.02;
        targetY += (mouseY - targetY) * 0.02;

        // Animate each layer differently
        particles1.rotation.y = elapsedTime * 0.02 + targetX * 0.3;
        particles1.rotation.x = elapsedTime * 0.01 + targetY * 0.3;

        particles2.rotation.y = elapsedTime * 0.03 - targetX * 0.2;
        particles2.rotation.x = elapsedTime * 0.02 - targetY * 0.2;

        particles3.rotation.y = elapsedTime * 0.04 + targetX * 0.4;
        particles3.rotation.z = elapsedTime * 0.01;

        renderer.render(scene, camera);
    }
    animate();

    // Resize
    window.addEventListener('resize', () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
    });
}

// --- GSAP Scroll Animations ---
function initGSAPAnimations() {
    gsap.registerPlugin(ScrollTrigger);
    document.body.classList.add('js-loaded');

    // ========== HERO ANIMATIONS ==========
    const heroTimeline = gsap.timeline({ delay: 0.2 });

    heroTimeline
        .from('.hero-title', {
            duration: 1.8,
            y: 120,
            opacity: 0,
            ease: 'expo.out',
            onStart: () => {
                // Split text animation effect
                const title = document.querySelector('.hero-title');
                if (title) {
                    gsap.fromTo(title,
                        { filter: 'blur(20px)' },
                        { filter: 'blur(0px)', duration: 1.5, ease: 'power2.out' }
                    );
                }
            }
        })
        .from('.hero-subtitle', {
            duration: 1.5,
            y: 60,
            opacity: 0,
            ease: 'power3.out'
        }, '-=1')
        .to('.hero-title', {
            textShadow: '0 0 40px rgba(255, 215, 0, 0.5)',
            duration: 2,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut'
        });

    // Hero parallax on scroll
    gsap.to('.hero-content', {
        scrollTrigger: {
            trigger: '.hero',
            start: 'top top',
            end: 'bottom top',
            scrub: 1
        },
        y: 150,
        opacity: 0,
        ease: 'none'
    });

    // ========== SECTION REVEAL ANIMATIONS ==========

    // Section titles with line animation
    gsap.utils.toArray('.section-title').forEach(title => {
        gsap.fromTo(title,
            { y: 80, opacity: 0, clipPath: 'inset(100% 0% 0% 0%)' },
            {
                scrollTrigger: {
                    trigger: title,
                    start: 'top 85%',
                },
                y: 0,
                opacity: 1,
                clipPath: 'inset(0% 0% 0% 0%)',
                duration: 1.2,
                ease: 'power4.out'
            }
        );
    });

    // Feature Section - Split reveal
    gsap.fromTo('.feature-image-wrapper',
        { x: -150, opacity: 0, rotation: -5 },
        {
            scrollTrigger: {
                trigger: '.feature-section',
                start: 'top 70%',
            },
            x: 0,
            opacity: 1,
            rotation: 0,
            duration: 1.5,
            ease: 'power3.out'
        }
    );

    gsap.fromTo('.feature-text',
        { x: 150, opacity: 0 },
        {
            scrollTrigger: {
                trigger: '.feature-section',
                start: 'top 70%',
            },
            x: 0,
            opacity: 1,
            duration: 1.5,
            ease: 'power3.out',
            delay: 0.2
        }
    );

    // Text paragraphs fade in
    gsap.fromTo('.text-block',
        { y: 30, opacity: 0 },
        {
            scrollTrigger: {
                trigger: '.text-block',
                start: 'top 85%',
            },
            y: 0,
            opacity: 1,
            duration: 1,
            ease: 'power2.out',
            delay: 0.3
        }
    );

    // ========== CARDS ANIMATIONS ==========
    const cards = gsap.utils.toArray('.card');
    cards.forEach((card, i) => {
        gsap.fromTo(card,
            { y: 100, opacity: 0, rotationX: 15 },
            {
                scrollTrigger: {
                    trigger: '.cards-section',
                    start: 'top 75%',
                },
                y: 0,
                opacity: 1,
                rotationX: 0,
                duration: 1,
                delay: i * 0.15,
                ease: 'back.out(1.2)'
            }
        );
    });

    // ========== TEMPLES ANIMATIONS ==========
    const temples = gsap.utils.toArray('.temple-item');
    temples.forEach((temple, i) => {
        gsap.fromTo(temple,
            { scale: 0.5, opacity: 0, rotation: -10 },
            {
                scrollTrigger: {
                    trigger: '.temples-grid',
                    start: 'top 80%',
                },
                scale: 1,
                opacity: 1,
                rotation: 0,
                duration: 0.8,
                delay: i * 0.1,
                ease: 'elastic.out(1, 0.5)'
            }
        );
    });

    // Circle images continuous float
    gsap.utils.toArray('.circle-image').forEach((circle, i) => {
        gsap.to(circle, {
            y: -10 + (i * 2),
            duration: 2 + (i * 0.2),
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut',
            delay: i * 0.1
        });
    });

    // ========== DETAIL BANNER PARALLAX ==========
    gsap.to('.detail-banner img', {
        scrollTrigger: {
            trigger: '.detail-banner',
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1.5
        },
        y: 150,
        scale: 1.1,
        ease: 'none'
    });

    // Detail title zoom effect
    gsap.fromTo('.detail-title',
        { scale: 1.5, opacity: 0 },
        {
            scrollTrigger: {
                trigger: '.detail-banner',
                start: 'top 60%',
            },
            scale: 1,
            opacity: 1,
            duration: 1.5,
            ease: 'power3.out'
        }
    );

    // ========== GALLERY ANIMATIONS ==========
    const galleryItems = gsap.utils.toArray('.gallery-item');
    galleryItems.forEach((item, i) => {
        gsap.fromTo(item,
            { y: 80, opacity: 0, scale: 0.9 },
            {
                scrollTrigger: {
                    trigger: '.gallery-grid',
                    start: 'top 80%',
                },
                y: 0,
                opacity: 1,
                scale: 1,
                duration: 0.8,
                delay: i * 0.08,
                ease: 'power2.out'
            }
        );
    });

    // Gallery parallax on scroll
    galleryItems.forEach((item, i) => {
        gsap.to(item, {
            scrollTrigger: {
                trigger: '.gallery-section',
                start: 'top bottom',
                end: 'bottom top',
                scrub: 2
            },
            y: (i % 2 === 0) ? -30 : 30,
            ease: 'none'
        });
    });

    // ========== TEAM ANIMATIONS ==========
    const teamCards = gsap.utils.toArray('.team-card');
    teamCards.forEach((card, i) => {
        gsap.fromTo(card,
            { y: 100, opacity: 0 },
            {
                scrollTrigger: {
                    trigger: '.team-grid',
                    start: 'top 80%',
                },
                y: 0,
                opacity: 1,
                duration: 1,
                delay: i * 0.15,
                ease: 'power3.out'
            }
        );
    });

    // ========== CONTACT SECTION ==========
    gsap.fromTo('.contact-title',
        { x: -100, opacity: 0 },
        {
            scrollTrigger: {
                trigger: '.contact-section',
                start: 'top 70%',
            },
            x: 0,
            opacity: 1,
            duration: 1.2,
            ease: 'power3.out'
        }
    );

    gsap.fromTo('.contact-form-wrapper',
        { x: 100, opacity: 0, rotationY: 15 },
        {
            scrollTrigger: {
                trigger: '.contact-section',
                start: 'top 70%',
            },
            x: 0,
            opacity: 1,
            rotationY: 0,
            duration: 1.2,
            ease: 'power3.out',
            delay: 0.2
        }
    );

    // ========== FOOTER ==========
    gsap.fromTo('.footer-item',
        { y: 50, opacity: 0 },
        {
            scrollTrigger: {
                trigger: '.footer',
                start: 'top 90%',
            },
            y: 0,
            opacity: 1,
            duration: 0.8,
            stagger: 0.15,
            ease: 'power2.out'
        }
    );

    // ========== HEADER SCROLL EFFECT ==========
    ScrollTrigger.create({
        start: 'top -100',
        end: 99999,
        onUpdate: (self) => {
            const header = document.querySelector('.header');
            if (self.direction === 1 && self.scroll() > 200) {
                gsap.to(header, { y: -100, duration: 0.3 });
            } else {
                gsap.to(header, {
                    y: 0,
                    duration: 0.3,
                    background: self.scroll() > 50 ? 'rgba(255,255,255,0.98)' : 'rgba(255,255,255,0.95)'
                });
            }
        }
    });
}

// --- Anime.js Interactive Effects ---
function initAnimeEffects() {

    // ========== NAV LINK HOVER EFFECTS ==========
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('mouseenter', () => {
            anime({
                targets: link,
                scale: 1.1,
                color: '#A52A2A',
                duration: 300,
                easing: 'easeOutElastic(1, .5)'
            });
        });
        link.addEventListener('mouseleave', () => {
            anime({
                targets: link,
                scale: 1,
                color: '#000000',
                duration: 300,
                easing: 'easeOutQuad'
            });
        });
    });

    // ========== CARD HOVER - 3D TILT EFFECT ==========
    const cards = document.querySelectorAll('.card');
    cards.forEach(card => {
        card.addEventListener('mouseenter', (e) => {
            anime({
                targets: card,
                scale: 1.05,
                boxShadow: '0 25px 50px rgba(0,0,0,0.25)',
                duration: 400,
                easing: 'easeOutQuad'
            });
        });

        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            const rotateX = (y - centerY) / 10;
            const rotateY = (centerX - x) / 10;

            anime({
                targets: card,
                rotateX: rotateX,
                rotateY: rotateY,
                duration: 100,
                easing: 'linear'
            });
        });

        card.addEventListener('mouseleave', () => {
            anime({
                targets: card,
                scale: 1,
                rotateX: 0,
                rotateY: 0,
                boxShadow: '0 5px 15px rgba(0,0,0,0.05)',
                duration: 500,
                easing: 'easeOutElastic(1, .5)'
            });
        });
    });

    // ========== TEMPLE CIRCLE HOVER ==========
    const circleImages = document.querySelectorAll('.circle-image');
    circleImages.forEach(circle => {
        circle.addEventListener('mouseenter', () => {
            anime({
                targets: circle,
                scale: 1.15,
                borderColor: '#FF6B35',
                boxShadow: '0 15px 40px rgba(255,107,53,0.4)',
                duration: 400,
                easing: 'easeOutBack'
            });
            anime({
                targets: circle.querySelector('img'),
                scale: 1.2,
                duration: 600,
                easing: 'easeOutQuad'
            });
        });
        circle.addEventListener('mouseleave', () => {
            anime({
                targets: circle,
                scale: 1,
                borderColor: '#FFD700',
                boxShadow: '0 4px 15px rgba(0,0,0,0.15)',
                duration: 400,
                easing: 'easeOutQuad'
            });
            anime({
                targets: circle.querySelector('img'),
                scale: 1,
                duration: 400,
                easing: 'easeOutQuad'
            });
        });
    });

    // ========== GALLERY IMAGE HOVER ==========
    const galleryItems = document.querySelectorAll('.gallery-item');
    galleryItems.forEach(item => {
        item.addEventListener('mouseenter', () => {
            anime({
                targets: item,
                scale: 1.08,
                zIndex: 10,
                duration: 400,
                easing: 'easeOutQuad'
            });
            anime({
                targets: item.querySelector('img'),
                filter: 'grayscale(0%) brightness(1.1)',
                scale: 1.15,
                duration: 600,
                easing: 'easeOutQuad'
            });
        });
        item.addEventListener('mouseleave', () => {
            anime({
                targets: item,
                scale: 1,
                zIndex: 1,
                duration: 400,
                easing: 'easeOutQuad'
            });
            anime({
                targets: item.querySelector('img'),
                filter: 'grayscale(50%) brightness(1)',
                scale: 1,
                duration: 400,
                easing: 'easeOutQuad'
            });
        });
    });

    // ========== TEAM CARD HOVER ==========
    const teamCards = document.querySelectorAll('.team-card');
    teamCards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            anime({
                targets: card,
                translateY: -15,
                duration: 400,
                easing: 'easeOutQuad'
            });
            anime({
                targets: card.querySelector('.team-photo img'),
                filter: 'grayscale(0%)',
                scale: 1.05,
                duration: 500,
                easing: 'easeOutQuad'
            });
            anime({
                targets: card.querySelector('.team-role'),
                color: '#FF6B35',
                duration: 300
            });
        });
        card.addEventListener('mouseleave', () => {
            anime({
                targets: card,
                translateY: 0,
                duration: 400,
                easing: 'easeOutQuad'
            });
            anime({
                targets: card.querySelector('.team-photo img'),
                filter: 'grayscale(100%)',
                scale: 1,
                duration: 400,
                easing: 'easeOutQuad'
            });
            anime({
                targets: card.querySelector('.team-role'),
                color: '#2E3192',
                duration: 300
            });
        });
    });

    // ========== BUTTON EFFECTS ==========
    const sendBtn = document.querySelector('.btn-send');
    if (sendBtn) {
        sendBtn.addEventListener('mouseenter', () => {
            anime({
                targets: sendBtn,
                scale: 1.05,
                backgroundColor: '#e55a2a',
                boxShadow: '0 10px 30px rgba(255,107,53,0.4)',
                duration: 300,
                easing: 'easeOutQuad'
            });
        });
        sendBtn.addEventListener('mouseleave', () => {
            anime({
                targets: sendBtn,
                scale: 1,
                backgroundColor: '#ff6b35',
                boxShadow: '0 0 0 rgba(0,0,0,0)',
                duration: 300,
                easing: 'easeOutQuad'
            });
        });
    }

    // ========== LOGO BREATHING ANIMATION ==========
    const logo = document.querySelector('.logo-img');
    if (logo) {
        anime({
            targets: logo,
            scale: [1, 1.03, 1],
            duration: 4000,
            easing: 'easeInOutSine',
            loop: true
        });
    }

    // ========== FLOATING ANIMATION FOR DECORATIVE ELEMENTS ==========
    anime({
        targets: '.feature-image-wrapper::before',
        translateY: [-5, 5],
        duration: 3000,
        easing: 'easeInOutSine',
        direction: 'alternate',
        loop: true
    });

    // ========== FORM INPUT FOCUS EFFECTS ==========
    const formInputs = document.querySelectorAll('.contact-form input, .contact-form textarea');
    formInputs.forEach(input => {
        input.addEventListener('focus', () => {
            anime({
                targets: input,
                borderBottomColor: '#FFD700',
                backgroundColor: 'rgba(255,215,0,0.05)',
                duration: 300,
                easing: 'easeOutQuad'
            });
        });
        input.addEventListener('blur', () => {
            anime({
                targets: input,
                borderBottomColor: '#444',
                backgroundColor: 'transparent',
                duration: 300,
                easing: 'easeOutQuad'
            });
        });
    });
}

// --- Smooth Scrolling with GSAP ---
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                gsap.to(window, {
                    duration: 1.2,
                    scrollTo: { y: targetElement, offsetY: 80 },
                    ease: 'power3.inOut'
                });
            }
        });
    });
}

// --- Custom Cursor (Optional Enhancement) ---
function initCustomCursor() {
    const cursor = document.createElement('div');
    cursor.className = 'custom-cursor';
    document.body.appendChild(cursor);

    const cursorDot = document.createElement('div');
    cursorDot.className = 'cursor-dot';
    document.body.appendChild(cursorDot);

    document.addEventListener('mousemove', (e) => {
        gsap.to(cursor, {
            x: e.clientX,
            y: e.clientY,
            duration: 0.5,
            ease: 'power2.out'
        });
        gsap.to(cursorDot, {
            x: e.clientX,
            y: e.clientY,
            duration: 0.1
        });
    });

    // Hover effects on interactive elements
    const interactives = document.querySelectorAll('a, button, .card, .circle-image, .gallery-item');
    interactives.forEach(el => {
        el.addEventListener('mouseenter', () => {
            gsap.to(cursor, { scale: 2, opacity: 0.5 });
        });
        el.addEventListener('mouseleave', () => {
            gsap.to(cursor, { scale: 1, opacity: 1 });
        });
    });
}

function initShlokaTypewriter() {
    const shlokaContainer = document.getElementById('hero-shloka');
    if (!shlokaContainer) return;

    const line1 = "काश्यां हि काशते काशी सर्वप्रकाशिका।";
    const line2 = "सा काशी विदिता येन तेन प्राप्ता ही काशिका॥";

    let currentText = '';
    const speed = 100; // Typing speed in ms
    const delayBetweenLines = 500;
    const readingDelay = 3000; // Time to read before restarting
    const initialDelay = 1000; // Initial delay before starting

    const startTypingCycle = () => {
        currentText = '';
        shlokaContainer.innerHTML = '';

        const typeLine = (text, callback) => {
            let i = 0;
            function typeChar() {
                if (i < text.length) {
                    currentText += text.charAt(i);
                    shlokaContainer.innerHTML = currentText.replace(/\n/g, '<br>');
                    i++;
                    setTimeout(typeChar, speed + (Math.random() * 50));
                } else if (callback) {
                    setTimeout(callback, delayBetweenLines);
                }
            }
            typeChar();
        };

        typeLine(line1, () => {
            currentText += '\n';
            typeLine(line2, () => {
                // Wait for reading delay then restart
                setTimeout(startTypingCycle, readingDelay);
            });
        });
    };

    setTimeout(startTypingCycle, initialDelay);
}


// --- Initialize Everything ---
window.addEventListener('load', () => {
    initThreeJS();
    initGSAPAnimations();
    initAnimeEffects();
    initSmoothScroll();
    initShlokaTypewriter();
    // initCustomCursor(); // Uncomment for custom cursor
});
