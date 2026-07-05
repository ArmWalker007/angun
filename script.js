/* ==========================================================================
   CRIMSON DEVIL OF CREATIVITY - INTERACTIVE SCRIPT SHEET
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    
    // ==========================================================================
    // 1. CUSTOM INTERACTIVE CURSOR WITH LERP SMOOTHING
    // ==========================================================================
    const cursor = document.getElementById('custom-cursor');
    const aura = document.getElementById('custom-cursor-aura');
    
    let mouseX = 0, mouseY = 0; // Mouse actual coordinates
    let cursorX = 0, cursorY = 0; // Cursor render coordinates
    let auraX = 0, auraY = 0; // Aura render coordinates
    
    // Interpolation factor (0.1 means 10% movement per frame for organic delay)
    const cursorSpeed = 0.25;
    const auraSpeed = 0.08;
    
    let isMouseMoved = false;

    window.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        
        // Show cursor elements once mouse moves
        if (!isMouseMoved) {
            cursor.style.opacity = '1';
            aura.style.opacity = '1';
            isMouseMoved = true;
        }
    });

    function updateCursorPosition() {
        // Linear Interpolation (Lerp)
        cursorX += (mouseX - cursorX) * cursorSpeed;
        cursorY += (mouseY - cursorY) * cursorSpeed;
        
        auraX += (mouseX - auraX) * auraSpeed;
        auraY += (mouseY - auraY) * auraSpeed;
        
        cursor.style.left = `${cursorX}px`;
        cursor.style.top = `${cursorY}px`;
        
        aura.style.left = `${auraX}px`;
        aura.style.top = `${auraY}px`;
        
        requestAnimationFrame(updateCursorPosition);
    }
    updateCursorPosition();

    // Trigger cursor hovers
    const interactiveElements = document.querySelectorAll('a, button, input, textarea, .gallery-item-wrapper, .mobile-menu-toggle, .timeline-item');
    interactiveElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
            document.body.classList.add('cursor-hover');
        });
        el.addEventListener('mouseleave', () => {
            document.body.classList.remove('cursor-hover');
        });
    });


    // ==========================================================================
    // 2. CANVAS PARTICLE ENGINE (ROSE PETALS & EMBERS)
    // ==========================================================================
    const canvas = document.getElementById('bg-canvas');
    const ctx = canvas.getContext('2d');

    let canvasWidth = window.innerWidth;
    let canvasHeight = window.innerHeight;
    canvas.width = canvasWidth;
    canvas.height = canvasHeight;

    window.addEventListener('resize', () => {
        canvasWidth = window.innerWidth;
        canvasHeight = window.innerHeight;
        canvas.width = canvasWidth;
        canvas.height = canvasHeight;
    });

    const particles = [];
    const maxParticles = 90; // Balanced for aesthetics and performance

    // Particle Classes
    class Petal {
        constructor() {
            this.reset();
            // Start at random Y coordinates to avoid initial blank screen
            this.y = Math.random() * canvasHeight;
        }

        reset() {
            this.x = Math.random() * canvasWidth;
            this.y = -20;
            this.size = Math.random() * 12 + 8; // width
            this.length = this.size * (Math.random() * 0.4 + 1.2); // height
            this.speedY = Math.random() * 1.2 + 0.6;
            this.speedX = Math.random() * 0.8 - 0.4;
            this.rotation = Math.random() * 360;
            this.rotationSpeed = Math.random() * 1.5 - 0.75;
            this.swingFreq = Math.random() * 0.01 + 0.005;
            this.swingAmp = Math.random() * 20 + 10;
            this.swingOffset = Math.random() * 100;
            this.opacity = Math.random() * 0.4 + 0.45;
            // Mix of ruby red and dark charcoal petals
            this.colorType = Math.random() > 0.35 ? 'ruby' : 'dark';
        }

        update(tick) {
            this.y += this.speedY;
            // Apply horizontal swaying motion using a sine wave
            this.x += this.speedX + Math.sin(tick * this.swingFreq + this.swingOffset) * 0.4;
            this.rotation += this.rotationSpeed;

            // Recycle if particle exits viewport
            if (this.y > canvasHeight + 20 || this.x < -20 || this.x > canvasWidth + 20) {
                this.reset();
            }
        }

        draw() {
            ctx.save();
            ctx.translate(this.x, this.y);
            ctx.rotate((this.rotation * Math.PI) / 180);
            ctx.globalAlpha = this.opacity;

            // Build rose petal path
            ctx.beginPath();
            ctx.moveTo(0, -this.length / 2);
            // Left curve
            ctx.bezierCurveTo(-this.size, -this.length / 4, -this.size, this.length / 2, 0, this.length / 2);
            // Right curve
            ctx.bezierCurveTo(this.size, this.length / 2, this.size, -this.length / 4, 0, -this.length / 2);
            ctx.closePath();

            // Styling gradient
            const grad = ctx.createLinearGradient(0, -this.length / 2, 0, this.length / 2);
            if (this.colorType === 'ruby') {
                grad.addColorStop(0, '#C70039'); // Ruby red
                grad.addColorStop(1, '#58041c'); // Dark blood red
            } else {
                grad.addColorStop(0, '#1c1c1f'); // Charcoal
                grad.addColorStop(1, '#08080a'); // Dark black
            }
            
            ctx.fillStyle = grad;
            ctx.fill();

            // Accent glow/shine line on petal
            ctx.beginPath();
            ctx.moveTo(0, -this.length / 2);
            ctx.quadraticCurveTo(-this.size * 0.25, 0, 0, this.length * 0.4);
            ctx.strokeStyle = this.colorType === 'ruby' ? 'rgba(255, 30, 86, 0.25)' : 'rgba(212, 175, 55, 0.15)';
            ctx.lineWidth = 1;
            ctx.stroke();

            ctx.restore();
        }
    }

    class Ember {
        constructor() {
            this.reset();
            this.y = Math.random() * canvasHeight; // Spread initially
        }

        reset() {
            this.x = Math.random() * canvasWidth;
            this.y = canvasHeight + 10;
            this.size = Math.random() * 2.5 + 1.2;
            this.speedY = -(Math.random() * 1.5 + 0.5);
            this.speedX = Math.random() * 0.6 - 0.3;
            this.opacity = Math.random() * 0.5 + 0.35;
            this.maxLife = Math.random() * 200 + 100;
            this.life = this.maxLife;
        }

        update() {
            this.y += this.speedY;
            this.x += this.speedX;
            this.life--;

            // Fade out as it nears end of life
            this.opacity = (this.life / this.maxLife) * 0.8;

            if (this.y < -10 || this.x < -10 || this.x > canvasWidth + 10 || this.life <= 0) {
                this.reset();
            }
        }

        draw() {
            ctx.save();
            ctx.globalAlpha = this.opacity;
            ctx.shadowBlur = this.size * 4;
            ctx.shadowColor = '#FF1E56'; // Neon ruby glow
            
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fillStyle = '#ff3366'; // Glowing red core
            ctx.fill();
            ctx.restore();
        }
    }

    // Populate particles arrays
    for (let i = 0; i < maxParticles * 0.4; i++) {
        particles.push(new Petal());
    }
    for (let i = 0; i < maxParticles * 0.6; i++) {
        particles.push(new Ember());
    }

    // Loop
    let tickCount = 0;
    function animateParticles() {
        ctx.clearRect(0, 0, canvasWidth, canvasHeight);
        tickCount++;

        particles.forEach(p => {
            p.update(tickCount);
            p.draw();
        });

        requestAnimationFrame(animateParticles);
    }
    animateParticles();


    // ==========================================================================
    // 3. STICKY NAVBAR SCROLL ACTION & LINK HIGHLIGHTS
    // ==========================================================================
    const navbar = document.querySelector('.luxury-navbar');
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', () => {
        // Sticky navbar shrink
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        // Active link tracking on scroll
        let currentSectionId = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 150; // offset for nav height
            const sectionHeight = section.clientHeight;
            if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                currentSectionId = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSectionId}`) {
                link.classList.add('active');
            }
        });
    });


    // ==========================================================================
    // 4. MOBILE HAMBURGER MENU TOGGLE
    // ==========================================================================
    const menuToggle = document.querySelector('.mobile-menu-toggle');
    const navList = document.querySelector('.nav-links');

    if (menuToggle && navList) {
        menuToggle.addEventListener('click', () => {
            navList.classList.toggle('active');
            
            // Toggle hamburger icon state
            const icon = menuToggle.querySelector('i');
            if (navList.classList.contains('active')) {
                icon.className = 'fa-solid fa-xmark';
            } else {
                icon.className = 'fa-solid fa-bars';
            }
        });

        // Close mobile nav on link click
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navList.classList.remove('active');
                menuToggle.querySelector('i').className = 'fa-solid fa-bars';
            });
        });
    }


    // ==========================================================================
    // 5. REVEAL-ON-SCROLL ANIMATIONS (INTERSECTION OBSERVER)
    // ==========================================================================
    const revealElements = document.querySelectorAll('.scroll-reveal');
    
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target); // Trigger only once
            }
        });
    }, {
        threshold: 0.12, // Element is 12% visible to trigger
        rootMargin: '0px 0px -50px 0px' // Offset triggers slightly
    });

    revealElements.forEach(el => revealObserver.observe(el));


    // ==========================================================================
    // 6. PORTFOLIO GALLERY LIGHTBOX POPUP
    // ==========================================================================
    const galleryItems = document.querySelectorAll('.gallery-item-wrapper');
    const lightbox = document.getElementById('gallery-lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxTitle = document.getElementById('lightbox-title');
    const lightboxDesc = document.getElementById('lightbox-desc');
    const lightboxClose = document.querySelector('.lightbox-close');

    if (galleryItems.length > 0 && lightbox) {
        galleryItems.forEach(item => {
            item.addEventListener('click', () => {
                const src = item.getAttribute('data-src');
                const title = item.getAttribute('data-title');
                const desc = item.getAttribute('data-desc');

                lightboxImg.src = src;
                lightboxTitle.textContent = title;
                lightboxDesc.textContent = desc;

                lightbox.classList.add('active');
                document.body.style.overflow = 'hidden'; // Lock background scroll
            });
        });

        // Close action
        const closeLightbox = () => {
            lightbox.classList.remove('active');
            document.body.style.overflow = 'auto'; // Unlock background scroll
        };

        lightboxClose.addEventListener('click', closeLightbox);
        
        // Close on clicking outer dark space
        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox) {
                closeLightbox();
            }
        });

        // Escape key close listener
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && lightbox.classList.contains('active')) {
                closeLightbox();
            }
        });
    }


    // ==========================================================================
    // 7. INTERACTIVE 3D CARD TILT EFFECT (GALLERY & SKILLS)
    // ==========================================================================
    const tiltCards = document.querySelectorAll('.gallery-card, .skill-card, .feature-card, .about-card');
    
    // Tilt calculations
    tiltCards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const cardWidth = rect.width;
            const cardHeight = rect.height;
            
            // Mouse coordinates relative to card center
            const x = e.clientX - rect.left - (cardWidth / 2);
            const y = e.clientY - rect.top - (cardHeight / 2);
            
            // Normalize values (-1 to 1) and scale rotation degree limit
            const rotateX = -(y / (cardHeight / 2)) * 8; // limit 8 degrees tilt
            const rotateY = (x / (cardWidth / 2)) * 8;
            
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
            
            // Optional: Dynamic sheen light reflection shift
            const reflection = card.querySelector('.gallery-overlay, .gold-glow-line');
            if (reflection) {
                reflection.style.textShadow = `${-rotateY * 1.5}px ${rotateX * 1.5}px 10px rgba(255, 30, 86, 0.4)`;
            }
        });

        // Reset positions when mouse leaves card
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0)';
            
            const reflection = card.querySelector('.gallery-overlay, .gold-glow-line');
            if (reflection) {
                reflection.style.textShadow = '';
            }
        });
    });


    // ==========================================================================
    // 8. ANIMATE EMBERS BURST ON HERO SECTION HOVER
    // ==========================================================================
    const profileFrame = document.querySelector('.profile-image-frame');
    if (profileFrame) {
        profileFrame.addEventListener('mouseenter', () => {
            // Burst extra embers by spawning temporary particles in engine
            for (let i = 0; i < 15; i++) {
                const burstEmber = new Ember();
                // Spawn coordinates around profile center
                const frameRect = profileFrame.getBoundingClientRect();
                burstEmber.x = frameRect.left + (frameRect.width / 2) + (Math.random() * 100 - 50);
                burstEmber.y = frameRect.top + (frameRect.height / 2) + (Math.random() * 100 - 50);
                burstEmber.speedY = -(Math.random() * 2.5 + 1.5);
                burstEmber.speedX = Math.random() * 1.5 - 0.75;
                particles.push(burstEmber);
                
                // Trim after a delay to maintain max particle limits
                setTimeout(() => {
                    const idx = particles.indexOf(burstEmber);
                    if (idx > -1) particles.splice(idx, 1);
                }, 2000);
            }
        });
    }

});
