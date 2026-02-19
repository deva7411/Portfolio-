// === PORTFOLIO JAVASCRIPT - DEEVEN V M ===

// Initialize GSAP ScrollTrigger
gsap.registerPlugin(ScrollTrigger);

// === CURSOR GLOW EFFECT ===
const cursorGlow = document.getElementById('cursorGlow');
document.addEventListener('mousemove', (e) => {
    cursorGlow.style.left = e.clientX + 'px';
    cursorGlow.style.top = e.clientY + 'px';
});





// === NAVIGATION ===
const navbar = document.getElementById('navbar');
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');

// Mobile menu toggle
navToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    navToggle.classList.toggle('active');
});

// Navbar scroll effect
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.style.background = 'rgba(10, 10, 15, 0.95)';
        navbar.style.padding = '0.75rem 2rem';
    } else {
        navbar.style.background = 'rgba(10, 10, 15, 0.8)';
        navbar.style.padding = '1rem 2rem';
    }
});

// Active nav link on scroll
const sections = document.querySelectorAll('section');
const navLinksAll = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 200;
        if (window.scrollY >= sectionTop) {
            current = section.getAttribute('id');
        }
    });
    navLinksAll.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').includes(current)) {
            link.classList.add('active');
        }
    });
});

// Close mobile menu when clicking a link
navLinksAll.forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        navToggle.classList.remove('active');
    });
});

// === TYPING EFFECT ===
const typedText = document.getElementById('typedText');
const phrases = [
    'Full-Stack Developer',
    'Python Developer',
    'Web Developer',
    'Problem Solver'
];
let phraseIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeEffect() {
    const currentPhrase = phrases[phraseIndex];
    if (isDeleting) {
        typedText.textContent = currentPhrase.substring(0, charIndex - 1);
        charIndex--;
    } else {
        typedText.textContent = currentPhrase.substring(0, charIndex + 1);
        charIndex++;
    }
    let typeSpeed = isDeleting ? 50 : 100;
    if (!isDeleting && charIndex === currentPhrase.length) {
        typeSpeed = 2000;
        isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
        typeSpeed = 500;
    }
    setTimeout(typeEffect, typeSpeed);
}
typeEffect();

