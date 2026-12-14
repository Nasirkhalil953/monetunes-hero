import { useState, type CSSProperties } from 'react';
import { m, useReducedMotion } from 'framer-motion';
import { LogoGlyph } from '../ui/LogoGlyph';
import { cn } from '../../lib/cn';
import { easeOutExpo } from '../../lib/motion';

// one 532x336 space for svg and html nodes, nodes placed in percentages of it
const VIEW_W = 532;
const VIEW_H = 336;
const CENTER = { x: 266, y: 168 };
const HUB_SIZE = 132;
const NODE_R = 48;
const ROW_GAP = 118;
const ATTACH_SPREAD = 41.5;

interface Society {
  name: string;
  label: string;
  side: 'left' | 'right';
  row: 0 | 1 | 2;
  wordmark: string;
  pulse: { duration: number; delay: number };
}

const societies: Society[] = [
  {
    name: 'PRS for Music',
    label: 'PRS',
    side: 'left',
    row: 0,
    wordmark: 'text-em-lg font-extrabold tracking-tight',
    pulse: { duration: 2.6, delay: 0 },
  },
  {
    name: 'GEMA',
    label: 'GEMA',
    side: 'left',
    row: 1,
    wordmark: 'font-serif font-bold uppercase tracking-widest',
    pulse: { duration: 3.1, delay: 0.9 },
  },
  {
    name: 'SACEM',
    label: 'sacem',
    side: 'left',
    row: 2,
    wordmark: 'font-extrabold italic tracking-tight',
    pulse: { duration: 2.3, delay: 1.6 },
  },
  {
    name: 'ASCAP',
    label: 'ascap',
    side: 'right',
    row: 0,
    wordmark: 'font-bold tracking-tight',
    pulse: { duration: 2.9, delay: 0.4 },
  },
  {
    name: 'JASRAC',
    label: 'JASRAC',
    side: 'right',
    row: 1,
    wordmark: 'hub-label-sm font-extrabold uppercase tracking-wide',
    pulse: { duration: 2.5, delay: 2.1 },
  },
  {
    name: 'and 200+ more societies',
    label: '200+',
    side: 'right',
    row: 2,
    wordmark: 'text-em-lg font-bold tabular-nums tracking-tight text-accent-bright',
    pulse: { duration: 3.4, delay: 1.2 },
  },
];

const pct = (value: number, total: number) => `${(value / total) * 100}%`;

function nodeCenter({ side, row }: Society) {
  return { x: side === 'left' ? NODE_R + 2 : VIEW_W - NODE_R - 2, y: NODE_R + 2 + row * ROW_GAP };
}

function connectorPath(society: Society) {
  const node = nodeCenter(society);
  const dir = society.side === 'left' ? -1 : 1;
  const end = {
    x: CENTER.x + dir * (HUB_SIZE / 2 + 10),
    y: CENTER.y + (society.row - 1) * ATTACH_SPREAD,
  };
  const dx = end.x - node.x;
  const dy = end.y - node.y;
  const len = Math.hypot(dx, dy);
  const start = { x: node.x + (dx / len) * (NODE_R + 2), y: node.y + (dy / len) * (NODE_R + 2) };
  return `M${start.x.toFixed(1)} ${start.y.toFixed(1)} L${end.x.toFixed(1)} ${end.y.toFixed(1)}`;
}

const description = `Monetunes connected to ${societies
  .slice(0, -1)
  .map((s) => s.name)
  .join(', ')} and 200+ collection societies worldwide`;

export function HubDiagram() {
  const reduceMotion = useReducedMotion();
  const [pulsing, setPulsing] = useState(false);

  return (
    <div
      role="img"
      data-clear-fab
      aria-label={description}
      className="hub relative mx-auto w-full max-w-xl lg:max-w-none"
      style={{ aspectRatio: `${VIEW_W} / ${VIEW_H}` }}
    >
      <svg
        viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
        className="absolute inset-0 size-full overflow-visible"
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient
            id="hub-rail"
            gradientUnits="userSpaceOnUse"
            x1="0"
            y1="0"
            x2={VIEW_W}
            y2="0"
          >
            <stop offset="0.15" stopColor="#FAFAFA" stopOpacity="0.12" />
            <stop offset="0.5" stopColor="#FAFAFA" stopOpacity="0.32" />
            <stop offset="0.85" stopColor="#FAFAFA" stopOpacity="0.12" />
          </linearGradient>
        </defs>

        <g stroke="url(#hub-rail)" strokeWidth="1.5" strokeLinecap="round">
          {societies.map((society, index) => (
            <m.path
              key={society.name}
              d={connectorPath(society)}
              initial={reduceMotion ? false : { pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ delay: 0.55 + index * 0.06, duration: 0.6, ease: easeOutExpo }}
              onAnimationComplete={
                index === societies.length - 1 && !reduceMotion ? () => setPulsing(true) : undefined
              }
            />
          ))}
        </g>

        {pulsing && (
          <g stroke="#D51A36" strokeLinecap="round">
            {societies.map((society) => (
              <g
                key={society.name}
                style={
                  {
                    '--pulse-duration': `${society.pulse.duration}s`,
                    '--pulse-delay': `${society.pulse.delay}s`,
                  } as CSSProperties
                }
              >
                <path
                  className="hub-pulse"
                  d={connectorPath(society)}
                  pathLength={100}
                  strokeWidth="6"
                  strokeOpacity="0.22"
                />
                <path
                  className="hub-pulse"
                  d={connectorPath(society)}
                  pathLength={100}
                  strokeWidth="2"
                />
              </g>
            ))}
          </g>
        )}
      </svg>

      <m.div
        className="absolute grid place-items-center rounded-hub bg-accent shadow-glow"
        style={{
          left: pct(CENTER.x - HUB_SIZE / 2, VIEW_W),
          top: pct(CENTER.y - HUB_SIZE / 2, VIEW_H),
          width: pct(HUB_SIZE, VIEW_W),
          height: pct(HUB_SIZE, VIEW_H),
        }}
        initial={reduceMotion ? false : { scale: 0.7, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.6, ease: easeOutExpo }}
      >
        <span
          aria-hidden="true"
          className="hub-ring pointer-events-none absolute -inset-2 rounded-hub border border-accent/40"
        />
        <LogoGlyph className="size-1/2 text-white" />
      </m.div>

      {societies.map((society, index) => {
        const { x, y } = nodeCenter(society);
        return (
          <m.div
            key={society.name}
            aria-hidden="true"
            className="hub-label absolute grid place-items-center rounded-full border border-line bg-surface text-fg-primary"
            style={{
              left: pct(x - NODE_R, VIEW_W),
              top: pct(y - NODE_R, VIEW_H),
              width: pct(NODE_R * 2, VIEW_W),
              height: pct(NODE_R * 2, VIEW_H),
            }}
            initial={reduceMotion ? false : { scale: 0.6, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.4 + index * 0.07, duration: 0.5, ease: easeOutExpo }}
          >
            <span className={cn('leading-none', society.wordmark)}>{society.label}</span>
          </m.div>
        );
      })}
    </div>
  );
}
