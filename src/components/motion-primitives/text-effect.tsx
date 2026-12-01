import React from 'react';
import { motion, useReducedMotion, type Variants } from 'motion/react';

type PresetType = 'fade-in-blur' | 'fade-in' | 'slide';

interface TextEffectProps {
  children: string;
  per?: 'word' | 'char' | 'line';
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'p' | 'span' | 'div';
  className?: string;
  preset?: PresetType;
  delay?: number;
  speedReveal?: number;
}

const defaultContainerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: (delay: number = 0) => ({
    opacity: 1,
    transition: {
      staggerChildren: 0.045,
      delayChildren: delay,
    },
  }),
};

const getItemVariants = (preset: PresetType): Variants => {
  switch (preset) {
    case 'fade-in-blur':
      return {
        hidden: { opacity: 0, y: 14, filter: 'blur(6px)' },
        visible: {
          opacity: 1,
          y: 0,
          filter: 'blur(0px)',
          transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] },
        },
      };
    case 'slide':
      return {
        hidden: { opacity: 0, y: 18 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.4, ease: [0.16, 1, 0.3, 1] },
        },
      };
    case 'fade-in':
    default:
      return {
        hidden: { opacity: 0 },
        visible: {
          opacity: 1,
          transition: { duration: 0.35, ease: 'easeOut' },
        },
      };
  }
};

export function TextEffect({
  children,
  per = 'word',
  as = 'p',
  className = '',
  preset = 'fade-in-blur',
  delay = 0,
  speedReveal = 1,
}: TextEffectProps) {
  const shouldReduceMotion = useReducedMotion();
  const MotionTag = motion[as];

  if (shouldReduceMotion) {
    const StaticTag = as;
    return <StaticTag className={className}>{children}</StaticTag>;
  }

  const segments =
    per === 'line'
      ? children.split('\n')
      : per === 'char'
        ? children.split('')
        : children.split(/(\s+)/);

  const itemVariants = getItemVariants(preset);
  const containerVariants: Variants = {
    hidden: defaultContainerVariants.hidden,
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: (per === 'char' ? 0.02 : 0.04) / speedReveal,
        delayChildren: delay,
      },
    },
  };

  return (
    <MotionTag
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className={className}
      aria-label={children}
    >
      {segments.map((segment, index) => {
        if (/^\s+$/.test(segment)) {
          return (
            <span key={`space-${index}`} aria-hidden="true">
              {segment}
            </span>
          );
        }

        return (
          <motion.span
            key={`seg-${index}`}
            variants={itemVariants}
            className={per === 'line' ? 'block' : 'inline-block'}
            aria-hidden="true"
          >
            {segment}
          </motion.span>
        );
      })}
    </MotionTag>
  );
}