// === THREE.JS 3D BACKGROUND - DISABLED AS PER REQUEST ===
/*
const canvas = document.getElementById('bgCanvas');
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

// Create floating particles - more particles for impressive effect
const particlesGeometry = new THREE.BufferGeometry();
const particlesCount = 3000;
const posArray = new Float32Array(particlesCount * 3);
const colorsArray = new Float32Array(particlesCount * 3);

for (let i = 0; i < particlesCount * 3; i++) {
    posArray[i] = (Math.random() - 0.5) * 60;
}
for (let i = 0; i < particlesCount; i++) {
    const i3 = i * 3;
    // Bright blue and purple colors
    const colorChoice = Math.random();
    if (colorChoice < 0.5) {
        // Cyan/Blue
        colorsArray[i3] = 0;
        colorsArray[i3 + 1] = 0.8 + Math.random() * 0.2;
        colorsArray[i3 + 2] = 1;
    } else {
        // Purple/Magenta
        colorsArray[i3] = 0.6 + Math.random() * 0.4;
        colorsArray[i3 + 1] = 0.2 + Math.random() * 0.3;
        colorsArray[i3 + 2] = 1;
    }
}

particlesGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
particlesGeometry.setAttribute('color', new THREE.BufferAttribute(colorsArray, 3));

const particlesMaterial = new THREE.PointsMaterial({
    size: 0.08,
    vertexColors: true,
    transparent: true,
    opacity: 0.9,
    blending: THREE.AdditiveBlending,
    sizeAttenuation: true
});

const particlesMesh = new THREE.Points(particlesGeometry, particlesMaterial);
scene.add(particlesMesh);

// Create floating geometric shapes - bigger and more visible
const shapes = [];
const shapeGeometries = [
    new THREE.IcosahedronGeometry(0.8, 0),
    new THREE.OctahedronGeometry(0.7, 0),
    new THREE.TetrahedronGeometry(0.8, 0),
    new THREE.TorusGeometry(0.5, 0.15, 8, 24),
    new THREE.BoxGeometry(0.6, 0.6, 0.6),
    new THREE.DodecahedronGeometry(0.6, 0),
    new THREE.TorusKnotGeometry(0.4, 0.1, 64, 8)
];

// Create 30 shapes for more visual impact
for (let i = 0; i < 30; i++) {
    const geometry = shapeGeometries[Math.floor(Math.random() * shapeGeometries.length)];
    const hue = 0.55 + Math.random() * 0.2; // Blue to purple range
    const material = new THREE.MeshBasicMaterial({
        color: new THREE.Color().setHSL(hue, 0.9, 0.6),
        wireframe: true,
        transparent: true,
        opacity: 0.4
    });
    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.set(
        (Math.random() - 0.5) * 40,
        (Math.random() - 0.5) * 40,
        (Math.random() - 0.5) * 25
    );
    mesh.rotation.set(Math.random() * Math.PI, Math.random() * Math.PI, 0);
    mesh.userData = {
        rotationSpeed: (Math.random() - 0.5) * 0.015,
        floatSpeed: Math.random() * 0.008 + 0.003,
        floatOffset: Math.random() * Math.PI * 2,
        originalY: mesh.position.y
    };
    shapes.push(mesh);
    scene.add(mesh);
}

// Add some glowing spheres for extra effect
for (let i = 0; i < 10; i++) {
    const glowGeometry = new THREE.SphereGeometry(0.15 + Math.random() * 0.2, 16, 16);
    const glowMaterial = new THREE.MeshBasicMaterial({
        color: Math.random() > 0.5 ? 0x00d4ff : 0xa855f7,
        transparent: true,
        opacity: 0.6
    });
    const glowSphere = new THREE.Mesh(glowGeometry, glowMaterial);
    glowSphere.position.set(
        (Math.random() - 0.5) * 35,
        (Math.random() - 0.5) * 35,
        (Math.random() - 0.5) * 20
    );
    glowSphere.userData = {
        pulseSpeed: Math.random() * 2 + 1,
        pulseOffset: Math.random() * Math.PI * 2
    };
    shapes.push(glowSphere);
    scene.add(glowSphere);
}

camera.position.z = 20;

// Mouse movement effect
let mouseX = 0;
let mouseY = 0;
document.addEventListener('mousemove', (e) => {
    mouseX = (e.clientX / window.innerWidth) * 2 - 1;
    mouseY = -(e.clientY / window.innerHeight) * 2 + 1;
});

// Animation loop
let time = 0;
function animate() {
    requestAnimationFrame(animate);
    time += 0.01;

    // Rotate particles - slightly faster for more dynamic feel
    particlesMesh.rotation.y += 0.001;
    particlesMesh.rotation.x += 0.0003;

    // Animate shapes with floating and rotation
    shapes.forEach((shape, i) => {
        if (shape.userData.rotationSpeed !== undefined) {
            shape.rotation.x += shape.userData.rotationSpeed;
            shape.rotation.y += shape.userData.rotationSpeed * 0.7;
        }
        if (shape.userData.floatOffset !== undefined) {
            shape.position.y += Math.sin(time * 1.5 + shape.userData.floatOffset) * 0.008;
        }
        // Pulse effect for glow spheres
        if (shape.userData.pulseSpeed !== undefined) {
            const scale = 1 + Math.sin(time * shape.userData.pulseSpeed + shape.userData.pulseOffset) * 0.3;
            shape.scale.setScalar(scale);
        }
    });

    // Camera follows mouse slightly
    camera.position.x += (mouseX * 2 - camera.position.x) * 0.02;
    camera.position.y += (mouseY * 2 - camera.position.y) * 0.02;
    camera.lookAt(scene.position);

    renderer.render(scene, camera);
}
animate();
*/

// Resize handler updated
window.addEventListener('resize', () => {
    // Only update hero if it exists
    if (typeof heroCamera !== 'undefined' && typeof heroRenderer !== 'undefined') {
        heroSize = getHeroSize();
        heroRenderer.setSize(heroSize, heroSize);
    }
});

// === 3D HERO AVATAR ===
const heroContainer = document.getElementById('hero3d');
const heroScene = new THREE.Scene();
const heroCamera = new THREE.PerspectiveCamera(50, 1, 0.1, 100);
const heroRenderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });

// Responsive hero 3D size
function getHeroSize() {
    const width = window.innerWidth;
    if (width <= 360) return 150;
    if (width <= 480) return 180;
    if (width <= 767) return 220;
    if (width <= 991) return 250;
    if (width <= 1023) return 280;
    if (width <= 1199) return 350;
    return 400;
}

let heroSize = getHeroSize();
heroRenderer.setSize(heroSize, heroSize);
heroRenderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
heroContainer.appendChild(heroRenderer.domElement);

// Create developer avatar (abstract geometric figure)
const avatarGroup = new THREE.Group();

