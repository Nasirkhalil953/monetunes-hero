import { m, useReducedMotion } from 'framer-motion';
import { SearchForm } from './SearchForm';
import { Button } from '../ui/Button';
import { easeOutExpo } from '../../lib/motion';

function OwedEmphasis() {
  const reduceMotion = useReducedMotion();

  return (
    <span className="relative inline-block text-accent">
      owed
      <m.span
        aria-hidden="true"
        className="absolute inset-x-0 bottom-[0.04em] h-[0.05em] origin-left rounded-full bg-accent/35"
        initial={reduceMotion ? false : { scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ delay: 0.75, duration: 0.7, ease: easeOutExpo }}
      />
    </span>
  );
}

export function HeroCopy() {
  return (
    <div>
      <h1
        id="hero-title"
        className="max-w-2xl text-balance text-5xl font-extrabold leading-display tracking-tight text-fg-primary md:text-6xl lg:text-7xl"
      >
        <span className="reveal reveal-1 block">Find royalties</span>{' '}
        <span className="reveal reveal-2 block">
          you’re <OwedEmphasis />.
        </span>
      </h1>

      <p className="reveal reveal-3 mt-6 max-w-copy text-base leading-relaxed text-fg-secondary md:mt-7 md:text-lg">
        Monetunes scans 200+ collection societies to find black box royalties that belong to you.
        Keep 100% ownership.
      </p>

      <div id="find-royalties" className="reveal reveal-4 mt-8 max-w-xl scroll-mt-24">
        <SearchForm />
      </div>

      <div className="reveal reveal-5 mt-4 flex flex-wrap items-center gap-x-2 gap-y-2 sm:gap-x-3">
        <span className="text-btn-sm text-fg-secondary sm:text-sm">
          Label, publisher or manager?
        </span>
        <Button variant="outline">Book a demo</Button>
      </div>
    </div>
  );
}
