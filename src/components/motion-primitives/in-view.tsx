import React, { useRef } from 'react';
import {
  motion,
  useInView,
  useReducedMotion,
  type Transition,
  type UseInViewOptions,
  type Variants,
} from 'motion/react';

interface InViewProps {
  children: React.ReactNode;
  variants?: Variants;
  transition?: Transition;
  viewOptions?: UseInViewOptions;
  className?: string;
  as?: 'div' | 'section' | 'article' | 'li';
}

const defaultVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

export function InView({
  children,
  variants = defaultVariants,
  transition = { duration: 0.45, ease: [0.16, 1, 0.3, 1] },
  viewOptions = { once: true, amount: 0.15 },
  className = '',
  as = 'div',
}: InViewProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, viewOptions);
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    const StaticTag = as;
    return <StaticTag className={className}>{children}</StaticTag>;
  }

  const MotionTag = motion[as] as React.ComponentType<
    React.ComponentPropsWithoutRef<typeof motion.div> & {
      ref?: React.Ref<HTMLDivElement>;
    }
  >;

  return (
    <MotionTag
      ref={ref}
      initial="hidden"
      animate={isInView ? 'visible' : 'hidden'}
      variants={variants}
      transition={transition}
      className={className}
    >
      {children}
    </MotionTag>
  );
}
