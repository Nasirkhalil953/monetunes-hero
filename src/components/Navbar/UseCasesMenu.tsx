import { useEffect, useId, useRef, useState, type KeyboardEvent } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, m } from 'framer-motion';
import { ChevronDown } from './icons';
import { useCaseLinks } from './navLinks';
import { navLinkClass } from './navStyles';
import { cn } from '../../lib/cn';
import { easeOutExpo } from '../../lib/motion';

export function UseCasesMenu() {
  const [open, setOpen] = useState(false);
  const menuId = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const itemRefs = useRef<Array<HTMLAnchorElement | null>>([]);
  const focusFirstOnOpen = useRef(false);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener('pointerdown', onPointerDown);
    return () => document.removeEventListener('pointerdown', onPointerDown);
  }, [open]);

  useEffect(() => {
    if (open && focusFirstOnOpen.current) {
      focusFirstOnOpen.current = false;
      itemRefs.current[0]?.focus();
    }
  }, [open]);

  const focusItem = (index: number) => {
    const count = useCaseLinks.length;
    itemRefs.current[(index + count) % count]?.focus();
  };

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const current = itemRefs.current.indexOf(document.activeElement as HTMLAnchorElement);
    switch (event.key) {
      case 'Escape':
        if (!open) return;
        event.preventDefault();
        setOpen(false);
        buttonRef.current?.focus();
        break;
      case 'ArrowDown':
        event.preventDefault();
        if (!open) {
          focusFirstOnOpen.current = true;
          setOpen(true);
        } else {
          focusItem(current + 1);
        }
        break;
      case 'ArrowUp':
        if (!open) return;
        event.preventDefault();
        focusItem(current <= 0 ? useCaseLinks.length - 1 : current - 1);
        break;
    }
  };

  return (
    <div
      ref={rootRef}
      className="relative"
      onKeyDown={onKeyDown}
      onBlur={(event) => {
        if (!rootRef.current?.contains(event.relatedTarget as Node | null)) setOpen(false);
      }}
    >
      <button
        ref={buttonRef}
        type="button"
        className={navLinkClass}
        aria-expanded={open}
        aria-controls={menuId}
        onClick={() => setOpen((value) => !value)}
      >
        Use Cases
        <ChevronDown
          className={cn('size-3.5 transition-transform duration-200', open && 'rotate-180')}
        />
      </button>

      <AnimatePresence>
        {open && (
          <m.div
            id={menuId}
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18, ease: easeOutExpo }}
            className="absolute left-0 top-full z-50 mt-2 w-60 rounded-sm border border-line bg-surface p-1.5 shadow-2xl shadow-black/60"
          >
            <ul>
              {useCaseLinks.map((link, index) => (
                <li key={link.href}>
                  <Link
                    ref={(node) => {
                      itemRefs.current[index] = node;
                    }}
                    to={link.href}
                    onClick={() => setOpen(false)}
                    className="block rounded-sm px-3 py-2.5 text-sm text-fg-secondary transition-colors hover:bg-surface-raised hover:text-fg-primary"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </m.div>
        )}
      </AnimatePresence>
    </div>
  );
}
