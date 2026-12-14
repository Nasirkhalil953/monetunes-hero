import { useEffect, useRef, type RefObject } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, m, useReducedMotion } from 'framer-motion';
import { calculatorLink, primaryLinks, trailingLinks, useCaseLinks } from './navLinks';
import { ButtonLink } from '../ui/Button';
import { easeOutExpo } from '../../lib/motion';

interface MobileMenuProps {
  id: string;
  open: boolean;
  onClose: () => void;
  toggleRef: RefObject<HTMLButtonElement | null>;
}

const FOCUSABLE = 'a[href], button:not([disabled])';

export function MobileMenu({ id, open, onClose, toggleRef }: MobileMenuProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (!open) return;

    const { overflow } = document.body.style;
    document.body.style.overflow = 'hidden';
    panelRef.current?.querySelector<HTMLElement>(FOCUSABLE)?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
        toggleRef.current?.focus();
        return;
      }
      if (event.key !== 'Tab' || !panelRef.current) return;

      // trap focus between the toggle and the panel while open
      const items = [
        toggleRef.current,
        ...panelRef.current.querySelectorAll<HTMLElement>(FOCUSABLE),
      ].filter((el): el is HTMLElement => el !== null);
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last?.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first?.focus();
      }
    };

    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = overflow;
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose, toggleRef]);

  const linkClass =
    'block rounded-sm py-3 text-lg font-medium text-fg-primary transition-colors hover:text-accent-bright';

  return (
    <AnimatePresence>
      {open && (
        <m.div
          ref={panelRef}
          id={id}
          className="fixed inset-x-0 bottom-0 top-header z-40 overflow-y-auto border-t border-line bg-canvas lg:hidden"
          initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -12 }}
          transition={{ duration: 0.28, ease: easeOutExpo }}
        >
          <nav aria-label="Mobile" className="mx-auto flex max-w-content flex-col gap-8 px-6 py-6">
            <ul className="divide-y divide-line">
              {primaryLinks.map((link) => (
                <li key={link.href}>
                  <Link to={link.href} className={linkClass} onClick={onClose}>
                    {link.label}
                  </Link>
                </li>
              ))}
              <li className="py-3">
                <p className="text-eyebrow uppercase text-fg-secondary">Use Cases</p>
                <ul className="mt-1">
                  {useCaseLinks.map((link) => (
                    <li key={link.href}>
                      <Link
                        to={link.href}
                        onClick={onClose}
                        className="block rounded-sm py-2 text-base text-fg-secondary transition-colors hover:text-fg-primary"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </li>
              {trailingLinks.map((link) => (
                <li key={link.href}>
                  <Link to={link.href} className={linkClass} onClick={onClose}>
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  to={calculatorLink.href}
                  onClick={onClose}
                  className="block rounded-sm py-3 text-lg font-semibold text-accent-bright"
                >
                  {calculatorLink.label}
                </Link>
              </li>
            </ul>

            <div className="flex flex-col gap-3">
              <ButtonLink href="/#book-a-demo" size="lg" onClick={onClose}>
                Book a demo
              </ButtonLink>
              <div className="grid grid-cols-2 gap-3">
                <ButtonLink href="/#sign-in" variant="outline" size="lg" onClick={onClose}>
                  Sign in
                </ButtonLink>
                <ButtonLink href="/#sign-up" variant="outline" size="lg" onClick={onClose}>
                  Sign up
                </ButtonLink>
              </div>
            </div>
          </nav>
        </m.div>
      )}
    </AnimatePresence>
  );
}
