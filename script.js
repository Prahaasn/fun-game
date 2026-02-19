// ===== SOUND EFFECTS SYSTEM =====
class SoundManager {
    constructor() {
        this.enabled = true;
        this.audioContext = null;
        this.initialized = false;
    }

    init() {
        if (this.initialized) return;
        this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
        this.initialized = true;
    }

    // DRAMATIC BOOM - for PRAHAAS reveal
    playDramatic() {
        if (!this.enabled) return;
        this.init();
        const ctx = this.audioContext;
        const now = ctx.currentTime;

        // Epic orchestral hit simulation
        const frequencies = [55, 110, 165, 220, 330];
        frequencies.forEach((freq, i) => {
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.connect(gain);
            gain.connect(ctx.destination);

            osc.type = i === 0 ? 'sine' : 'triangle';
            osc.frequency.setValueAtTime(freq, now);
            osc.frequency.exponentialRampToValueAtTime(freq * 0.5, now + 1.5);

            gain.gain.setValueAtTime(0.4 / (i + 1), now);
            gain.gain.exponentialRampToValueAtTime(0.01, now + 1.5);

            osc.start(now);
            osc.stop(now + 1.5);
        });

        // Add crash cymbal simulation
        const noise = ctx.createBufferSource();
        const noiseBuffer = ctx.createBuffer(1, ctx.sampleRate * 0.5, ctx.sampleRate);
        const output = noiseBuffer.getChannelData(0);
        for (let i = 0; i < noiseBuffer.length; i++) {
            output[i] = Math.random() * 2 - 1;
        }
        noise.buffer = noiseBuffer;

        const noiseFilter = ctx.createBiquadFilter();
        noiseFilter.type = 'highpass';
        noiseFilter.frequency.value = 5000;

        const noiseGain = ctx.createGain();
        noiseGain.gain.setValueAtTime(0.3, now);
        noiseGain.gain.exponentialRampToValueAtTime(0.01, now + 0.8);

        noise.connect(noiseFilter);
        noiseFilter.connect(noiseGain);
        noiseGain.connect(ctx.destination);

        noise.start(now);
        noise.stop(now + 0.8);
    }

    // BOING - for fleeing button (cartoon spring sound)
    playBoing() {
        if (!this.enabled) return;
        this.init();
        const ctx = this.audioContext;
        const now = ctx.currentTime;

        // Cartoon boing with wobble
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.type = 'sine';
        // Spring-like frequency wobble
        osc.frequency.setValueAtTime(600, now);
        osc.frequency.exponentialRampToValueAtTime(150, now + 0.08);
        osc.frequency.exponentialRampToValueAtTime(450, now + 0.12);
        osc.frequency.exponentialRampToValueAtTime(200, now + 0.18);
        osc.frequency.exponentialRampToValueAtTime(350, now + 0.22);
        osc.frequency.exponentialRampToValueAtTime(150, now + 0.3);

        gain.gain.setValueAtTime(0.4, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.3);

        osc.start(now);
        osc.stop(now + 0.3);

        // Add a "sproing" overtone
        const osc2 = ctx.createOscillator();
        const gain2 = ctx.createGain();
        osc2.connect(gain2);
        gain2.connect(ctx.destination);

        osc2.type = 'triangle';
        osc2.frequency.setValueAtTime(1200, now);
        osc2.frequency.exponentialRampToValueAtTime(300, now + 0.15);

        gain2.gain.setValueAtTime(0.2, now);
        gain2.gain.exponentialRampToValueAtTime(0.01, now + 0.15);

        osc2.start(now);
        osc2.stop(now + 0.15);
    }