// Head - icosahedron
const headGeometry = new THREE.IcosahedronGeometry(1, 1);
const headMaterial = new THREE.MeshBasicMaterial({
    color: 0x00d4ff,
    wireframe: true,
    transparent: true,
    opacity: 0.8
});
const head = new THREE.Mesh(headGeometry, headMaterial);
head.position.y = 2;
avatarGroup.add(head);

// Body - octahedron
const bodyGeometry = new THREE.OctahedronGeometry(1.5, 0);
const bodyMaterial = new THREE.MeshBasicMaterial({
    color: 0xa855f7,
    wireframe: true,
    transparent: true,
    opacity: 0.6
});
const body = new THREE.Mesh(bodyGeometry, bodyMaterial);
body.position.y = 0;
body.scale.y = 1.5;
avatarGroup.add(body);

// Inner glow sphere
const glowGeometry = new THREE.SphereGeometry(0.8, 16, 16);
const glowMaterial = new THREE.MeshBasicMaterial({
    color: 0x00d4ff,
    transparent: true,
    opacity: 0.2
});
const glow = new THREE.Mesh(glowGeometry, glowMaterial);
glow.position.y = 1;
avatarGroup.add(glow);

// Orbiting rings
const ringGeometry = new THREE.TorusGeometry(2, 0.05, 8, 32);
const ringMaterial = new THREE.MeshBasicMaterial({
    color: 0x00d4ff,
    transparent: true,
    opacity: 0.5
});
const ring1 = new THREE.Mesh(ringGeometry, ringMaterial);
ring1.position.y = 1;
ring1.rotation.x = Math.PI / 3;
avatarGroup.add(ring1);

const ring2 = ring1.clone();
ring2.rotation.x = -Math.PI / 3;
ring2.rotation.z = Math.PI / 4;
ring2.material = new THREE.MeshBasicMaterial({
    color: 0xa855f7,
    transparent: true,
    opacity: 0.5
});
avatarGroup.add(ring2);

heroScene.add(avatarGroup);
heroCamera.position.z = 7;

// Hero animation
function animateHero() {
    requestAnimationFrame(animateHero);
    avatarGroup.rotation.y += 0.005;
    head.rotation.x += 0.01;
    head.rotation.z += 0.005;
    ring1.rotation.z += 0.02;
    ring2.rotation.z -= 0.015;
    glow.scale.setScalar(1 + Math.sin(time * 2) * 0.1);
    heroRenderer.render(heroScene, heroCamera);
}
animateHero();

// === GSAP ANIMATIONS ===

// Hero section animations
gsap.from('.hero-greeting', { opacity: 0, x: -50, duration: 1, delay: 0.3 });
gsap.from('.hero-title .title-line', { opacity: 0, y: 30, duration: 0.8, delay: 0.5 });
gsap.from('.hero-title .title-name', { opacity: 0, y: 30, duration: 0.8, delay: 0.7 });
gsap.from('.hero-subtitle', { opacity: 0, duration: 0.8, delay: 0.9 });
gsap.from('.hero-cta', { opacity: 0, y: 30, duration: 0.8, delay: 1.1 });
gsap.from('.hero-3d', { opacity: 0, scale: 0.8, duration: 1, delay: 0.5 });
gsap.from('.scroll-indicator', { opacity: 0, y: 20, duration: 0.8, delay: 1.5 });

// Section headers animation
gsap.utils.toArray('.section-header').forEach(header => {
    gsap.from(header, {
        scrollTrigger: {
            trigger: header,
            start: 'top 80%',
            toggleActions: 'play none none reverse'
        },
        opacity: 0,
        y: 50,
        duration: 0.8
    });
});

// Skill cards animation with 3D effect
gsap.utils.toArray('.skill-card').forEach((card, i) => {
    gsap.from(card, {
        scrollTrigger: {
            trigger: card,
            start: 'top 85%',
            toggleActions: 'play none none reverse'
        },
        opacity: 0,
        y: 60,
        rotationX: -15,
        duration: 0.6,
        delay: i * 0.1
    });

    // Animate skill level bars
    const levelBar = card.querySelector('.level-bar');
    if (levelBar) {
        const level = levelBar.dataset.level || 50;
        ScrollTrigger.create({
            trigger: card,
            start: 'top 80%',
            onEnter: () => {
                levelBar.style.width = level + '%';
            }
        });
    }
});

