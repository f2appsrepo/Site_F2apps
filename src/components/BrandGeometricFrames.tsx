import { motion, useReducedMotion } from 'motion/react';

interface BrandGeometricFramesProps {
  variant?: 'dark' | 'light';
  className?: string;
}

export function BrandGeometricFrames({
  variant = 'light',
  className = '',
}: BrandGeometricFramesProps) {
  const shouldReduceMotion = useReducedMotion();
  const primaryStroke = variant === 'dark' ? '#FFFFFF' : '#171A3B';

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    >
      <svg
        viewBox="0 0 320 320"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-full w-full"
      >
        {/* Verde Claro square */}
        <motion.rect
          x="52"
          y="52"
          width="216"
          height="216"
          stroke="#7FC6A4"
          strokeWidth="2.5"
          style={{ originX: '160px', originY: '160px' }}
          initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.94 }}
          whileInView={
            shouldReduceMotion
              ? { opacity: 0.9, scale: 1 }
              : {
                  opacity: 0.9,
                  scale: 1,
                  rotate: [0, 360],
                }
          }
          viewport={{ once: true }}
          transition={
            shouldReduceMotion
              ? { duration: 0.4 }
              : {
                  opacity: { duration: 0.7 },
                  scale: { duration: 0.7, ease: [0.16, 1, 0.3, 1] },
                  rotate: { duration: 54, repeat: Infinity, ease: 'linear' },
                }
          }
        />

        {/* Amarelo Suave rotated square */}
        <motion.rect
          x="52"
          y="52"
          width="216"
          height="216"
          stroke="#F4DC4C"
          strokeWidth="2.5"
          style={{ originX: '160px', originY: '160px' }}
          initial={shouldReduceMotion ? { rotate: 14 } : { opacity: 0, rotate: 14 }}
          whileInView={
            shouldReduceMotion
              ? { opacity: 0.9, rotate: 14 }
              : {
                  opacity: 0.9,
                  rotate: [14, -346],
                }
          }
          viewport={{ once: true }}
          transition={
            shouldReduceMotion
              ? { duration: 0.4 }
              : {
                  opacity: { duration: 0.85, delay: 0.1 },
                  rotate: { duration: 68, repeat: Infinity, ease: 'linear' },
                }
          }
        />

        {/* Azul Escuro / Branco rotated square */}
        <motion.rect
          x="52"
          y="52"
          width="216"
          height="216"
          stroke={primaryStroke}
          strokeWidth="2.5"
          style={{ originX: '160px', originY: '160px' }}
          initial={shouldReduceMotion ? { rotate: 29 } : { opacity: 0, rotate: 29 }}
          whileInView={
            shouldReduceMotion
              ? { opacity: variant === 'dark' ? 0.85 : 1, rotate: 29 }
              : {
                  opacity: variant === 'dark' ? 0.85 : 1,
                  rotate: [29, 389],
                }
          }
          viewport={{ once: true }}
          transition={
            shouldReduceMotion
              ? { duration: 0.4 }
              : {
                  opacity: { duration: 1, delay: 0.18 },
                  rotate: { duration: 82, repeat: Infinity, ease: 'linear' },
                }
          }
        />
      </svg>
    </div>
  );
}
