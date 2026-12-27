// ==================== GSAP ANIMATIONS ====================
gsap.registerPlugin(ScrollTrigger, TextPlugin);

// --- PARTICLE SYSTEMS ---

function createParticles() {
    const container = document.body;
    const particleCount = 30;

    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.classList.add('particle');

        const size = Math.random() * 4 + 1;
        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;
        particle.style.background = '#d4af37';
        particle.style.borderRadius = '50%';
        particle.style.left = `${Math.random() * 100}vw`;
        particle.style.top = `${Math.random() * 100}vh`;

        container.appendChild(particle);

        gsap.to(particle, {
            y: -100 - Math.random() * 200,
            x: Math.random() * 50 - 25,
            opacity: Math.random() * 0.5 + 0.2,
            duration: Math.random() * 5 + 5,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
            delay: Math.random() * 5
        });
    }
}

function createPetals() {
    const container = document.body;
    const petalCount = 20;
    const petalSVG = "data:image/svg+xml;base64,PHN2ZyB2aWV3Qm94PSIwIDAgMzAgMzAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHBhdGggZD0iTTE1LDBDNSwxMCwwLDIwLDE1LDMwQzMwLDIwLDI1LDEwLDE1LDB6IiBmaWxsPSIjZmZjMGNiIiBvcGFjaXR5PSIwLjYiLz48L3N2Zz4=";

    for (let i = 0; i < petalCount; i++) {
        const petal = document.createElement('div');
        petal.classList.add('petal');
        petal.style.backgroundImage = `url('${petalSVG}')`;

        const size = Math.random() * 20 + 10;
        petal.style.width = `${size}px`;
        petal.style.height = `${size}px`;
        petal.style.left = `${Math.random() * 100}vw`;
        petal.style.top = `-50px`;

        container.appendChild(petal);

        // Add falling animation immediately when called
        gsap.to(petal, {
            y: '110vh',
            x: `+=${Math.random() * 100 - 50}`,
            rotation: Math.random() * 360 + 360,
            duration: Math.random() * 5 + 8, // Vary speed
            repeat: -1,
            ease: "none",
            delay: Math.random() * 5
        });
    }
}

// --- ENTRY SEQUENCE ---

const openBtn = document.getElementById('openBtn');
const curtainLayer = document.getElementById('curtainLayer');
const mainContent = document.getElementById('mainContent');
const audio = document.getElementById('weddingMusic');
const musicControl = document.getElementById('musicControl');
const musicIcon = document.getElementById('musicIcon');
let isPlaying = false;

// Intro Animation for Button
gsap.to(".entry-text", {
    y: 0,
    opacity: 1,
    stagger: 0.2,
    duration: 1,
    ease: "power3.out",
    delay: 0.5
});

// Open Interaction
openBtn.addEventListener('click', () => {
    // 1. Play Music
    audio.volume = 0.5;
    audio.play().then(() => {
        isPlaying = true;
        musicControl.classList.remove('hidden');
    }).catch(e => console.log("Audio play failed", e));

    // GSAP Timeline for Realistic Opening
    const openTl = gsap.timeline({
        onComplete: () => {
            curtainLayer.style.display = 'none';
        }
    });

    // A. Fade out button container
    openTl.to("#entryContent", { opacity: 0, duration: 0.5, ease: "power2.out" });

    // B. Ignite the glow
    openTl.to("#centerGlow", { opacity: 0.8, duration: 1, scale: 1.5 }, "<");

    // C. Realistic Curtain Pull (Skew + Scale + Move)
    // Left Curtain
    openTl.to(".curtain-left", {
        xPercent: -100,
        skewX: 10, // Simulate drag force
        scaleX: 0.9, // Fabric compression
        duration: 2.5,
        ease: "power4.inOut"
    }, "open");

    // Right Curtain
    openTl.to(".curtain-right", {
        xPercent: 100,
        skewX: -10, // Simulate drag force
        scaleX: 0.9,
        duration: 2.5,
        ease: "power4.inOut"
    }, "open");

    // D. Reveal Main Content (Blur Focus)
    openTl.to("#mainContent", {
        opacity: 1,
        filter: "blur(0px)",
        duration: 2.5,
        ease: "power2.out"
    }, "-=2.0");

    // E. Reset Curtain Props (optional, cleanup)
    openTl.set(".curtain-panel", { skewX: 0, scaleX: 1 });

    // Start ambient effects
    createParticles();
    createPetals();
    runHeroAnimations();
});