    // VICTORY FANFARE - for clicking YES
    playVictory() {
        if (!this.enabled) return;
        this.init();
        const ctx = this.audioContext;
        const now = ctx.currentTime;

        // Triumphant brass fanfare
        const melody = [
            { freq: 392, time: 0, dur: 0.15 },      // G4
            { freq: 523.25, time: 0.15, dur: 0.15 }, // C5
            { freq: 659.25, time: 0.3, dur: 0.15 },  // E5
            { freq: 783.99, time: 0.45, dur: 0.3 },  // G5
            { freq: 659.25, time: 0.75, dur: 0.1 },  // E5
            { freq: 783.99, time: 0.85, dur: 0.5 },  // G5 (held)
        ];

        melody.forEach(note => {
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.connect(gain);
            gain.connect(ctx.destination);

            osc.type = 'sawtooth';
            osc.frequency.setValueAtTime(note.freq, now + note.time);

            gain.gain.setValueAtTime(0, now + note.time);
            gain.gain.linearRampToValueAtTime(0.25, now + note.time + 0.02);
            gain.gain.setValueAtTime(0.2, now + note.time + note.dur - 0.05);
            gain.gain.linearRampToValueAtTime(0, now + note.time + note.dur);

            osc.start(now + note.time);
            osc.stop(now + note.time + note.dur + 0.1);
        });

        // Add bass hit
        const bass = ctx.createOscillator();
        const bassGain = ctx.createGain();
        bass.connect(bassGain);
        bassGain.connect(ctx.destination);
        bass.type = 'sine';
        bass.frequency.setValueAtTime(130.81, now); // C3
        bassGain.gain.setValueAtTime(0.5, now);
        bassGain.gain.exponentialRampToValueAtTime(0.01, now + 0.5);
        bass.start(now);
        bass.stop(now + 0.5);
    }

    // CAMERA SHUTTER - for "caught lacking"
    playCaughtLacking() {
        if (!this.enabled) return;
        this.init();
        const ctx = this.audioContext;
        const now = ctx.currentTime;

        // Camera shutter click
        const noise = ctx.createBufferSource();
        const noiseBuffer = ctx.createBuffer(1, ctx.sampleRate * 0.1, ctx.sampleRate);
        const output = noiseBuffer.getChannelData(0);
        for (let i = 0; i < noiseBuffer.length; i++) {
            output[i] = Math.random() * 2 - 1;
        }
        noise.buffer = noiseBuffer;

        const filter = ctx.createBiquadFilter();
        filter.type = 'bandpass';
        filter.frequency.value = 2000;
        filter.Q.value = 2;

        const gain = ctx.createGain();
        gain.gain.setValueAtTime(0.5, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.05);

        noise.connect(filter);
        filter.connect(gain);
        gain.connect(ctx.destination);

        noise.start(now);
        noise.stop(now + 0.1);

        // Second click
        setTimeout(() => {
            const noise2 = ctx.createBufferSource();
            noise2.buffer = noiseBuffer;
            const gain2 = ctx.createGain();
            gain2.gain.setValueAtTime(0.4, ctx.currentTime);
            gain2.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.04);

            noise2.connect(filter);
            filter.connect(gain2);
            gain2.connect(ctx.destination);
            noise2.start();
            noise2.stop(ctx.currentTime + 0.05);
        }, 80);

