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
          initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.94 }}
          whileInView={{ opacity: 0.9, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        />

        {/* Amarelo Suave rotated square */}
        <motion.rect
          x="52"
          y="52"
          width="216"
          height="216"
          stroke="#F4DC4C"
          strokeWidth="2.5"
          transform="rotate(14 160 160)"
          initial={shouldReduceMotion ? false : { opacity: 0, rotate: 6 }}
          whileInView={{ opacity: 0.9, rotate: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.85, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
        />

        {/* Azul Escuro / Branco rotated square */}
        <motion.rect
          x="52"
          y="52"
          width="216"
          height="216"
          stroke={primaryStroke}
          strokeWidth="2.5"
          transform="rotate(29 160 160)"
          initial={shouldReduceMotion ? false : { opacity: 0, rotate: -6 }}
          whileInView={{ opacity: variant === 'dark' ? 0.85 : 1, rotate: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
        />
      </svg>
    </div>
  );
}
