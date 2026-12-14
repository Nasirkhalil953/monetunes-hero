import { Link } from 'react-router-dom';
import { LogoGlyph } from './LogoGlyph';

export function Logo() {
  return (
    <Link to="/" className="flex shrink-0 items-center gap-2" aria-label="Monetunes home">
      <span className="grid size-7 place-items-center rounded-full bg-accent text-white">
        <LogoGlyph className="size-4" />
      </span>
      <span className="text-logo font-extrabold text-fg-primary">monetunes</span>
    </Link>
  );
}
