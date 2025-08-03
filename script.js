// Loading Screen
window.addEventListener('load', function() {
    const loading = document.querySelector('.loading');
    setTimeout(() => {
        loading.classList.add('hidden');
    }, 2000);
});

// Intersection Observer untuk animasi scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate');
        }
    });
}, observerOptions);

// Sticker animations untuk halaman 1
function animateStickers() {
    const stickers = document.querySelectorAll('.sticker');
    stickers.forEach((sticker, index) => {
        setTimeout(() => {
            sticker.classList.add('visible');
        }, index * 200);
    });
}

// Amplop interaction untuk halaman 2
function initEnvelope() {
    const envelope = document.querySelector('.envelope-container');
    const greetingCard = document.querySelector('.greeting-card');
    
    if (envelope && greetingCard) {
        envelope.addEventListener('click', () => {
            greetingCard.classList.add('show');
            
            // Auto hide after 5 seconds
            setTimeout(() => {
                greetingCard.classList.remove('show');
            }, 5000);
        });
    }
}



// Create sparkle effect
function createSparkles(element) {
    for (let i = 0; i < 8; i++) {
        const sparkle = document.createElement('div');
        sparkle.className = 'sparkle';
        sparkle.style.cssText = `
            position: absolute;
            width: 4px;
            height: 4px;
            background: #FFD700;
            border-radius: 50%;
            pointer-events: none;
            z-index: 1000;
            animation: sparkleAnim 1s ease-out forwards;
        `;
        
        const rect = element.getBoundingClientRect();
        sparkle.style.left = rect.left + rect.width/2 + (Math.random() - 0.5) * 100 + 'px';
        sparkle.style.top = rect.top + rect.height/2 + (Math.random() - 0.5) * 100 + 'px';
        
        document.body.appendChild(sparkle);
        
        setTimeout(() => sparkle.remove(), 1000);
    }
}



// Photo stack untuk halaman 6
function initPhotoStack() {
    const photoStack = document.querySelector('.photo-stack');
    
    if (photoStack) {
        // Mulai animasi setelah 1 detik
        setTimeout(() => {
            photoStack.classList.add('animate');
        }, 1000);
    }
}

// Smooth scrolling
function initSmoothScroll() {
    const sections = document.querySelectorAll('.section');
    
    sections.forEach(section => {
        observer.observe(section);
    });
}

// Parallax effect untuk background
function initParallax() {
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const parallaxElements = document.querySelectorAll('.decoration');
        
        parallaxElements.forEach(element => {
            const speed = 0.5;
            element.style.transform = `translateY(${scrolled * speed}px)`;
        });
    });
}

// Music player (optional)
function initMusicPlayer() {
    const musicBtn = document.querySelector('.music-btn');
    const audio = document.querySelector('#bgMusic');
    
    if (musicBtn && audio) {
        // Set volume dan unmute
        audio.volume = 0.5;
        audio.muted = false;
        
        // Coba autoplay dengan delay untuk memastikan audio sudah siap
        setTimeout(() => {
            const playPromise = audio.play();
            
            if (playPromise !== undefined) {
                playPromise.then(() => {
                    // Autoplay berhasil
                    musicBtn.innerHTML = '🔇';
                    console.log('✅ Musik otomatis diputar!');
                }).catch(error => {
                    // Autoplay diblokir browser
                    console.log('⚠️ Autoplay diblokir, musik akan diputar saat tombol diklik');
                    musicBtn.innerHTML = '🔊';
                });
            }
        }, 1000);
        
        // Event listener untuk tombol musik
        musicBtn.addEventListener('click', () => {
            if (audio.paused) {
                audio.play().then(() => {
                    musicBtn.innerHTML = '🔇';
                    console.log('✅ Musik diputar manual!');
                }).catch(error => {
                    console.log('❌ Gagal memutar musik:', error);
                    alert('Gagal memutar musik. Pastikan file lagu-wanting.mp3 ada di folder yang sama.');
                });
            } else {
                audio.pause();
                musicBtn.innerHTML = '🔊';
                console.log('⏸️ Musik di-pause');
            }
        });
        
        // Event listener untuk memastikan musik loop
        audio.addEventListener('ended', () => {
            audio.currentTime = 0;
            audio.play().catch(error => {
                console.log('❌ Gagal loop musik:', error);
            });
        });
        
        // Event listener untuk error audio
        audio.addEventListener('error', (e) => {
            console.log('❌ Error audio:', e);
            alert('File musik tidak ditemukan. Pastikan file lagu-wanting.mp3 ada di folder yang sama dengan index.html');
        });
        
        // Event listener untuk ketika audio bisa diputar
        audio.addEventListener('canplay', () => {
            console.log('✅ Audio siap diputar');
        });
    } else {
        console.log('❌ Element audio atau tombol musik tidak ditemukan');
    }
}

