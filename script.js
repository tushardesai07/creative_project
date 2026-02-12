
// DOM Elements
const yesBtn = document.getElementById('yesBtn');
const noBtn = document.getElementById('noBtn');
const overlay = document.getElementById('overlay');
const closeBtn = document.getElementById('closeBtn');

// Sound Effects (Optional - mocked for now)
const playSound = () => {
    // Add audio play logic here if needed
};

// Yes Button Interaction
yesBtn.addEventListener('click', () => {
    // Show Modal
    overlay.classList.add('active');

    // Trigger Celebration
    createConfetti();
    startFloatingHearts();
});

// Close Modal
closeBtn.addEventListener('click', () => {
    overlay.classList.remove('active');
});

// No Button Dodge Logic
const moveEvents = ['mouseover', 'touchstart', 'click'];
moveEvents.forEach(evt => noBtn.addEventListener(evt, moveButton));

function moveButton(e = null) {
    if (e) e.preventDefault();

    const btnRect = noBtn.getBoundingClientRect();
    const width = btnRect.width;
    const height = btnRect.height;
    const padding = 20;

    // Lock position to fixed on first interaction
    if (noBtn.style.position !== 'fixed') {
        noBtn.style.position = 'fixed';
    }

    // Get Mouse/Touch Position
    let mx = window.innerWidth / 2;
    let my = window.innerHeight / 2;

    if (e) {
        if (e.type.includes('touch')) {
            mx = e.touches[0].clientX;
            my = e.touches[0].clientY;
        } else {
            mx = e.clientX;
            my = e.clientY;
        }
    }

    // Determine User's Quadrant
    const isLeft = mx < window.innerWidth / 2;
    const isTop = my < window.innerHeight / 2;

    // Logic: Jump to the OPPOSITE side
    // If mouse is Left, go Right. If mouse is Top, go Bottom.

    let targetX, targetY;

    // Horizontal Decision
    if (isLeft) {
        // Jump to Right half
        const minX = window.innerWidth / 2;
        const maxX = window.innerWidth - width - padding;
        targetX = minX + Math.random() * (maxX - minX);
    } else {
        // Jump to Left half
        const minX = padding;
        const maxX = (window.innerWidth / 2) - width;
        targetX = minX + Math.random() * (maxX - minX);
    }

    // Vertical Decision
    if (isTop) {
        // Jump to Bottom half
        const minY = window.innerHeight / 2;
        const maxY = window.innerHeight - height - padding;
        targetY = minY + Math.random() * (maxY - minY);
    } else {
        // Jump to Top half
        const minY = padding;
        const maxY = (window.innerHeight / 2) - height;
        targetY = minY + Math.random() * (maxY - minY);
    }

    // 😈 "Corner Trap" Mode: 50% chance to snap hard to a corner
    if (Math.random() > 0.5) {
        if (isLeft) targetX = window.innerWidth - width - padding; // Hard Right
        else targetX = padding; // Hard Left

        if (isTop) targetY = window.innerHeight - height - padding; // Hard Bottom
        else targetY = padding; // Hard Top
    }

    // Apply strict clamping just in case
    targetX = Math.max(padding, Math.min(targetX, window.innerWidth - width - padding));
    targetY = Math.max(padding, Math.min(targetY, window.innerHeight - height - padding));

    // Move It!
    noBtn.style.left = `${targetX}px`;
    noBtn.style.top = `${targetY}px`;
    noBtn.style.zIndex = '1000'; // Always on top

    // Animation
    noBtn.style.transition = 'all 0.3s cubic-bezier(0.25, 1, 0.5, 1)'; // Fast escape, smooth landing
    noBtn.style.transform = `rotate(${Math.random() * 30 - 15}deg) scale(${0.9 + Math.random() * 0.2})`;

    // Taunt the user
    const texts = [
        'Too slow! 😈', 'Nice try! 😂', 'Can\'t catch me! 🏃‍♂️', 'I\'m over here! 👋',
        'Missed! 💨', 'Not happening! 🙅‍♂️', '404 Button Not Found', 'Try Left? No Right! 🤪',
        'Nope! 🛑', 'Almost! (Not really)', 'Too fast for u! ⚡', 'Skill issue? 🤔'
    ];
    noBtn.innerText = texts[Math.floor(Math.random() * texts.length)];
}

// Confetti Effect (Simple Custom Implementation to avoid external deps if needed, 
// but since I can't easily rely on CDN reliability without internet, I'll write a simple one)
function createConfetti() {
    const colors = ['#ff4d6d', '#ff758f', '#ffb3c1', '#ffd700', '#ffffff'];

    for (let i = 0; i < 150; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'confetti';

        // Random properties
        const bg = colors[Math.floor(Math.random() * colors.length)];
        const left = Math.random() * 100 + 'vw';
        const animDuration = Math.random() * 3 + 2 + 's';
        const animDelay = Math.random() * 0.5 + 's';

        confetti.style.cssText = `
            position: fixed;
            top: -10px;
            left: ${left};
            width: 10px;
            height: 10px;
            background: ${bg};
            z-index: 1000;
            opacity: 0.8;
            pointer-events: none;
            animation: fall ${animDuration} linear ${animDelay} forwards;
            transform: rotate(${Math.random() * 360}deg);
        `;

        document.body.appendChild(confetti);

        // Cleanup
        setTimeout(() => confetti.remove(), parseFloat(animDuration) * 1000 + 1000);
    }
}

// Add keyframes for falling confetti dynamically
const styleHover = document.createElement('style');
styleHover.innerHTML = `
@keyframes fall {
    0% { transform: translateY(-10vh) rotate(0deg); opacity: 1; }
    100% { transform: translateY(110vh) rotate(720deg); opacity: 0; }
}
`;
document.head.appendChild(styleHover);

// Floating Hearts Background
function startFloatingHearts() {
    setInterval(() => {
        const heart = document.createElement('div');
        heart.classList.add('heart');

        const content = ['💖', '💕', 'Tabbu 💗', '🥰', '🌹'];
        heart.innerHTML = content[Math.floor(Math.random() * content.length)];

        heart.style.left = Math.random() * 100 + 'vw';
        heart.style.fontSize = Math.random() * 20 + 20 + 'px';
        heart.style.animationDuration = Math.random() * 3 + 3 + 's';

        document.querySelector('.floating-hearts').appendChild(heart);

        setTimeout(() => {
            heart.remove();
        }, 6000);
    }, 300);
}

// Start hearts immediately for ambiance
startFloatingHearts();
