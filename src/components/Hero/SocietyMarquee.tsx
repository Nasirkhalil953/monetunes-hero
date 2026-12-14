import { cn } from '../../lib/cn';

const societies = [
  'AKM',
  'Albautor',
  'AMAR',
  'AACIMH',
  'ABRAMUS',
  'ACAM',
  'ACDAM',
  'ACUM',
  'ADDAF',
  'AGADU',
  'SIAE',
];

function Track({ clone = false }: { clone?: boolean }) {
  return (
    <ul
      aria-hidden={clone || undefined}
      className={cn('flex shrink-0 items-center', clone && 'marquee-clone')}
    >
      {societies.map((name) => (
        <li
          key={name}
          className="flex h-14 w-36 items-center justify-center text-xl font-bold tracking-tight text-fg-muted transition-colors duration-200 hover:text-fg-primary md:h-20 md:w-44"
        >
          {name}
        </li>
      ))}
    </ul>
  );
}

export function SocietyMarquee() {
  return (
    <section aria-labelledby="societies-label" className="border-t border-line">
      <div className="mx-auto max-w-content px-6 pt-8">
        <h2 id="societies-label" className="text-eyebrow font-medium uppercase text-fg-secondary">
          We reconcile across 200+ societies
        </h2>
      </div>
      <div className="mx-auto mt-4 max-w-content px-6 pb-6">
        <div className="marquee fade-edges overflow-hidden">
          <div className="marquee-track flex w-max">
            <Track />
            <Track clone />
          </div>
        </div>
      </div>
    </section>
  );
}
