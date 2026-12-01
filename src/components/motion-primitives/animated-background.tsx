import React, { useId, useState } from 'react';
import { AnimatePresence, motion, type Transition } from 'motion/react';

interface AnimatedBackgroundProps {
  children: React.ReactElement<{
    'data-id': string;
    'data-checked'?: string;
    className?: string;
    onClick?: () => void;
    onMouseEnter?: () => void;
    children?: React.ReactNode;
  }>[];
  defaultValue?: string;
  onValueChange?: (newActiveId: string | null) => void;
  className?: string;
  transition?: Transition;
  enableHover?: boolean;
}

export function AnimatedBackground({
  children,
  defaultValue,
  onValueChange,
  className = '',
  transition = { type: 'spring', bounce: 0.2, duration: 0.35 },
  enableHover = false,
}: AnimatedBackgroundProps) {
  const [activeId, setActiveId] = useState<string | null>(defaultValue ?? null);
  const uniqueId = useId();

  const handleSetActiveId = (id: string | null) => {
    setActiveId(id);
    onValueChange?.(id);
  };

  return (
    <>
      {React.Children.map(children, (child, index) => {
        const id = child.props['data-id'];
        const isActive = activeId === id;

        const interactionProps = enableHover
          ? {
              onMouseEnter: () => handleSetActiveId(id),
              onMouseLeave: () => handleSetActiveId(null),
            }
          : {
              onClick: () => {
                handleSetActiveId(id);
                child.props.onClick?.();
              },
            };

        return React.cloneElement(
          child,
          {
            key: id ?? index,
            className: `relative inline-flex ${child.props.className ?? ''}`,
            'data-checked': isActive ? 'true' : 'false',
            ...interactionProps,
          },
          <>
            <AnimatePresence initial={false}>
              {isActive && (
                <motion.div
                  layoutId={`animated-bg-${uniqueId}`}
                  className={`absolute inset-0 ${className}`}
                  transition={transition}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                />
              )}
            </AnimatePresence>
            <span className="relative z-10 flex w-full items-center justify-center">
              {child.props.children}
            </span>
          </>,
        );
      })}
    </>
  );
}
