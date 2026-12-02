import { useEffect, useRef } from 'react';
import { useReducedMotion } from 'motion/react';

interface NodePoint {
  baseX: number;
  baseY: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  phase: number;
  size: number;
  isSquare: boolean;
  isAccentYellow: boolean;
}

interface DataPulse {
  fromIdx: number;
  toIdx: number;
  progress: number;
  speed: number;
  color: string;
}

export function TechInteractiveBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const parent = canvas.parentElement;
    if (!parent) return;

    let animationFrameId = 0;
    let width = 0;
    let height = 0;
    let dpr = 1;
    let nodes: NodePoint[] = [];
    let pulses: DataPulse[] = [];

    const pointer = {
      x: -9999,
      y: -9999,
      smoothX: -9999,
      smoothY: -9999,
      active: false,
    };

    const buildNodes = () => {
      const spacing = width < 640 ? 68 : 76;
      const cols = Math.ceil(width / spacing) + 1;
      const rows = Math.ceil(height / spacing) + 1;
      const offsetX = (width - (cols - 1) * spacing) / 2;
      const offsetY = (height - (rows - 1) * spacing) / 2;

      nodes = [];
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const jitterX = Math.sin(r * 1.7 + c * 2.3) * 14;
          const jitterY = Math.cos(c * 1.9 + r * 2.1) * 14;
          const bx = offsetX + c * spacing + jitterX;
          const by = offsetY + r * spacing + jitterY;
          nodes.push({
            baseX: bx,
            baseY: by,
            x: bx,
            y: by,
            vx: 0,
            vy: 0,
            phase: (r * 0.6 + c * 0.8) % (Math.PI * 2),
            size: (r + c) % 5 === 0 ? 3.2 : 2,
            isSquare: (r * 3 + c) % 4 === 0,
            isAccentYellow: (r + c * 2) % 9 === 0,
          });
        }
      }
      pulses = [];
    };

    const resize = () => {
      const rect = parent.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      buildNodes();
    };

    const handlePointerMove = (e: PointerEvent) => {
      const rect = parent.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      if (!pointer.active) {
        pointer.smoothX = pointer.x;
        pointer.smoothY = pointer.y;
        pointer.active = true;
      }
    };

    const handlePointerLeave = () => {
      pointer.active = false;
    };

    resize();

    if (shouldReduceMotion) {
      ctx.clearRect(0, 0, width, height);
      ctx.strokeStyle = 'rgba(127, 198, 164, 0.08)';
      ctx.lineWidth = 1;
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        ctx.fillStyle = n.isAccentYellow
          ? 'rgba(244, 220, 76, 0.25)'
          : 'rgba(127, 198, 164, 0.25)';
        ctx.fillRect(n.x - 1.5, n.y - 1.5, 3, 3);
      }
      window.addEventListener('resize', resize);
      return () => window.removeEventListener('resize', resize);
    }

    parent.addEventListener('pointermove', handlePointerMove, { passive: true });
    parent.addEventListener('pointerleave', handlePointerLeave);
    window.addEventListener('resize', resize);

    let time = 0;
    const interactionRadius = 210;
    const connectionRadius = 118;

    const render = () => {
      time += 0.016;
      ctx.clearRect(0, 0, width, height);

      // Smooth cursor tracking or gentle autonomous orbit when idle
      const targetX = pointer.active
        ? pointer.x
        : width * 0.68 + Math.cos(time * 0.45) * Math.min(width * 0.16, 150);
      const targetY = pointer.active
        ? pointer.y
        : height * 0.48 + Math.sin(time * 0.55) * Math.min(height * 0.14, 95);

      if (pointer.smoothX < -500) {
        pointer.smoothX = targetX;
        pointer.smoothY = targetY;
      } else {
        pointer.smoothX += (targetX - pointer.smoothX) * 0.1;
        pointer.smoothY += (targetY - pointer.smoothY) * 0.1;
      }

      const cx = pointer.smoothX;
      const cy = pointer.smoothY;

      // Ambient technological spotlight gradient following cursor
      const radial = ctx.createRadialGradient(cx, cy, 8, cx, cy, interactionRadius * 1.35);
      radial.addColorStop(0, 'rgba(127, 198, 164, 0.16)');
      radial.addColorStop(0.45, 'rgba(127, 198, 164, 0.05)');
      radial.addColorStop(1, 'rgba(23, 26, 59, 0)');
      ctx.fillStyle = radial;
      ctx.fillRect(0, 0, width, height);

      // Update nodes with gentle drift + cursor magnetic field
      for (let i = 0; i < nodes.length; i++) {
        const node = nodes[i];
        const driftX = Math.sin(time * 0.9 + node.phase) * 4.5;
        const driftY = Math.cos(time * 0.8 + node.phase) * 4.5;
        const goalX = node.baseX + driftX;
        const goalY = node.baseY + driftY;

        const dx = cx - node.x;
        const dy = cy - node.y;
        const dist = Math.hypot(dx, dy);

        let forceX = 0;
        let forceY = 0;
        if (dist > 1 && dist < interactionRadius) {
          const factor = (1 - dist / interactionRadius) * 20;
          // Subtle ripple push/pull near cursor
          forceX = -(dx / dist) * factor;
          forceY = -(dy / dist) * factor;
        }

        node.vx = (node.vx + (goalX + forceX - node.x) * 0.08) * 0.78;
        node.vy = (node.vy + (goalY + forceY - node.y) * 0.08) * 0.78;
        node.x += node.vx;
        node.y += node.vy;
      }

      // Draw dynamic lattice connections
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        const distToCursorA = Math.hypot(cx - a.x, cy - a.y);
        const nearCursorA = distToCursorA < interactionRadius;

        // Connect node directly to cursor with precision vectors inside inner zone
        if (pointer.active && distToCursorA < 155) {
          const strength = 1 - distToCursorA / 155;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(cx, cy);
          ctx.strokeStyle = a.isAccentYellow
            ? `rgba(244, 220, 76, ${strength * 0.28})`
            : `rgba(127, 198, 164, ${strength * 0.32})`;
          ctx.lineWidth = 0.9;
          ctx.stroke();
        }

        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dx = b.x - a.x;
          if (Math.abs(dx) > connectionRadius) continue;
          const dy = b.y - a.y;
          if (Math.abs(dy) > connectionRadius) continue;
          const dist = Math.hypot(dx, dy);
          if (dist > connectionRadius) continue;

          const distToCursorB = Math.hypot(cx - b.x, cy - b.y);
          const nearCursor = nearCursorA || distToCursorB < interactionRadius;
          const baseAlpha = (1 - dist / connectionRadius) * (nearCursor ? 0.36 : 0.08);

          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.strokeStyle = nearCursor
            ? `rgba(127, 198, 164, ${baseAlpha})`
            : `rgba(126, 134, 157, ${baseAlpha})`;
          ctx.lineWidth = nearCursor ? 1.15 : 0.65;
          ctx.stroke();

          // Spawn occasional light data pulse along active edges
          if (
            nearCursor &&
            pulses.length < 14 &&
            Math.random() < 0.004
          ) {
            pulses.push({
              fromIdx: i,
              toIdx: j,
              progress: 0,
              speed: 0.025 + Math.random() * 0.02,
              color: a.isAccentYellow ? '#F4DC4C' : '#7FC6A4',
            });
          }
        }
      }

      // Draw traveling data pulses
      for (let p = pulses.length - 1; p >= 0; p--) {
        const pulse = pulses[p];
        pulse.progress += pulse.speed;
        if (pulse.progress >= 1) {
          pulses.splice(p, 1);
          continue;
        }
        const from = nodes[pulse.fromIdx];
        const to = nodes[pulse.toIdx];
        if (!from || !to) {
          pulses.splice(p, 1);
          continue;
        }
        const px = from.x + (to.x - from.x) * pulse.progress;
        const py = from.y + (to.y - from.y) * pulse.progress;
        ctx.beginPath();
        ctx.arc(px, py, 2, 0, Math.PI * 2);
        ctx.fillStyle = pulse.color;
        ctx.fill();
      }

      // Draw nodes (squares matching F2 geometric identity + precision dots)
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        const distToCursor = Math.hypot(cx - n.x, cy - n.y);
        const proximity = Math.max(0, 1 - distToCursor / interactionRadius);

        if (n.isSquare) {
          const s = n.size + proximity * 3;
          ctx.save();
          ctx.translate(n.x, n.y);
          ctx.rotate(time * 0.35 + n.phase + proximity * 0.8);
          ctx.strokeStyle = n.isAccentYellow
            ? `rgba(244, 220, 76, ${0.18 + proximity * 0.65})`
            : `rgba(127, 198, 164, ${0.18 + proximity * 0.65})`;
          ctx.lineWidth = 1.1;
          ctx.strokeRect(-s, -s, s * 2, s * 2);
          ctx.restore();
        } else {
          ctx.beginPath();
          ctx.arc(n.x, n.y, n.size * (0.7 + proximity * 0.7), 0, Math.PI * 2);
          ctx.fillStyle = n.isAccentYellow
            ? `rgba(244, 220, 76, ${0.22 + proximity * 0.7})`
            : `rgba(127, 198, 164, ${0.2 + proximity * 0.72})`;
          ctx.fill();
        }
      }

      // Precision rotating geometric reticle following cursor (F2 square motif)
      if (pointer.active) {
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(time * 0.5);
        ctx.strokeStyle = 'rgba(127, 198, 164, 0.35)';
        ctx.lineWidth = 1;
        ctx.strokeRect(-14, -14, 28, 28);
        ctx.rotate(0.45);
        ctx.strokeStyle = 'rgba(244, 220, 76, 0.28)';
        ctx.strokeRect(-18, -18, 36, 36);
        ctx.restore();
      }

      animationFrameId = window.requestAnimationFrame(render);
    };

    animationFrameId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(animationFrameId);
      parent.removeEventListener('pointermove', handlePointerMove);
      parent.removeEventListener('pointerleave', handlePointerLeave);
      window.removeEventListener('resize', resize);
    };
  }, [shouldReduceMotion]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 h-full w-full"
    />
  );
}