// Confetti effect untuk special moments
function createConfetti() {
    const colors = ['#FF6B9D', '#4977CD', '#FF8E53', '#4CAF50', '#FFC107'];
    
    for (let i = 0; i < 50; i++) {
        const confetti = document.createElement('div');
        confetti.style.position = 'fixed';
        confetti.style.width = '10px';
        confetti.style.height = '10px';
        confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.left = Math.random() * 100 + 'vw';
        confetti.style.top = '-10px';
        confetti.style.borderRadius = '50%';
        confetti.style.pointerEvents = 'none';
        confetti.style.zIndex = '9999';
        
        document.body.appendChild(confetti);
        
        const animation = confetti.animate([
            { transform: 'translateY(0px) rotate(0deg)', opacity: 1 },
            { transform: `translateY(${window.innerHeight + 100}px) rotate(${Math.random() * 360}deg)`, opacity: 0 }
        ], {
            duration: Math.random() * 3000 + 2000,
            easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
        });
        
        animation.onfinish = () => {
            confetti.remove();
        };
    }
}

// Touch gestures untuk mobile (disabled for flexible scroll)
function initTouchGestures() {
    // Touch gestures disabled to allow natural scrolling
    console.log('Touch gestures disabled for flexible scrolling');
}

// Initialize all functions when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initSmoothScroll();
    initParallax();
    initEnvelope();
    initPhotoStack();
    initMusicPlayer();
    initTouchGestures();
    
    // Tambahkan event listener untuk user interaction yang memungkinkan autoplay
    let audioStarted = false;
    const audio = document.querySelector('#bgMusic');
    const musicBtn = document.querySelector('.music-btn');
    
    function startAudio() {
        if (!audioStarted && audio && audio.paused) {
            audio.play().then(() => {
                audioStarted = true;
                musicBtn.innerHTML = '🔇';
                console.log('✅ Musik dimulai setelah user interaction!');
            }).catch(error => {
                console.log('❌ Gagal memulai musik:', error);
            });
        }
    }
    
    // Event listeners untuk user interaction
    document.addEventListener('click', startAudio, { once: true });
    document.addEventListener('touchstart', startAudio, { once: true });
    document.addEventListener('keydown', startAudio, { once: true });
    
    // Trigger confetti on special sections
    const specialSections = document.querySelectorAll('.section[data-confetti]');
    specialSections.forEach(section => {
        observer.observe(section);
    });
    
    // Auto trigger stickers on scroll
    let stickerTriggered = false;
    const firstSection = document.querySelector('.section:first-child');
    
    if (firstSection) {
        const firstObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !stickerTriggered) {
                    animateStickers();
                    stickerTriggered = true;
                }
            });
        }, { threshold: 0.5 });
        
        firstObserver.observe(firstSection);
    }
    

    
    // Confetti trigger on special moments
    const confettiSections = document.querySelectorAll('[data-confetti]');
    confettiSections.forEach(section => {
        const confettiObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    createConfetti();
                }
            });
        }, { threshold: 0.5 });
        
        confettiObserver.observe(section);
    });
});

// Keyboard navigation (disabled for flexible scroll)
document.addEventListener('keydown', (e) => {
    // Keyboard navigation disabled to allow natural scrolling
    // Users can use normal page up/down or arrow keys for natural scrolling
});

// Preload images for better performance
function preloadImages() {
    const images = [
        'profile-photo.jpg',
        'notebook-photo.jpg',
        'content-photo.jpg',
        'final-photo.jpg',
        'polaroid1.jpg',
        'polaroid2.jpg',
        'polaroid3.jpg',
        'polaroid4.jpg',
        'polaroid5.jpg',
        'polaroid6.jpg',
        'polaroid7.jpg',
        'polaroid8.jpg'
    ];
    
    images.forEach(src => {
        const img = new Image();
        img.src = src;
    });
}

// Call preload function
preloadImages(); 