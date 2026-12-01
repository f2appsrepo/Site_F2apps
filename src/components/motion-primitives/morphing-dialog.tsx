import React, {
  createContext,
  useContext,
  useEffect,
  useId,
  useRef,
  useState,
} from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion, MotionConfig, type Transition } from 'motion/react';
import { X } from 'lucide-react';

interface MorphingDialogContextType {
  isOpen: boolean;
  setIsOpen: React.Dispatch<React.SetStateAction<boolean>>;
  uniqueId: string;
  triggerRef: React.RefObject<HTMLButtonElement | null>;
}

const MorphingDialogContext = createContext<MorphingDialogContextType | null>(null);

function useMorphingDialog() {
  const context = useContext(MorphingDialogContext);
  if (!context) {
    throw new Error('useMorphingDialog must be used within a MorphingDialogProvider');
  }
  return context;
}

interface MorphingDialogProps {
  children: React.ReactNode;
  transition?: Transition;
}

export function MorphingDialog({
  children,
  transition = { type: 'spring', bounce: 0.12, duration: 0.4 },
}: MorphingDialogProps) {
  const [isOpen, setIsOpen] = useState(false);
  const uniqueId = useId();
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  return (
    <MorphingDialogContext.Provider value={{ isOpen, setIsOpen, uniqueId, triggerRef }}>
      <MotionConfig transition={transition}>{children}</MotionConfig>
    </MorphingDialogContext.Provider>
  );
}

interface MorphingDialogTriggerProps {
  children: React.ReactNode;
  className?: string;
}

export function MorphingDialogTrigger({
  children,
  className = '',
}: MorphingDialogTriggerProps) {
  const { setIsOpen, uniqueId, triggerRef } = useMorphingDialog();

  return (
    <motion.button
      ref={triggerRef}
      type="button"
      layoutId={`dialog-${uniqueId}`}
      onClick={() => setIsOpen(true)}
      className={className}
    >
      {children}
    </motion.button>
  );
}

interface MorphingDialogContainerProps {
  children: React.ReactNode;
}

export function MorphingDialogContainer({ children }: MorphingDialogContainerProps) {
  const { isOpen, setIsOpen } = useMorphingDialog();

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsOpen(false);
      }
    };
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, setIsOpen]);

  if (typeof document === 'undefined') return null;

  return createPortal(
    <AnimatePresence initial={false} mode="sync">
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 bg-[#10122B]/75 backdrop-blur-sm"
          />
          <div className="relative z-10 flex max-h-[90vh] w-full max-w-2xl items-center justify-center">
            {children}
          </div>
        </div>
      )}
    </AnimatePresence>,
    document.body,
  );
}

interface MorphingDialogContentProps {
  children: React.ReactNode;
  className?: string;
}

export function MorphingDialogContent({
  children,
  className = '',
}: MorphingDialogContentProps) {
  const { uniqueId } = useMorphingDialog();

  return (
    <motion.div
      layoutId={`dialog-${uniqueId}`}
      role="dialog"
      aria-modal="true"
      className={`relative max-h-[90vh] w-full overflow-y-auto ${className}`}
    >
      {children}
    </motion.div>
  );
}

export function MorphingDialogTitle({
  children,
  className = '',
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const { uniqueId } = useMorphingDialog();
  return (
    <motion.h3 layoutId={`dialog-title-${uniqueId}`} className={className}>
      {children}
    </motion.h3>
  );
}

export function MorphingDialogSubtitle({
  children,
  className = '',
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const { uniqueId } = useMorphingDialog();
  return (
    <motion.p layoutId={`dialog-subtitle-${uniqueId}`} className={className}>
      {children}
    </motion.p>
  );
}

export function MorphingDialogDescription({
  children,
  className = '',
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 8 }}
      transition={{ duration: 0.25 }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function MorphingDialogClose({ className = '' }: { className?: string }) {
  const { setIsOpen } = useMorphingDialog();

  return (
    <button
      type="button"
      onClick={() => setIsOpen(false)}
      aria-label="Fechar janela"
      className={`inline-flex h-10 w-10 items-center justify-center rounded-lg border border-current/15 transition-colors hover:bg-current/10 focus-visible:outline-2 focus-visible:outline-offset-2 ${className}`}
    >
      <X className="h-5 w-5" />
    </button>
  );
}