        // Comedic "dun dun" after
        setTimeout(() => {
            const notes = [196, 146.83]; // G3, D3
            notes.forEach((freq, i) => {
                const osc = ctx.createOscillator();
                const g = ctx.createGain();
                osc.connect(g);
                g.connect(ctx.destination);
                osc.type = 'triangle';
                osc.frequency.value = freq;
                g.gain.setValueAtTime(0.3, ctx.currentTime + i * 0.25);
                g.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + i * 0.25 + 0.3);
                osc.start(ctx.currentTime + i * 0.25);
                osc.stop(ctx.currentTime + i * 0.25 + 0.3);
            });
        }, 200);
    }

    // RIZZ SOUND - for showing abs (smooth saxophone-ish)
    playRizz() {
        if (!this.enabled) return;
        this.init();
        const ctx = this.audioContext;
        const now = ctx.currentTime;

        // Smooth jazz lick
        const notes = [
            { freq: 349.23, time: 0, dur: 0.2 },    // F4
            { freq: 440, time: 0.15, dur: 0.2 },    // A4
            { freq: 523.25, time: 0.3, dur: 0.2 },  // C5
            { freq: 587.33, time: 0.45, dur: 0.4 }, // D5
        ];

        notes.forEach(note => {
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();

            // Add some vibrato
            const vibrato = ctx.createOscillator();
            const vibratoGain = ctx.createGain();
            vibrato.frequency.value = 5;
            vibratoGain.gain.value = 3;
            vibrato.connect(vibratoGain);
            vibratoGain.connect(osc.frequency);

            osc.connect(gain);
            gain.connect(ctx.destination);

            osc.type = 'sawtooth';
            osc.frequency.setValueAtTime(note.freq, now + note.time);

            gain.gain.setValueAtTime(0, now + note.time);
            gain.gain.linearRampToValueAtTime(0.15, now + note.time + 0.05);
            gain.gain.exponentialRampToValueAtTime(0.01, now + note.time + note.dur);

            vibrato.start(now + note.time);
            osc.start(now + note.time);
            vibrato.stop(now + note.time + note.dur);
            osc.stop(now + note.time + note.dur);
        });

        // Add bass groove
        const bassNotes = [174.61, 220, 261.63]; // F3, A3, C4
        bassNotes.forEach((freq, i) => {
            const bass = ctx.createOscillator();
            const bassGain = ctx.createGain();
            bass.connect(bassGain);
            bassGain.connect(ctx.destination);
            bass.type = 'sine';
            bass.frequency.value = freq;
            bassGain.gain.setValueAtTime(0.2, now + i * 0.2);
            bassGain.gain.exponentialRampToValueAtTime(0.01, now + i * 0.2 + 0.15);
            bass.start(now + i * 0.2);
            bass.stop(now + i * 0.2 + 0.15);
        });
    }

    // VINE BOOM - for dramatic moments
    playVineBoom() {
        if (!this.enabled) return;
        this.init();
        const ctx = this.audioContext;
        const now = ctx.currentTime;

        // Deep bass hit
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.type = 'sine';
        osc.frequency.setValueAtTime(60, now);
        osc.frequency.exponentialRampToValueAtTime(30, now + 0.5);

        gain.gain.setValueAtTime(0.8, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.5);

        osc.start(now);
        osc.stop(now + 0.5);

        // Add distortion layer
        const osc2 = ctx.createOscillator();
        const gain2 = ctx.createGain();
        const distortion = ctx.createWaveShaper();

        function makeDistortionCurve(amount) {
            const samples = 44100;
            const curve = new Float32Array(samples);
            for (let i = 0; i < samples; i++) {
                const x = (i * 2) / samples - 1;
                curve[i] = ((3 + amount) * x * 20 * (Math.PI / 180)) / (Math.PI + amount * Math.abs(x));
            }
            return curve;
        }

        distortion.curve = makeDistortionCurve(50);
        osc2.connect(distortion);
        distortion.connect(gain2);
        gain2.connect(ctx.destination);

        osc2.type = 'square';
        osc2.frequency.setValueAtTime(80, now);
        osc2.frequency.exponentialRampToValueAtTime(40, now + 0.3);

        gain2.gain.setValueAtTime(0.15, now);
        gain2.gain.exponentialRampToValueAtTime(0.01, now + 0.3);

        osc2.start(now);
        osc2.stop(now + 0.3);
    }

    toggle() {
        this.enabled = !this.enabled;
        return this.enabled;
    }
}

const soundManager = new SoundManager();

// ===== SCROLL REVEAL =====
function revealOnScroll() {
    const sections = document.querySelectorAll('.section');

    sections.forEach(section => {
        const rect = section.getBoundingClientRect();
        const isVisible = rect.top < window.innerHeight * 0.8 && rect.bottom > 0;

        if (isVisible) {
            const revealElements = section.querySelectorAll('.reveal-text');
            revealElements.forEach((el, index) => {
                const delay = parseInt(el.dataset.delay) || index * 200;
                setTimeout(() => {
                    if (!el.classList.contains('visible')) {
                        el.classList.add('visible');

                        // Play sound for PRAHAAS reveal
                        if (el.classList.contains('golden-text') && el.tagName === 'H1') {
                            soundManager.playDramatic();
                        }
                    }
                }, delay);
            });
        }
    });
}

