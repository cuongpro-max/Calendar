import React, { useEffect, useRef } from 'react';

interface Particle {
    x: number;
    y: number;
    vx: number;
    vy: number;
    life: number;
    maxLife: number;
    color: string;
    size: number;
    type: 'fire' | 'lucky';
    symbol?: string;
}

interface FireHorseProps {
    onComplete?: () => void;
}

const FireHorse: React.FC<FireHorseProps> = ({ onComplete }) => {
    const horseRef = useRef<HTMLImageElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const containerRef = useRef<HTMLDivElement>(null);
    const requestRef = useRef<number | undefined>(undefined);

    useEffect(() => {
        const canvas = canvasRef.current;
        const horse = horseRef.current;
        if (!canvas || !horse) return;

        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        // Set canvas to full screen
        const updateSize = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        };
        updateSize();
        window.addEventListener('resize', updateSize);

        let particles: Particle[] = [];
        const luckySymbols = ['🧧', '✨', '💰', '🍀'];

        const spawnFire = (x: number, y: number) => {
            // Create fire particles
            for (let i = 0; i < 3; i++) { // Spawn rate
                const life = 40 + Math.random() * 20;
                particles.push({
                    x,
                    y: y + (Math.random() - 0.5) * 20, // Spread vertically at hoof/womb
                    vx: (Math.random() - 1.5) * 4, // Trail goes LEFT (negative vx) because horse goes RIGHT
                    vy: (Math.random() - 0.5) * 2,
                    life,
                    maxLife: life,
                    color: `hsl(${10 + Math.random() * 40}, 100%, ${50 + Math.random() * 20}%)`,
                    size: 3 + Math.random() * 5,
                    type: 'fire'
                });
            }
        };

        const animate = () => {
            if (!ctx || !canvas) return;
            ctx.clearRect(0, 0, canvas.width, canvas.height);

            // Get horse position to spawn fire
            if (horse) {
                const rect = horse.getBoundingClientRect();
                // Only spawn if horse is on screen
                if (rect.right > 0 && rect.left < canvas.width) {
                    // Horse moves Left -> Right. Fire trails behind (to the Left).
                    // Spawn at the left side (back of the horse)
                    spawnFire(rect.left + rect.width * 0.2, rect.top + rect.height * 0.6);
                    spawnFire(rect.left + rect.width * 0.1, rect.top + rect.height * 0.8);
                }
            }

            // Update and draw particles
            for (let i = particles.length - 1; i >= 0; i--) {
                const p = particles[i];
                p.life--;

                if (p.type === 'fire') {
                    p.x += p.vx;
                    p.y += p.vy;
                    p.size *= 0.95; // Shrink

                    // Draw fire
                    ctx.globalAlpha = p.life / p.maxLife;
                    ctx.fillStyle = p.color;
                    ctx.beginPath();
                    ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
                    ctx.fill();

                    // Chance to turn into lucky symbol when dying
                    if (p.life <= 5 && Math.random() < 0.05) {
                        particles.push({
                            x: p.x,
                            y: p.y,
                            vx: 0,
                            vy: -1 - Math.random(), // Float up
                            life: 60,
                            maxLife: 60,
                            color: '#fff',
                            size: 20,
                            type: 'lucky',
                            symbol: luckySymbols[Math.floor(Math.random() * luckySymbols.length)]
                        });
                    }
                } else if (p.type === 'lucky') {
                    p.y += p.vy; // Float up

                    ctx.globalAlpha = p.life / p.maxLife;
                    ctx.font = `${p.size}px serif`;
                    ctx.fillStyle = '#fff';
                    ctx.fillText(p.symbol || '', p.x, p.y);
                }

                if (p.life <= 0) {
                    particles.splice(i, 1);
                }
            }
            ctx.globalAlpha = 1;

            requestRef.current = requestAnimationFrame(animate);
        };

        requestRef.current = requestAnimationFrame(animate);

        // Cleanup after animation duration (approx 6-7s)
        const timer = setTimeout(() => {
            if (onComplete) onComplete();
        }, 7000);

        return () => {
            window.removeEventListener('resize', updateSize);
            if (requestRef.current) cancelAnimationFrame(requestRef.current);
            clearTimeout(timer);
        };
    }, [onComplete]);

    return (
        <div id="fire-horse-layer" ref={containerRef}>
            <img
                src="/assets/horse-11591.gif"
                className="fire-horse"
                ref={horseRef}
                alt="Fire Horse"
                onError={(e) => {
                    // Fallback if image not ready
                    e.currentTarget.style.display = 'none';
                }}
            />
            <canvas ref={canvasRef} id="fire-trail" />
        </div>
    );
};

export default FireHorse;
