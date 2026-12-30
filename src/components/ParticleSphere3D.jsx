import React, { useEffect, useRef } from "react";

/**
 * Interactive 3D Particle Sphere + Orbital Constellation (Canvas 2D with 3D projection)
 * Lightweight, 60fps, blue cyber palette, reacts subtly to mouse movement,
 * pauses when scrolled offscreen, and respects prefers-reduced-motion.
 */
const ParticleSphere3D = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let animationId = null;
    let isVisible = true;
    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    // Pointer influence
    const pointer = { targetX: 0, targetY: 0, x: 0, y: 0 };

    // Generate Fibonacci sphere particles + outer dust ring
    const PARTICLE_COUNT = 520;
    const particles = [];
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const y = 1 - (i / (PARTICLE_COUNT - 1)) * 2;
      const radiusAtY = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = goldenAngle * i;
      const radialJitter = 0.92 + Math.random() * 0.18;

      particles.push({
        x: Math.cos(theta) * radiusAtY * radialJitter,
        y: y * radialJitter,
        z: Math.sin(theta) * radiusAtY * radialJitter,
        size: 0.9 + Math.random() * 1.9,
        hue: Math.random() > 0.35 ? "56, 189, 248" : "59, 130, 246", // sky-400 & blue-500
        alphaBase: 0.35 + Math.random() * 0.55,
      });
    }

    // Outer ambient cyber dust
    for (let i = 0; i < 110; i++) {
      const u = Math.random();
      const v = Math.random();
      const theta = u * 2.0 * Math.PI;
      const phi = Math.acos(2.0 * v - 1.0);
      const r = 1.18 + Math.random() * 0.55;
      particles.push({
        x: r * Math.sin(phi) * Math.cos(theta),
        y: r * Math.sin(phi) * Math.sin(theta),
        z: r * Math.cos(phi),
        size: 0.7 + Math.random() * 1.4,
        hue: Math.random() > 0.5 ? "96, 165, 250" : "14, 165, 233",
        alphaBase: 0.16 + Math.random() * 0.3,
      });
    }

    const resize = () => {
      const rect = canvas.parentElement?.getBoundingClientRect();
      width = rect ? rect.width : window.innerWidth;
      height = rect ? rect.height : window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const handlePointerMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      pointer.targetX = Math.max(-1, Math.min(1, nx));
      pointer.targetY = Math.max(-1, Math.min(1, ny));
    };

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 }
    );
    observer.observe(canvas);

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", handlePointerMove, { passive: true });

    let angleY = 0;
    let angleX = 0.25;

    const drawFrame = () => {
      ctx.clearRect(0, 0, width, height);

      const cx = width / 2;
      const cy = height * 0.46;
      const sphereRadius = Math.min(width, height) * 0.39;
      const focal = sphereRadius * 2.6;

      // Smooth pointer damping
      pointer.x += (pointer.targetX - pointer.x) * 0.04;
      pointer.y += (pointer.targetY - pointer.y) * 0.04;

      if (!prefersReducedMotion) {
        angleY += 0.0026;
      }

      const rotY = angleY + pointer.x * 0.35;
      const rotX = angleX + pointer.y * 0.22;

      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);
      const cosX = Math.cos(rotX);
      const sinX = Math.sin(rotX);

      // Subtle atmospheric blue core glow
      const glow = ctx.createRadialGradient(
        cx,
        cy,
        sphereRadius * 0.08,
        cx,
        cy,
        sphereRadius * 1.35
      );
      glow.addColorStop(0, "rgba(37, 99, 235, 0.22)");
      glow.addColorStop(0.5, "rgba(14, 165, 233, 0.09)");
      glow.addColorStop(1, "rgba(6, 10, 19, 0)");
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, width, height);

      // Draw subtle tilted orbital rings for true 3D depth
      const ringSpecs = [
        { rx: sphereRadius * 1.16, ry: sphereRadius * 0.34, tilt: -0.28 + pointer.x * 0.06, opacity: 0.14 },
        { rx: sphereRadius * 1.34, ry: sphereRadius * 0.42, tilt: 0.34 - pointer.y * 0.05, opacity: 0.08 },
      ];

      for (const ring of ringSpecs) {
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(ring.tilt);
        ctx.beginPath();
        ctx.ellipse(0, 0, ring.rx, ring.ry, 0, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(56, 189, 248, ${ring.opacity})`;
        ctx.lineWidth = 1;
        ctx.stroke();
        ctx.restore();
      }

      // Project & sort particles back-to-front
      const projected = [];
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        // Rotate around Y
        const x1 = p.x * cosY - p.z * sinY;
        const z1 = p.z * cosY + p.x * sinY;

        // Rotate around X
        const y2 = p.y * cosX - z1 * sinX;
        const z2 = z1 * cosX + p.y * sinX;

        const px = x1 * sphereRadius;
        const py = y2 * sphereRadius;
        const pz = z2 * sphereRadius;

        const scale = focal / (focal + pz + sphereRadius * 0.8);
        const sx = cx + px * scale;
        const sy = cy + py * scale;
        const depthNorm = (z2 + 1.5) / 3; // ~0 (back) to ~1 (front)

        projected.push({
          sx,
          sy,
          z: z2,
          scale,
          size: p.size * scale,
          hue: p.hue,
          alpha: Math.max(0.08, Math.min(0.95, p.alphaBase * (0.35 + depthNorm * 0.85))),
        });
      }

      projected.sort((a, b) => a.z - b.z);

      for (let i = 0; i < projected.length; i++) {
        const pt = projected[i];
        ctx.beginPath();
        ctx.arc(pt.sx, pt.sy, pt.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${pt.hue}, ${pt.alpha.toFixed(3)})`;
        ctx.fill();
      }
    };

    const tick = () => {
      if (isVisible) {
        drawFrame();
      }
      if (!prefersReducedMotion) {
        animationId = window.requestAnimationFrame(tick);
      }
    };

    drawFrame();
    if (!prefersReducedMotion) {
      animationId = window.requestAnimationFrame(tick);
    }

    return () => {
      if (animationId) window.cancelAnimationFrame(animationId);
      observer.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", handlePointerMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 w-full h-full"
    />
  );
};

export default ParticleSphere3D;