window.addEventListener('scroll', revealOnScroll);
window.addEventListener('load', revealOnScroll);

// ===== FLEEING NO BUTTON =====
const noBtn = document.getElementById('noBtn');
const yesBtn = document.getElementById('yesBtn');
const buttonContainer = document.getElementById('buttonContainer');

let noButtonScale = 1;
let fleeCount = 0;

function getDistance(x1, y1, x2, y2) {
    return Math.sqrt((x2 - x1) ** 2 + (y2 - y1) ** 2);
}

function makeNoButtonFlee(e) {
    if (!noBtn || noBtn.style.display === 'none') return;

    const rect = noBtn.getBoundingClientRect();
    const btnCenterX = rect.left + rect.width / 2;
    const btnCenterY = rect.top + rect.height / 2;

    const distance = getDistance(e.clientX, e.clientY, btnCenterX, btnCenterY);
    const fleeThreshold = 150;

    if (distance < fleeThreshold) {
        fleeCount++;
        soundManager.playBoing();

        // Shrink the button
        noButtonScale = Math.max(0.2, noButtonScale - 0.08);
        noBtn.style.transform = `scale(${noButtonScale})`;

        // Make YES button grow
        const yesScale = 1 + (fleeCount * 0.06);
        yesBtn.style.transform = `scale(${Math.min(yesScale, 1.6)})`;

        // Calculate flee direction (away from mouse)
        const angle = Math.atan2(btnCenterY - e.clientY, btnCenterX - e.clientX);

        // Get container bounds
        const containerRect = buttonContainer.getBoundingClientRect();
        const maxX = containerRect.width - rect.width;
        const maxY = containerRect.height - rect.height;

        // Calculate new position
        let newX = (btnCenterX - containerRect.left) + Math.cos(angle) * 120;
        let newY = (btnCenterY - containerRect.top) + Math.sin(angle) * 80;

        // Add randomness
        newX += (Math.random() - 0.5) * 150;
        newY += (Math.random() - 0.5) * 80;

        // Clamp to container bounds
        newX = Math.max(0, Math.min(maxX, newX));
        newY = Math.max(0, Math.min(maxY, newY));

        noBtn.classList.add('fleeing');
        noBtn.style.left = `${newX}px`;
        noBtn.style.top = `${newY}px`;

        // Change text as it flees
        const fleeTexts = [
            'no thanks',
            'nope',
            'nah',
            'stop it',
            'pls',
            'fine...',
            'L',
            '💀',
            '...',
        ];

        if (fleeCount <= fleeTexts.length) {
            noBtn.textContent = fleeTexts[fleeCount - 1];
        }

        if (fleeCount > 8) {
            noBtn.style.opacity = '0.3';
            noBtn.style.fontSize = '0.4rem';
        }

        if (fleeCount > 12) {
            noBtn.style.display = 'none';
        }
    }
}

// Position no button absolutely within container
if (noBtn && buttonContainer) {
    buttonContainer.style.position = 'relative';
    noBtn.style.position = 'absolute';
    noBtn.style.left = '60%';
    noBtn.style.top = '50%';

    document.addEventListener('mousemove', makeNoButtonFlee);

    // Touch support for mobile
    document.addEventListener('touchmove', (e) => {
        const touch = e.touches[0];
        makeNoButtonFlee({ clientX: touch.clientX, clientY: touch.clientY });
    });
}

// ===== YES BUTTON CLICK =====
if (yesBtn) {
    yesBtn.addEventListener('click', () => {
        soundManager.playVictory();

        // Hide the question section
        document.getElementById('section5').style.display = 'none';

        // Show success section
        const successSection = document.getElementById('successSection');
        successSection.style.display = 'flex';

        // Scroll to success
        successSection.scrollIntoView({ behavior: 'smooth' });

        // Create confetti!
        createConfetti();
    });
}

