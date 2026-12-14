import { useId, useState, type FormEvent } from 'react';
import { Button } from '../ui/Button';
import { cn } from '../../lib/cn';

type Status = { kind: 'idle' } | { kind: 'error' | 'success'; message: string };

const SPOTIFY_ARTIST =
  /^https?:\/\/open\.spotify\.com\/(?:intl-[a-z]{2}\/)?artist\/[A-Za-z0-9]{22}/;

function validate(raw: string): Status {
  const value = raw.trim();
  if (!value) {
    return { kind: 'error', message: 'Enter an artist name or Spotify link.' };
  }
  if (/spotify\.com/i.test(value) && !SPOTIFY_ARTIST.test(value)) {
    return { kind: 'error', message: 'That isn’t a Spotify artist link.' };
  }
  if (value.length < 2) {
    return { kind: 'error', message: 'Artist names need at least 2 characters.' };
  }
  const label = SPOTIFY_ARTIST.test(value) ? 'this Spotify artist' : `“${value}”`;
  return { kind: 'success', message: `Scanning 200+ societies for ${label}…` };
}

function SearchIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      aria-hidden="true"
      focusable="false"
      className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-fg-secondary"
    >
      <circle cx="11" cy="11" r="7" />
      <path d="m21 21-4.3-4.3" />
    </svg>
  );
}

export function SearchForm() {
  const [query, setQuery] = useState('');
  const [status, setStatus] = useState<Status>({ kind: 'idle' });
  const inputId = useId();
  const messageId = useId();
  const invalid = status.kind === 'error';

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus(validate(query));
  };

  return (
    <form role="search" noValidate onSubmit={onSubmit}>
      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <label htmlFor={inputId} className="sr-only">
            Artist name or Spotify link
          </label>
          <SearchIcon />
          <input
            id={inputId}
            name="artist"
            type="text"
            required
            autoComplete="off"
            spellCheck={false}
            enterKeyHint="search"
            placeholder="Artist name or Spotify link"
            value={query}
            aria-invalid={invalid}
            aria-describedby={status.kind === 'idle' ? undefined : messageId}
            onChange={(event) => {
              setQuery(event.target.value);
              if (invalid) setStatus({ kind: 'idle' });
            }}
            className={cn(
              'h-12 w-full rounded-sm border bg-surface pl-11 pr-4 text-base text-fg-primary transition-[border-color,box-shadow] duration-150 placeholder:text-fg-secondary',
              'focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/40',
              invalid ? 'border-accent-bright' : 'border-line hover:border-line-strong',
            )}
          />
        </div>
        <Button type="submit" size="lg">
          Find my royalties
        </Button>
      </div>

      <p
        id={messageId}
        role="status"
        className={cn(
          'mt-2 h-5 truncate text-btn-sm leading-5',
          invalid ? 'text-accent-bright' : 'text-fg-secondary',
        )}
      >
        {status.kind === 'idle' ? '' : status.message}
      </p>
    </form>
  );
}
