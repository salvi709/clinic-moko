import { ReactNode, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { VEYRA_EASE } from './MotionPrimitives';

interface ReusableModalProps {
  isOpen: boolean;
  onClose: () => void;
  titleId: string;
  descriptionId?: string;
  title: string;
  subtitle?: string;
  kicker?: string;
  headerMedia?: ReactNode;
  maxWidthClass?: string;
  variant?: 'center' | 'drawer';
  closeLabel?: string;
  children: ReactNode;
}

const FOCUSABLE_SELECTOR = [
  'a[href]',
  'button:not([disabled])',
  'textarea:not([disabled])',
  'input:not([disabled])',
  'select:not([disabled])',
  '[tabindex]:not([tabindex="-1"])',
].join(', ');

export function ReusableModal({
  isOpen,
  onClose,
  titleId,
  descriptionId,
  title,
  subtitle,
  kicker,
  headerMedia,
  maxWidthClass = 'max-w-xl',
  variant = 'center',
  closeLabel = 'Close dialog',
  children,
}: ReusableModalProps) {
  const prefersReducedMotion = useReducedMotion();
  const panelRef = useRef<HTMLDivElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  // Lock background scrolling and manage focus restoration
  useEffect(() => {
    if (!isOpen) return;

    previousFocusRef.current =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;

    const originalOverflow = document.body.style.overflow;
    const originalPaddingRight = document.body.style.paddingRight;
    const scrollbarWidth =
      window.innerWidth - document.documentElement.clientWidth;

    document.body.style.overflow = 'hidden';
    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`;
    }

    const focusTimer = window.setTimeout(() => {
      const panel = panelRef.current;
      if (!panel) return;
      const firstFocusable = panel.querySelector<HTMLElement>(
        'input:not([disabled]), select:not([disabled]), textarea:not([disabled]), button:not([disabled])'
      );
      if (firstFocusable) {
        firstFocusable.focus();
      } else {
        panel.focus();
      }
    }, 20);

    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = originalOverflow;
      document.body.style.paddingRight = originalPaddingRight;
      if (
        previousFocusRef.current &&
        typeof previousFocusRef.current.focus === 'function'
      ) {
        previousFocusRef.current.focus();
      }
    };
  }, [isOpen]);

  // Handle Escape key and focus trapping inside modal
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key === 'Tab') {
        const panel = panelRef.current;
        if (!panel) return;
        const focusables = Array.from(
          panel.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)
        ).filter((el) => el.offsetParent !== null);

        if (focusables.length === 0) {
          event.preventDefault();
          return;
        }

        const first = focusables[0];
        const last = focusables[focusables.length - 1];

        if (event.shiftKey) {
          if (
            document.activeElement === first ||
            !panel.contains(document.activeElement)
          ) {
            event.preventDefault();
            last.focus();
          }
        } else if (
          document.activeElement === last ||
          !panel.contains(document.activeElement)
        ) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (typeof document === 'undefined') return null;

  const isDrawer = variant === 'drawer';

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <div
          className={`fixed inset-0 z-50 flex ${
            isDrawer
              ? 'justify-end items-stretch'
              : 'items-center justify-center p-4 sm:p-6'
          }`}
        >
          {/* Backdrop */}
          <motion.div
            aria-hidden="true"
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0 }}
            transition={{ duration: 0.2, ease: VEYRA_EASE }}
            onClick={onClose}
            className="fixed inset-0 bg-deep-teal/60 backdrop-blur-[3px]"
          />

          {/* Modal Panel */}
          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            aria-describedby={descriptionId}
            tabIndex={-1}
            onClick={(e) => e.stopPropagation()}
            initial={
              prefersReducedMotion
                ? false
                : isDrawer
                  ? { opacity: 0, x: 28 }
                  : { opacity: 0, y: 14, scale: 0.98 }
            }
            animate={
              isDrawer
                ? { opacity: 1, x: 0 }
                : { opacity: 1, y: 0, scale: 1 }
            }
            exit={
              prefersReducedMotion
                ? { opacity: 0 }
                : isDrawer
                  ? { opacity: 0, x: 24 }
                  : { opacity: 0, y: 10, scale: 0.985 }
            }
            transition={{ duration: 0.22, ease: VEYRA_EASE }}
            className={`relative z-10 w-full bg-surface text-on-surface border border-outline shadow-2xl focus:outline-none ${
              isDrawer
                ? 'max-w-xs h-full overflow-y-auto overscroll-contain border-l border-y-0 border-r-0 p-8'
                : `${maxWidthClass} rounded-lg max-h-[90vh] max-h-[90dvh] overflow-y-auto overscroll-contain p-6 sm:p-8`
            }`}
          >
            <header className="flex items-start justify-between gap-4 mb-6 pb-4 border-b border-outline-variant">
              <div className="flex items-start gap-4 min-w-0">
                {headerMedia}
                <div className="flex flex-col gap-1 min-w-0">
                  {kicker && (
                    <span className="font-label text-label-sm uppercase text-on-surface-variant">
                      {kicker}
                    </span>
                  )}
                  <h2
                    id={titleId}
                    className={
                      isDrawer
                        ? 'font-title text-title-lg text-deep-teal'
                        : 'font-headline text-headline-md text-deep-teal'
                    }
                  >
                    {title}
                  </h2>
                  {subtitle && (
                    <p
                      id={descriptionId}
                      className="font-body text-body-sm text-on-surface-variant text-pretty"
                    >
                      {subtitle}
                    </p>
                  )}
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label={closeLabel}
                className="inline-flex items-center justify-center w-11 h-11 shrink-0 rounded-full border border-outline text-on-surface hover:bg-surface-container transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <span
                  className="material-symbols-outlined text-title-md"
                  aria-hidden="true"
                >
                  close
                </span>
              </button>
            </header>

            {children}
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body
  );
}
