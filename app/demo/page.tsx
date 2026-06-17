'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';

type Variant = {
  label: string;
  tag: string;
  wrapperStyle: (open: boolean) => React.CSSProperties;
  innerStyle?: (open: boolean) => React.CSSProperties;
};

const VARIANTS: Variant[] = [
  {
    label: 'Smooth unfurl',
    tag: '300ms ease-out',
    wrapperStyle: (open) => ({
      display: 'grid',
      gridTemplateRows: open ? '1fr' : '0fr',
      transition: 'grid-template-rows 300ms ease-out',
    }),
  },
  {
    label: 'Quick unfurl',
    tag: '180ms ease-out',
    wrapperStyle: (open) => ({
      display: 'grid',
      gridTemplateRows: open ? '1fr' : '0fr',
      transition: 'grid-template-rows 180ms ease-out',
    }),
  },
  {
    label: 'Spring',
    tag: '400ms — gentle overshoot',
    wrapperStyle: (open) => ({
      display: 'grid',
      gridTemplateRows: open ? '1fr' : '0fr',
      transition: 'grid-template-rows 400ms cubic-bezier(0.34, 1.56, 0.64, 1)',
    }),
  },
  {
    label: 'Tight spring',
    tag: '260ms — snappier overshoot',
    wrapperStyle: (open) => ({
      display: 'grid',
      gridTemplateRows: open ? '1fr' : '0fr',
      transition: 'grid-template-rows 260ms cubic-bezier(0.4, 1.4, 0.6, 1)',
    }),
  },
  {
    label: 'Elastic',
    tag: '500ms — pronounced bounce',
    wrapperStyle: (open) => ({
      display: 'grid',
      gridTemplateRows: open ? '1fr' : '0fr',
      transition: 'grid-template-rows 500ms cubic-bezier(0.22, 1.8, 0.36, 1)',
    }),
  },
  {
    label: 'Fade + slide',
    tag: 'height + content drifts in from above',
    wrapperStyle: (open) => ({
      display: 'grid',
      gridTemplateRows: open ? '1fr' : '0fr',
      transition: 'grid-template-rows 250ms ease-out',
    }),
    innerStyle: (open) => ({
      opacity: open ? 1 : 0,
      transform: open ? 'translateY(0)' : 'translateY(-8px)',
      transition: 'opacity 220ms ease-out 60ms, transform 220ms ease-out 60ms',
    }),
  },
  {
    label: 'Fade only',
    tag: 'height pops, content fades in',
    wrapperStyle: (open) => ({
      display: 'grid',
      gridTemplateRows: open ? '1fr' : '0fr',
      transition: 'grid-template-rows 80ms ease',
    }),
    innerStyle: (open) => ({
      opacity: open ? 1 : 0,
      transition: 'opacity 280ms ease',
    }),
  },
  {
    label: 'Wipe reveal',
    tag: 'clip-path sweeps top → bottom',
    wrapperStyle: (open) => ({
      display: 'grid',
      gridTemplateRows: open ? '1fr' : '0fr',
      transition: 'grid-template-rows 40ms ease',
    }),
    innerStyle: (open) => ({
      clipPath: open ? 'inset(0 0 0% 0)' : 'inset(0 0 100% 0)',
      transition: 'clip-path 300ms ease-out 20ms',
    }),
  },
  {
    label: 'Scale from top',
    tag: 'scaleY 0→1, transform-origin top',
    wrapperStyle: (open) => ({
      display: 'grid',
      gridTemplateRows: open ? '1fr' : '0fr',
      transition: 'grid-template-rows 40ms ease',
    }),
    innerStyle: (open) => ({
      transformOrigin: 'top',
      transform: open ? 'scaleY(1)' : 'scaleY(0)',
      transition: 'transform 280ms cubic-bezier(0.34, 1.56, 0.64, 1)',
    }),
  },
  {
    label: 'Snappy',
    tag: '130ms ease-in-out — fast, no nonsense',
    wrapperStyle: (open) => ({
      display: 'grid',
      gridTemplateRows: open ? '1fr' : '0fr',
      transition: 'grid-template-rows 130ms ease-in-out',
    }),
  },
];

function DemoCard({ variant, n }: { variant: Variant; n: number }) {
  const [open, setOpen] = useState(false);

  return (
    <div
      className={cn('rounded-md p-5 glass cursor-pointer', !open && 'thread-card')}
      onClick={() => setOpen((o) => !o)}
    >
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <p className="text-xs font-medium text-accent mb-1 tabular-nums">{n}. {variant.label}</p>
          <h2 className="text-base font-semibold font-serif text-ink leading-snug">Priya Nair</h2>
          <p className="text-sm text-ink-muted mt-0.5">Engineering Manager · Figma</p>
        </div>
        <div className="shrink-0 flex items-center gap-2 pt-0.5">
          <span className="text-xs text-ink-faint hidden sm:block">{variant.tag}</span>
          <ChevronDown
            size={16}
            strokeWidth={2}
            className={cn('text-ink-faint transition-transform duration-200 shrink-0', open && 'rotate-180')}
          />
        </div>
      </div>

      <div style={variant.wrapperStyle(open)} onClick={(e) => e.stopPropagation()}>
        <div style={{ overflow: 'hidden' }}>
          <div style={variant.innerStyle?.(open)}>
            <div className="mt-4 pt-4 border-t border-white/40 space-y-3">
              <p className="text-sm text-ink leading-relaxed">
                Former colleague from Stripe. Mentor figure — always good for a frank conversation about career direction and what actually matters.
              </p>
              <div className="relative pl-7 space-y-1">
                <span className="absolute left-0 top-1.5 w-2 h-2 rounded-full bg-accent ring-4 ring-surface-base" />
                <p className="text-xs font-medium text-ink-muted">Mar 15, 2026</p>
                <p className="text-sm text-ink leading-relaxed">Coffee in SF. Talked about career growth and the new infra reorg at Figma.</p>
              </div>
              <div className="flex gap-2 pt-1">
                <button
                  type="button"
                  className="glass rounded px-3 py-1.5 text-sm font-medium text-ink cursor-pointer"
                  onClick={(e) => e.stopPropagation()}
                >
                  Log interaction
                </button>
                <button
                  type="button"
                  className="glass-button text-white rounded px-3 py-1.5 text-sm font-medium cursor-pointer"
                  onClick={(e) => e.stopPropagation()}
                >
                  Draft outreach
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function AnimationsDemo() {
  return (
    <div className="max-w-2xl mx-auto px-6 pt-8 pb-16">
      <h1 className="text-2xl font-semibold font-serif text-ink mb-1">Animation explorer</h1>
      <p className="text-sm text-ink-muted mb-8">Click any card to expand and compare. Each one shows the same content.</p>
      <div className="space-y-3">
        {VARIANTS.map((v, i) => (
          <DemoCard key={v.label} variant={v} n={i + 1} />
        ))}
      </div>
    </div>
  );
}
