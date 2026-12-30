import { useEffect, useRef } from "react";

const COLOR = "95, 211, 172"; // teal
const LINK = 120; // dots ke beech line ki doori
const MOUSE_LINK = 180; // cursor se line ki doori

export default function NetworkBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let width, height, dots, frame;
    let mouse = null;

    const line = (a, b, opacity) => {
      ctx.strokeStyle = `rgba(${COLOR}, ${opacity})`;
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(b.x, b.y);
      ctx.stroke();
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      dots.forEach((d, i) => {
        if (!still) {
          d.x += d.vx;
          d.y += d.vy;
          if (d.x < 0 || d.x > width) d.vx *= -1;
          if (d.y < 0 || d.y > height) d.vy *= -1;
        }

        ctx.fillStyle = `rgba(${COLOR}, 0.5)`;
        ctx.beginPath();
        ctx.arc(d.x, d.y, 2, 0, Math.PI * 2);
        ctx.fill();

        for (let j = i + 1; j < dots.length; j++) {
          const dist = Math.hypot(d.x - dots[j].x, d.y - dots[j].y);
          if (dist < LINK) line(d, dots[j], 0.18 * (1 - dist / LINK));
        }

        if (mouse) {
          const dist = Math.hypot(d.x - mouse.x, d.y - mouse.y);
          if (dist < MOUSE_LINK) line(d, mouse, 0.6 * (1 - dist / MOUSE_LINK));
        }
      });
      if (!still) frame = requestAnimationFrame(draw);
    };

    const setup = () => {
      cancelAnimationFrame(frame);
      const dpr = window.devicePixelRatio || 1;
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.min(500, Math.floor((width * height) / 12000));
      dots = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
      }));
      draw();
    };

    const onMove = (e) => {
      mouse = { x: e.clientX, y: e.clientY };
    };
    const onLeave = () => {
      mouse = null;
    };

    setup();
    window.addEventListener("resize", setup);
    if (!still) {
      window.addEventListener("pointermove", onMove);
      document.documentElement.addEventListener("pointerleave", onLeave);
    }

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", setup);
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: "fixed",
        inset: 0,
        width: "100%",
        height: "100%",
        zIndex: 9999,
        pointerEvents: "none",
      }}
    />
  );
}