import React, { useEffect, useRef } from 'react';

export default function InteractiveDashboard() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId;
    let width = (canvas.width = canvas.parentElement?.offsetWidth || window.innerWidth);
    let height = (canvas.height = canvas.parentElement?.offsetHeight || 450);

    const handleResize = () => {
      if (canvas && canvas.parentElement) {
        width = canvas.width = canvas.parentElement.offsetWidth || window.innerWidth;
        height = canvas.height = canvas.parentElement.offsetHeight || 450;
      }
    };
    window.addEventListener('resize', handleResize);

    // Mouse position tracking
    let mouse = { x: width / 2, y: height / 2, active: false };
    const handleMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
      mouse.active = true;
    };
    const handleMouseLeave = () => {
      mouse.active = false;
    };

    const parent = canvas.parentElement;
    if (parent) {
      parent.addEventListener('mousemove', handleMouseMove);
      parent.addEventListener('mouseleave', handleMouseLeave);
    }

    // Colors palette matching Moving Forward brand
    const colors = ['#047857', '#059669', '#10b981', '#0d9488', '#14b8a6'];

    // Generate 75 interconnected Bezier strand lines
    const strandCount = 75;
    const strands = [];
    for (let i = 0; i < strandCount; i++) {
      strands.push({
        topX: (width / (strandCount + 1)) * (i + 1),
        bottomX: (width / (strandCount + 1)) * (i + 1) + (Math.random() * 60 - 30),
        color: colors[i % colors.length],
        width: Math.random() * 1.5 + 0.8,
        speed: Math.random() * 0.015 + 0.005,
        offset: Math.random() * Math.PI * 2,
        amplitude: Math.random() * 25 + 15,
      });
    }

    // 80 Bottom particle nodes
    const particleCount = 80;
    const particles = [];
    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: (width / (particleCount + 1)) * (i + 1),
        y: height - 40 + Math.random() * 20,
        radius: Math.random() * 2.5 + 1.5,
        color: colors[i % colors.length],
        offset: Math.random() * Math.PI * 2,
      });
    }

    let time = 0;

    const render = () => {
      time += 0.015;
      ctx.clearRect(0, 0, width, height);

      // Draw strands
      strands.forEach((s, idx) => {
        const topY = 10;
        const bottomY = height - 20;

        // Wave dynamics
        const wave = Math.sin(time * s.speed * 60 + s.offset) * s.amplitude;
        let cp1x = s.topX + wave;
        let cp1y = height * 0.35;
        let cp2x = s.bottomX - wave;
        let cp2y = height * 0.7;

        // Interactive mouse distortion & glow
        let dist = 1000;
        if (mouse.active) {
          const midX = (s.topX + s.bottomX) / 2;
          const midY = height / 2;
          const dx = mouse.x - midX;
          const dy = mouse.y - midY;
          dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 180) {
            const pull = (1 - dist / 180) * 45;
            cp1x += dx > 0 ? pull : -pull;
            cp2x += dx > 0 ? pull : -pull;
          }
        }

        ctx.beginPath();
        ctx.moveTo(s.topX, topY);
        ctx.bezierCurveTo(cp1x, cp1y, cp2x, cp2y, s.bottomX, bottomY);

        if (dist < 140) {
          ctx.strokeStyle = s.color;
          ctx.lineWidth = s.width + 1.2;
          ctx.shadowColor = s.color;
          ctx.shadowBlur = 12;
        } else {
          ctx.strokeStyle = s.color;
          ctx.lineWidth = s.width;
          ctx.shadowColor = 'transparent';
          ctx.shadowBlur = 0;
        }

        ctx.globalAlpha = dist < 140 ? 0.85 : 0.35;
        ctx.stroke();
      });

      // Draw particle nodes at bottom
      particles.forEach((p, idx) => {
        const pY = p.y + Math.sin(time * 2 + p.offset) * 4;
        let pRadius = p.radius;

        let dist = 1000;
        if (mouse.active) {
          const dx = mouse.x - p.x;
          const dy = mouse.y - pY;
          dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 100) {
            pRadius = p.radius * 2.2;
          }
        }

        ctx.beginPath();
        ctx.arc(p.x, pY, pRadius, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = dist < 100 ? 0.95 : 0.45;
        ctx.shadowColor = dist < 100 ? p.color : 'transparent';
        ctx.shadowBlur = dist < 100 ? 12 : 0;
        ctx.fill();
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      if (parent) {
        parent.removeEventListener('mousemove', handleMouseMove);
        parent.removeEventListener('mouseleave', handleMouseLeave);
      }
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div className="relative w-full h-full min-h-[380px] overflow-hidden select-none pointer-events-auto">
      <canvas
        ref={canvasRef}
        className="w-full h-full block cursor-pointer"
      />
    </div>
  );
}