// Project cards animation
gsap.utils.toArray('.project-card').forEach((card, i) => {
    gsap.from(card, {
        scrollTrigger: {
            trigger: card,
            start: 'top 85%',
            toggleActions: 'play none none reverse'
        },
        opacity: 0,
        y: 80,
        scale: 0.9,
        duration: 0.7,
        delay: i * 0.15
    });
});

// About section animation
gsap.from('.about-visual', {
    scrollTrigger: {
        trigger: '.about',
        start: 'top 70%',
        toggleActions: 'play none none reverse'
    },
    opacity: 0,
    x: -100,
    duration: 1
});

gsap.from('.about-content', {
    scrollTrigger: {
        trigger: '.about',
        start: 'top 70%',
        toggleActions: 'play none none reverse'
    },
    opacity: 0,
    x: 100,
    duration: 1
});

// Stats counter animation
const stats = document.querySelectorAll('.stat-number');
stats.forEach(stat => {
    const target = parseInt(stat.dataset.count);
    ScrollTrigger.create({
        trigger: stat,
        start: 'top 85%',
        onEnter: () => {
            gsap.to(stat, {
                textContent: target,
                duration: 2,
                snap: { textContent: 1 },
                ease: 'power2.out'
            });
        }
    });
});

// Contact section animation
gsap.from('.contact-info', {
    scrollTrigger: {
        trigger: '.contact',
        start: 'top 70%',
        toggleActions: 'play none none reverse'
    },
    opacity: 0,
    x: -50,
    duration: 0.8
});

gsap.from('.contact-form', {
    scrollTrigger: {
        trigger: '.contact',
        start: 'top 70%',
        toggleActions: 'play none none reverse'
    },
    opacity: 0,
    x: 50,
    duration: 0.8
});

// Floating badges animation
gsap.utils.toArray('.badge').forEach((badge, i) => {
    gsap.to(badge, {
        y: -15,
        duration: 2 + i * 0.3,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut'
    });
});

// === CONTACT FORM ===
const contactForm = document.getElementById('contactForm');
contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const message = document.getElementById('message').value;

    // Create success animation
    const btn = contactForm.querySelector('button[type="submit"]');
    const originalText = btn.querySelector('.btn-text').textContent;
    btn.querySelector('.btn-text').textContent = 'Sending...';
    btn.style.background = 'linear-gradient(135deg, #10b981 0%, #059669 100%)';

    // Google Sheets Script URL (Keep this!)
    // TODO: Paste your Google Apps Script Web App URL here!
    const scriptURL = 'YOUR_GOOGLE_SCRIPT_URL_HERE';

    // WhatsApp Phone Number
    const phoneNumber = '917411340075';

    // 1. Prepare Google Sheet Data
    const formData = new FormData(contactForm);
    formData.append('timestamp', new Date().toISOString());

    // 2. Prepare WhatsApp Link
    const messageText = `*New Contact from Portfolio*\n\n*Name:* ${name}\n*Email:* ${email}\n*Message:* ${message}`;
    const encodedMessage = encodeURIComponent(messageText);
    const waUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;

    // 3. User Feedback & Execution
    btn.querySelector('.btn-text').textContent = 'Opening WhatsApp...';

    // Fire Google Sheet request in background (don't wait for it)
    fetch(scriptURL, { method: 'POST', body: formData })
        .catch(error => console.error('Error logging to sheet!', error.message));

    // Redirect to WhatsApp after a short delay
    setTimeout(() => {
        window.open(waUrl, '_blank');

        // Reset button
        btn.querySelector('.btn-text').textContent = 'Message Sent! ✓';
        setTimeout(() => {
            btn.querySelector('.btn-text').textContent = originalText;
            btn.style.background = '';
            contactForm.reset();
        }, 3000);
    }, 1000);

    console.log('Processed form: Sheet + WhatsApp');
});

// === 3D CARD TILT EFFECT (Desktop only) ===
const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
const isMobile = window.innerWidth <= 767;

if (!isTouchDevice && !isMobile) {
    document.querySelectorAll('.skill-card, .project-card').forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            const rotateX = (y - centerY) / 20;
            const rotateY = (centerX - x) / 20;

            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(10px)`;
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateZ(0)';
        });
    });
}

// === PARALLAX EFFECT ===
document.addEventListener('scroll', () => {
    if (window.innerWidth > 767) {
        const scrolled = window.scrollY;
        document.querySelectorAll('.section-header').forEach(header => {
            header.style.transform = `translateY(${scrolled * 0.03}px)`;
        });
    }
});

console.log('🚀 Portfolio loaded successfully!');
console.log('👨‍💻 Created for Deeven V M - Full-Stack Developer & Python Developer');
