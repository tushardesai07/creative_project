
// Fireworks Animation
const canvas = document.getElementById('fireworksCanvas');
const ctx = canvas.getContext('2d');

let particles = [];

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

function createFirework(x, y) {
    const particleCount = 100;
    for (let i = 0; i < particleCount; i++) {
        particles.push({
            x: x,
            y: y,
            vx: (Math.random() - 0.5) * 8, // Velocity X
            vy: (Math.random() - 0.5) * 8, // Velocity Y
            life: 100 + Math.random() * 50, // Life span
            color: `hsl(${Math.random() * 360}, 100%, 70%)`,
            alpha: 1
        });
    }
}

function animateFireworks() {
    ctx.globalCompositeOperation = 'destination-out';
    ctx.fillStyle = 'rgba(0, 0, 0, 0.5)';
    ctx.fillRect(0, 0, canvas.width, canvas.height); // Create trail effect
    ctx.globalCompositeOperation = 'source-over';

    particles.forEach((p, index) => {
        p.vx *= 0.95; // Air resistance
        p.vy *= 0.95;
        p.vy += 0.2; // Gravity

        p.x += p.vx;
        p.y += p.vy;
        p.alpha -= 0.015;

        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, Math.random() * 2 + 1, 0, Math.PI * 2);
        ctx.fill();
    });

    // Remove dead particles
    particles = particles.filter(p => p.alpha > 0);

    requestAnimationFrame(animateFireworks);
}
animateFireworks();

// Trigger fireworks randomly or on interaction
setInterval(() => {
    if (Math.random() > 0.8) { // Occasional random fireworks
        createFirework(
            Math.random() * canvas.width,
            Math.random() * canvas.height * 0.5
        );
    }
}, 1000);
