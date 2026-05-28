// Matrix Rain Canvas — MatrixConvert
// Cinematic digital rain with blue cyberpunk aesthetic

import { useEffect, useRef, memo } from 'react';

const GLYPHS = 'アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ@#$%&*<>[]{}|/\\';

function MatrixRain({ opacity = 0.85, speed = 1, density = 1, className = '' }) {
  const canvasRef = useRef(null);
  const animRef = useRef(null);
  const dropsRef = useRef([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    const FONT_SIZE = 14;
    const COL_WIDTH = 18;

    function resize() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      initDrops();
    }

    function initDrops() {
      const cols = Math.floor(canvas.width / COL_WIDTH);
      dropsRef.current = Array.from({ length: Math.floor(cols * density) }, (_, i) => ({
        x: i * (COL_WIDTH / density),
        y: Math.random() * -canvas.height,
        speed: (0.5 + Math.random() * 1.5) * speed,
        opacity: 0.4 + Math.random() * 0.6,
        glyphIdx: Math.floor(Math.random() * GLYPHS.length),
        length: 8 + Math.floor(Math.random() * 25),
        trail: [],
        glitchTimer: Math.random() * 60,
      }));
    }

    resize();
    window.addEventListener('resize', resize);

    let lastTime = 0;
    const FPS = 30;
    const FRAME_INTERVAL = 1000 / FPS;

    function draw(timestamp) {
      animRef.current = requestAnimationFrame(draw);

      const delta = timestamp - lastTime;
      if (delta < FRAME_INTERVAL) return;
      lastTime = timestamp - (delta % FRAME_INTERVAL);

      // Fade effect (trail)
      ctx.fillStyle = 'rgba(2, 4, 8, 0.08)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.font = `${FONT_SIZE}px "JetBrains Mono", monospace`;

      dropsRef.current.forEach(drop => {
        // Glitch effect — random glyph change
        drop.glitchTimer -= 1;
        if (drop.glitchTimer <= 0) {
          drop.glyphIdx = Math.floor(Math.random() * GLYPHS.length);
          drop.glitchTimer = 4 + Math.random() * 30;
        }

        const glyph = GLYPHS[drop.glyphIdx % GLYPHS.length];

        // Head glyph — bright white/cyan
        const headAlpha = drop.opacity;
        ctx.fillStyle = `rgba(255, 255, 255, ${headAlpha})`;
        ctx.shadowColor = '#00d4ff';
        ctx.shadowBlur = 12;
        ctx.fillText(glyph, drop.x, drop.y);

        // Trail glyphs
        for (let i = 1; i < drop.length; i++) {
          const trailY = drop.y - i * (FONT_SIZE + 2);
          if (trailY < 0) continue;

          const trailAlpha = (drop.opacity * (1 - i / drop.length)) * 0.9;
          const trailGlyph = GLYPHS[Math.floor((drop.glyphIdx + i * 3) % GLYPHS.length)];

          // Color gradient: bright cyan → deep blue → fade
          const r = i < 3 ? Math.floor(0 + (i / 3) * 20) : 0;
          const g = Math.floor(180 * (1 - i / drop.length));
          const b = Math.floor(255 * (1 - i / drop.length * 0.5));

          ctx.fillStyle = `rgba(${r}, ${g + 74}, ${b}, ${trailAlpha})`;
          ctx.shadowColor = '#00d4ff';
          ctx.shadowBlur = i < 3 ? 8 : 2;
          ctx.fillText(trailGlyph, drop.x, trailY);
        }

        // Reset shadow for next iteration
        ctx.shadowBlur = 0;

        // Move drop
        drop.y += drop.speed * (FONT_SIZE + 2);

        // Reset when off screen
        if (drop.y > canvas.height + drop.length * (FONT_SIZE + 2)) {
          drop.y = Math.random() * -200;
          drop.speed = (0.5 + Math.random() * 1.5) * speed;
          drop.glyphIdx = Math.floor(Math.random() * GLYPHS.length);
          drop.length = 8 + Math.floor(Math.random() * 25);
          drop.opacity = 0.4 + Math.random() * 0.6;
        }
      });
    }

    animRef.current = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(animRef.current);
      window.removeEventListener('resize', resize);
    };
  }, [speed, density]);

  return (
    <canvas
      ref={canvasRef}
      className={`fixed inset-0 w-full h-full pointer-events-none ${className}`}
      style={{ opacity, zIndex: 0 }}
    />
  );
}

export default memo(MatrixRain);
