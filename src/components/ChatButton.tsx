import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { AnimatePresence, m } from 'framer-motion';
import { LogoGlyph } from './ui/LogoGlyph';
import { cn } from '../lib/cn';
import { easeOutExpo } from '../lib/motion';

function useRevealAfter(selector: string) {
  const ref = useRef<HTMLDivElement>(null);
  const { pathname } = useLocation();
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    let frame = 0;
    const check = () => {
      frame = 0;
      const target = document.querySelector(selector)?.getBoundingClientRect();
      const self = ref.current?.getBoundingClientRect();
      setRevealed(!target || !self || target.bottom <= self.top - 8);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(check);
    };
    schedule();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, [selector, pathname]);

  return { ref, revealed };
}

export function ChatButton() {
  const [open, setOpen] = useState(false);
  const { ref, revealed } = useRevealAfter('[data-clear-fab]');

  useEffect(() => {
    if (!open) return;
    const timer = window.setTimeout(() => setOpen(false), 4000);
    return () => window.clearTimeout(timer);
  }, [open]);

  return (
    <div
      ref={ref}
      className={cn(
        'fab-position fixed z-30 flex flex-col items-end gap-3 transition-[opacity,transform,visibility] duration-200 ease-out-expo',
        !revealed && 'max-md:invisible max-md:translate-y-3 max-md:opacity-0',
      )}
    >
      <AnimatePresence>
        {open && (
          <m.p
            role="status"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.2, ease: easeOutExpo }}
            className="max-w-60 rounded-sm border border-line bg-surface px-4 py-3 text-sm text-fg-secondary shadow-2xl shadow-black/60"
          >
            Live chat isn’t connected in this demo.
          </m.p>
        )}
      </AnimatePresence>
      <button
        type="button"
        aria-label="Chat with us"
        onClick={() => setOpen((value) => !value)}
        className="grid size-12 place-items-center rounded-full bg-accent text-white shadow-fab transition-[background-color,transform] duration-150 ease-out-expo hover:scale-105 hover:bg-accent-hover active:scale-95 md:size-14"
      >
        <LogoGlyph className="size-6" />
      </button>
    </div>
  );
}
