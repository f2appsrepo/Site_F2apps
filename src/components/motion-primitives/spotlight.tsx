import React, { useRef, useState } from 'react';
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'motion/react';

interface SpotlightProps {
  className?: string;
  size?: number;
  color?: string;
}

export function Spotlight({
  className = '',
  size = 280,
  color = 'rgba(127, 198, 164, 0.22)',
}: SpotlightProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const mouseX = useMotionValue(-size);
  const mouseY = useMotionValue(-size);

  const smoothX = useSpring(mouseX, { stiffness: 320, damping: 32, mass: 0.4 });
  const smoothY = useSpring(mouseY, { stiffness: 320, damping: 32, mass: 0.4 });

  const background = useMotionTemplate`radial-gradient(${size}px circle at ${smoothX}px ${smoothY}px, ${color}, transparent 75%)`;

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    const parent = containerRef.current?.parentElement;
    if (!parent) return;
    const rect = parent.getBoundingClientRect();
    mouseX.set(event.clientX - rect.left);
    mouseY.set(event.clientY - rect.top);
  };

  if (shouldReduceMotion) {
    return null;
  }

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden rounded-[inherit]"
    >
      <motion.div
        className={`absolute inset-0 transition-opacity duration-200 ${
          isHovered ? 'opacity-100' : 'opacity-0'
        } ${className}`}
        style={{ background }}
      />
    </div>
  );
}

interface SpotlightCardProps {
  children: React.ReactNode;
  className?: string;
  spotlightColor?: string;
  borderGlowColor?: string;
  size?: number;
}

export function SpotlightCard({
  children,
  className = '',
  spotlightColor = 'rgba(127, 198, 164, 0.14)',
  borderGlowColor = 'rgba(127, 198, 164, 0.55)',
  size = 320,
}: SpotlightCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const mouseX = useMotionValue(-size);
  const mouseY = useMotionValue(-size);

  const smoothX = useSpring(mouseX, { stiffness: 340, damping: 34, mass: 0.4 });
  const smoothY = useSpring(mouseY, { stiffness: 340, damping: 34, mass: 0.4 });

  const surfaceGlow = useMotionTemplate`radial-gradient(${size}px circle at ${smoothX}px ${smoothY}px, ${spotlightColor}, transparent 75%)`;
  const borderGlow = useMotionTemplate`radial-gradient(${size * 0.85}px circle at ${smoothX}px ${smoothY}px, ${borderGlowColor}, transparent 70%)`;

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    if (shouldReduceMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    mouseX.set(event.clientX - rect.left);
    mouseY.set(event.clientY - rect.top);
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`relative overflow-hidden ${className}`}
    >
      {!shouldReduceMotion && (
        <>
          <motion.div
            aria-hidden="true"
            className={`pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-200 ${
              isHovered ? 'opacity-100' : 'opacity-0'
            }`}
            style={{ background: surfaceGlow }}
          />
          <motion.div
            aria-hidden="true"
            className={`pointer-events-none absolute inset-0 rounded-[inherit] p-[1px] transition-opacity duration-200 ${
              isHovered ? 'opacity-100' : 'opacity-0'
            }`}
            style={{
              background: borderGlow,
              WebkitMask:
                'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
              WebkitMaskComposite: 'xor',
              maskComposite: 'exclude',
            }}
          />
        </>
      )}
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}
