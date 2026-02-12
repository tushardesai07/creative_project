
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

    // Lock position to fixed on first interaction to prevent layout snapping
    if (noBtn.style.position !== 'fixed') {
        noBtn.style.position = 'fixed';
        noBtn.style.left = `${btnRect.left}px`;
        noBtn.style.top = `${btnRect.top}px`;
    }

    const padding = 20;

    // Movement Range (Local "Jiggle/Escape")
    const range = 250; // Jump radius

    // Calculate random offset
    let moveX = (Math.random() - 0.5) * range * 2;
    let moveY = (Math.random() - 0.5) * range * 2;

    // Ensure it moves at least a little bit
    if (Math.abs(moveX) < 50) moveX += 50 * Math.sign(moveX || 1);
    if (Math.abs(moveY) < 50) moveY += 50 * Math.sign(moveY || 1);

    // Calculate new candidates
    let newX = btnRect.left + moveX;
    let newY = btnRect.top + moveY;

    // Boundary Checks (Bounce back if hitting screen edge)
    if (newX < padding) newX = padding + Math.abs(moveX);
    if (newX + width > window.innerWidth - padding) newX = window.innerWidth - width - padding - Math.abs(moveX);

    if (newY < padding) newY = padding + Math.abs(moveY);
    if (newY + height > window.innerHeight - padding) newY = window.innerHeight - height - padding - Math.abs(moveY);

    noBtn.style.position = 'fixed';
    noBtn.style.left = `${newX}px`;
    noBtn.style.top = `${newY}px`;

    // Add a funny shake or scale effect
    noBtn.style.transition = 'all 0.2s cubic-bezier(0.34, 1.56, 0.64, 1)'; // Snappy bounce
    noBtn.style.transform = `scale(${0.9 + Math.random() * 0.2}) rotate(${Math.random() * 20 - 10}deg)`;

    // Randomize button text occasionally
    const texts = ['Missed me! 😝', 'Too slow!', 'Oops! 🏃', 'Try again!', 'Nope! 💨', 'Catch me!', 'No 🥺'];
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