// Music Toggle
musicControl.addEventListener('click', () => {
    if (isPlaying) {
        audio.pause();
        musicIcon.classList.remove('fa-music');
        musicIcon.classList.add('fa-volume-mute');
        musicControl.classList.remove('animate-pulse');
    } else {
        audio.play();
        musicIcon.classList.add('fa-music');
        musicIcon.classList.remove('fa-volume-mute');
        musicControl.classList.add('animate-pulse');
    }
    isPlaying = !isPlaying;
});

// --- SCROLL ANIMATIONS ---

function runHeroAnimations() {
    // Hero Elements Reveal
    gsap.to(".gsap-hero-reveal", {
        y: 0,
        opacity: 1,
        stagger: 0.2,
        duration: 1.5,
        ease: "power3.out",
        delay: 0.5
    });

    // Parallax Background
    gsap.to(".parallax-bg", {
        scrollTrigger: {
            trigger: "body",
            start: "top top",
            end: "bottom top",
            scrub: true
        },
        y: 200,
        scale: 1
    });
}

// Rest of scroll animations
gsap.to(".section-title", {
    scrollTrigger: { trigger: ".section-title", start: "top 80%" },
    opacity: 1, y: 0, duration: 1
});

gsap.to(".couple-card", {
    scrollTrigger: { trigger: ".couple-card", start: "top 75%" },
    x: 0, opacity: 1, stagger: 0.3, duration: 1, ease: "back.out(1.7)"
});

ScrollTrigger.create({
    trigger: "#storyTypewriter",
    start: "top 80%",
    onEnter: () => {
        gsap.to("#storyTypewriter", {
            text: {
                value: "Love is not just about finding the right person, but creating the right relationship. It's not about how much love you have in the beginning but how much love you build until the end. We are starting our forever, and we want you to be part of it."
            },
            duration: 6,
            ease: "none"
        });
    }
});

gsap.from(".timeline-line", {
    scrollTrigger: {
        trigger: ".timeline-item",
        start: "top 70%",
        end: "bottom 20%",
        scrub: 1
    },
    scaleY: 0,
    transformOrigin: "top center",
    ease: "none"
});

gsap.utils.toArray(".timeline-item").forEach((item, i) => {
    gsap.from(item, {
        scrollTrigger: {
            trigger: item,
            start: "top 85%"
        },
        y: 50,
        opacity: 0,
        duration: 1,
        delay: i * 0.1
    });
});

gsap.utils.toArray(".venue-card").forEach((card) => {
    gsap.to(card, {
        scrollTrigger: { trigger: card, start: "top 85%" },
        y: 0, opacity: 1, duration: 1, ease: "power2.out"
    });
});

// --- GALLERY MODAL ---

const galleryImages = [
    "images/DSC_4014.JPG",
    "images/DSC_4045.JPG",
    "images/DSC_4075.JPG",
    "images/DSC_4085.JPG",
    "images/DSC_4096.JPG",
    "images/DSC_4224.JPG"
];

const openGalleryCard = document.getElementById('openGalleryCard');
const galleryModal = document.getElementById('galleryModal');
const galleryModalBox = document.getElementById('galleryModalBox');
const closeGalleryBtn = document.getElementById('closeGalleryBtn');
const prevGalleryBtn = document.getElementById('prevGalleryBtn');
const nextGalleryBtn = document.getElementById('nextGalleryBtn');
const galleryMainImg = document.getElementById('galleryMainImg');
const galleryCounter = document.getElementById('galleryCounter');
const galleryThumbs = document.getElementById('galleryThumbs');
let currentGalleryIndex = 0;

