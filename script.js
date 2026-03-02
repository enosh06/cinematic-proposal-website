document.addEventListener('DOMContentLoaded', () => {
    // --- State Management ---
    const scenes = ['opening', 'story', 'letter', 'proposal'];
    let currentSceneIndex = 0;
    let isTransitioning = false;

    const diaryEntries = {
        hello: "I still remember the way the light caught your eyes... A simple 'hi' that changed everything I knew about my world.",
        safe: "In a world that always felt too loud, your presence was the first quiet place I ever found. You made me feel I was enough.",
        loved: "It wasn't a lightning bolt. It was a slow sunrise. Watching you laugh at something silly, I realized I never wanted to stop watching.",
        future: "I can't imagine a tomorrow without your hand in mine. Every dream I have now starts and ends with you."
    };

    // --- Audio Logic ---
    const bgMusic = document.getElementById('bg-music');
    const heartbeatSound = document.getElementById('heartbeat-sound');
    const muteToggle = document.getElementById('mute-toggle');
    const muteIcon = document.getElementById('mute-icon');
    let isMuted = false;

    // Start Overlay Handling
    const startOverlay = document.getElementById('start-overlay');

    startOverlay.addEventListener('click', () => {
        initAudio();
        startOverlay.classList.add('fade-out');
        setTimeout(() => {
            startOverlay.style.display = 'none';
        }, 1000);
        // Trigger initial scene typing
        triggerTyping();
    });

    function initAudio() {
        bgMusic.play().catch(e => console.error("BG Music error:", e));
        heartbeatSound.play().catch(e => console.error("Heartbeat error:", e));
    }

    muteToggle.addEventListener('click', () => {
        isMuted = !isMuted;
        bgMusic.muted = isMuted;
        heartbeatSound.muted = isMuted;
        muteIcon.textContent = isMuted ? '🔇' : '🔊';
    });

    // --- Scene Navigation ---
    function showScene(index) {
        document.querySelectorAll('.scene').forEach(s => s.classList.remove('active'));
        const nextScene = document.getElementById(scenes[index]);
        nextScene.classList.add('active');

        // Scene specific triggers
        if (scenes[index] === 'opening' && startOverlay.style.display === 'none') {
            triggerTyping();
        } else if (scenes[index] === 'proposal') {
            heartbeatSound.volume = 1;
            bgMusic.volume = 0.5;
        } else {
            heartbeatSound.volume = 0.3;
            bgMusic.volume = 1;
        }
    }

    // Scroll handling for scene changes
    window.addEventListener('wheel', (e) => {
        if (isTransitioning) return;

        if (e.deltaY > 50 && currentSceneIndex < scenes.length - 1) {
            changeScene(1);
        } else if (e.deltaY < -50 && currentSceneIndex > 0) {
            // changeScene(-1); // Optionally allow scrolling back
        }
    });

    // Touch handling for mobile
    let touchStartY = 0;
    window.addEventListener('touchstart', e => touchStartY = e.touches[0].clientY);
    window.addEventListener('touchend', e => {
        const touchEndY = e.changedTouches[0].clientY;
        if (touchStartY - touchEndY > 100 && currentSceneIndex < scenes.length - 1) {
            changeScene(1);
        }
    });

    function changeScene(direction) {
        isTransitioning = true;
        currentSceneIndex += direction;
        showScene(currentSceneIndex);
        setTimeout(() => isTransitioning = false, 1500);
    }

    // --- Scene 1: Opening (Typing) ---
    const line1 = "There were days I didn’t believe in destiny…";
    const line2 = "Until you walked into my life.";

    function typeWriter(text, element, speed = 100) {
        return new Promise(resolve => {
            let i = 0;
            element.innerHTML = '';
            function type() {
                if (i < text.length) {
                    element.innerHTML += text.charAt(i);
                    i++;
                    setTimeout(type, speed);
                } else {
                    resolve();
                }
            }
            type();
        });
    }

    async function triggerTyping() {
        const p1 = document.getElementById('line1');
        const p2 = document.getElementById('line2');
        await typeWriter(line1, p1);
        setTimeout(async () => {
            await typeWriter(line2, p2);
        }, 1000);
    }

    // --- Scene 2: Story (Diary) ---
    const milestones = document.querySelectorAll('.milestone');
    const diaryOverlay = document.getElementById('diary-overlay');
    const diaryText = document.getElementById('diary-text');
    const closeDiary = document.querySelector('.close-diary');

    milestones.forEach(m => {
        m.addEventListener('click', () => {
            const key = m.getAttribute('data-story');
            diaryText.textContent = diaryEntries[key];
            diaryOverlay.classList.add('active');
        });
    });

    closeDiary.addEventListener('click', () => {
        diaryOverlay.classList.remove('active');
    });

    // --- Scene 3: Envelope ---
    const envelope = document.getElementById('envelope');
    envelope.addEventListener('click', () => {
        envelope.classList.toggle('open');
    });

    // --- Scene 4: Proposal ---
    const ringBoxTrigger = document.getElementById('ring-box-trigger');
    const ringBoxImg = document.getElementById('ring-box-img');
    const glowingText = document.getElementById('glowing-text');
    const proposalButtons = document.getElementById('proposal-buttons');
    const proposalIntro = document.getElementById('proposal-intro');

    ringBoxTrigger.addEventListener('click', () => {
        ringBoxImg.src = 'assets/ring_box_open.png';
        proposalIntro.classList.add('hidden');
        glowingText.classList.remove('hidden');
        setTimeout(() => glowingText.classList.add('visible'), 500);
        setTimeout(() => {
            proposalButtons.classList.remove('hidden');
            proposalButtons.style.opacity = 1;
        }, 2000);
    });

    // YES Button Logic
    document.getElementById('btn-yes').addEventListener('click', () => {
        const finalOverlay = document.getElementById('final-overlay');
        const finalTitle = document.getElementById('final-title');
        const finalSubtext = document.getElementById('final-subtext');

        finalOverlay.classList.add('active');
        finalTitle.textContent = "She Said YES!";
        finalSubtext.textContent = "Beginning our forever, together.";

        // Fireworks
        const duration = 15 * 1000;
        const animationEnd = Date.now() + duration;
        const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 3000 };

        function randomInRange(min, max) {
            return Math.random() * (max - min) + min;
        }

        const interval = setInterval(function () {
            const timeLeft = animationEnd - Date.now();

            if (timeLeft <= 0) {
                return clearInterval(interval);
            }

            const particleCount = 50 * (timeLeft / duration);
            confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } }));
            confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } }));
        }, 250);

        // Music Swell
        bgMusic.volume = 1;
        heartbeatSound.pause();
    });

    // NO Button Logic (I'm Not Sure)
    document.getElementById('btn-no').addEventListener('click', () => {
        const finalOverlay = document.getElementById('final-overlay');
        const finalTitle = document.getElementById('final-title');

        finalOverlay.classList.add('active');
        finalTitle.textContent = "I’ll wait forever…";
        finalTitle.style.color = "#888";
        bgMusic.volume = 0.2;
    });

    // particles.js Init
    particlesJS('particles-js', {
        particles: {
            number: { value: 80, density: { enable: true, value_area: 800 } },
            color: { value: "#d4af37" },
            shape: { type: "circle" },
            opacity: { value: 0.5, random: true },
            size: { value: 3, random: true },
            line_linked: { enable: false },
            move: { enable: true, speed: 1, direction: "top", random: true, straight: false, out_mode: "out" }
        }
    });

    // Start first scene
    showScene(0);
});