// ===== CONFETTI =====
function createConfetti() {
    const container = document.getElementById('confetti-container');
    const colors = ['#ffd700', '#ff69b4', '#00ff00', '#00bfff', '#ff6347', '#9370db'];
    const emojis = ['🐐', '✨', '🔥', '💪', 'W', '👑'];

    for (let i = 0; i < 100; i++) {
        setTimeout(() => {
            const confetti = document.createElement('div');
            confetti.className = 'confetti';
            confetti.style.left = Math.random() * 100 + 'vw';
            confetti.style.top = '-20px';

            // Mix of colored squares and emojis
            if (Math.random() > 0.3) {
                confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
                confetti.style.width = Math.random() * 10 + 5 + 'px';
                confetti.style.height = Math.random() * 10 + 5 + 'px';
                confetti.style.borderRadius = Math.random() > 0.5 ? '50%' : '0';
            } else {
                confetti.textContent = emojis[Math.floor(Math.random() * emojis.length)];
                confetti.style.fontSize = Math.random() * 20 + 15 + 'px';
                confetti.style.background = 'none';
            }

            confetti.style.animationDuration = Math.random() * 3 + 2 + 's';

            container.appendChild(confetti);

            setTimeout(() => confetti.remove(), 5000);
        }, i * 30);
    }
}

// ===== ABS BUTTON - CAUGHT LACKING FLOW =====
const absBtn = document.getElementById('absBtn');
const caughtModal = document.getElementById('caughtModal');
const okFineBtn = document.getElementById('okFineBtn');
const absModal = document.getElementById('absModal');
const closeModal = document.querySelector('.close-modal');

if (absBtn) {
    absBtn.addEventListener('click', () => {
        // First show "caught lacking" modal
        soundManager.playCaughtLacking();
        caughtModal.style.display = 'block';

        // Flash effect
        document.body.style.animation = 'flash 0.1s';
        setTimeout(() => {
            document.body.style.animation = '';
        }, 100);
    });
}

if (okFineBtn) {
    okFineBtn.addEventListener('click', () => {
        caughtModal.style.display = 'none';
        soundManager.playRizz();

        // Small delay then show abs
        setTimeout(() => {
            absModal.style.display = 'block';
        }, 300);
    });
}

if (closeModal) {
    closeModal.addEventListener('click', () => {
        absModal.style.display = 'none';
    });
}

// Close modals on background click
[caughtModal, absModal].forEach(modal => {
    if (modal) {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.style.display = 'none';
            }
        });
    }
});

// ===== SOUND TOGGLE =====
const soundToggle = document.getElementById('soundToggle');
if (soundToggle) {
    soundToggle.addEventListener('click', () => {
        const enabled = soundManager.toggle();
        soundToggle.querySelector('.sound-on').style.display = enabled ? 'inline' : 'none';
        soundToggle.querySelector('.sound-off').style.display = enabled ? 'none' : 'inline';
    });
}

// ===== KEYBOARD SUPPORT =====
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        if (absModal.style.display === 'block') absModal.style.display = 'none';
        if (caughtModal.style.display === 'block') caughtModal.style.display = 'none';
    }
});

// ===== INITIALIZE ON LOAD =====
document.addEventListener('DOMContentLoaded', () => {
    setTimeout(revealOnScroll, 100);

    console.log('%c🐐 The GOAT has loaded! 🐐', 'font-size: 24px; color: gold;');
    console.log('%cScroll down for the experience...', 'font-size: 14px; color: pink;');
});

// Add flash animation to styles dynamically
const style = document.createElement('style');
style.textContent = `
    @keyframes flash {
        0%, 100% { filter: brightness(1); }
        50% { filter: brightness(3); }
    }
`;
document.head.appendChild(style);