if (openGalleryCard && galleryModal) {
    gsap.to(".gallery-card", {
        scrollTrigger: { trigger: ".gallery-card", start: "top 85%" },
        y: 0,
        opacity: 1,
        duration: 1,
        ease: "power2.out"
    });

    // Build thumbnail buttons
    galleryImages.forEach((src, index) => {
        const thumb = document.createElement('img');
        thumb.src = src;
        thumb.alt = `Gallery thumbnail ${index + 1}`;
        thumb.className = "gallery-thumb w-14 h-14 object-cover rounded-lg border-2 border-transparent cursor-pointer";
        thumb.addEventListener('click', () => showGalleryImage(index));
        galleryThumbs.appendChild(thumb);
    });

    function showGalleryImage(index) {
        currentGalleryIndex = (index + galleryImages.length) % galleryImages.length;

        gsap.fromTo(
            galleryMainImg,
            { opacity: 0.3, scale: 0.96 },
            { opacity: 1, scale: 1, duration: 0.35, ease: "power2.out" }
        );

        galleryMainImg.src = galleryImages[currentGalleryIndex];
        galleryCounter.textContent = `${currentGalleryIndex + 1} / ${galleryImages.length}`;

        const thumbs = galleryThumbs.querySelectorAll('.gallery-thumb');
        thumbs.forEach((thumb, i) => {
            thumb.classList.toggle('active', i === currentGalleryIndex);
        });
    }

    function openGallery() {
        galleryModal.classList.remove('hidden');
        galleryModal.classList.add('flex');
        document.body.style.overflow = 'hidden';
        showGalleryImage(0);

        gsap.fromTo(
            galleryModal,
            { opacity: 0 },
            { opacity: 1, duration: 0.3, ease: "power2.out" }
        );
        gsap.fromTo(
            galleryModalBox,
            { scale: 0.9, y: 20, opacity: 0 },
            { scale: 1, y: 0, opacity: 1, duration: 0.4, ease: "back.out(1.4)" }
        );
    }

    function closeGallery() {
        gsap.to(galleryModal, {
            opacity: 0,
            duration: 0.25,
            ease: "power2.in",
            onComplete: () => {
                galleryModal.classList.add('hidden');
                galleryModal.classList.remove('flex');
                document.body.style.overflow = '';
            }
        });
    }

    openGalleryCard.addEventListener('click', openGallery);
    closeGalleryBtn.addEventListener('click', closeGallery);
    prevGalleryBtn.addEventListener('click', () => showGalleryImage(currentGalleryIndex - 1));
    nextGalleryBtn.addEventListener('click', () => showGalleryImage(currentGalleryIndex + 1));

    galleryModal.addEventListener('click', (e) => {
        if (e.target === galleryModal) {
            closeGallery();
        }
    });

    document.addEventListener('keydown', (e) => {
        if (galleryModal.classList.contains('hidden')) return;
        if (e.key === 'Escape') closeGallery();
        if (e.key === 'ArrowLeft') showGalleryImage(currentGalleryIndex - 1);
        if (e.key === 'ArrowRight') showGalleryImage(currentGalleryIndex + 1);
    });
}

// --- WEDDING COUNTDOWN ---

const daysEl = document.getElementById('countdownDays');
const hoursEl = document.getElementById('countdownHours');
const minsEl = document.getElementById('countdownMins');
const secsEl = document.getElementById('countdownSecs');

if (daysEl && hoursEl && minsEl && secsEl) {
    const weddingDate = new Date('2027-02-22T19:00:00+05:30').getTime();

    function updateCountdown() {
        const diff = weddingDate - Date.now();
        if (diff <= 0) {
            daysEl.textContent = '00';
            hoursEl.textContent = '00';
            minsEl.textContent = '00';
            secsEl.textContent = '00';
            return;
        }
        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
        const mins = Math.floor((diff / (1000 * 60)) % 60);
        const secs = Math.floor((diff / 1000) % 60);

        daysEl.textContent = String(days).padStart(2, '0');
        hoursEl.textContent = String(hours).padStart(2, '0');
        minsEl.textContent = String(mins).padStart(2, '0');
        secsEl.textContent = String(secs).padStart(2, '0');
    }

    updateCountdown();
    setInterval(updateCountdown, 1000);
}

// --- SMART MAP DIRECTIONS (APPLE MAPS ON iOS, GOOGLE MAPS ELSEWHERE) ---

const isIOS = /iPhone|iPad|iPod/i.test(navigator.userAgent) ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);

document.querySelectorAll('.map-direction-btn').forEach((btn) => {
    const lat = btn.dataset.lat;
    const lng = btn.dataset.lng;
    if (lat && lng && isIOS) {
        btn.href = `https://maps.apple.com/?daddr=${lat},${lng}`;
    }
});