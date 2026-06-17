import { formatDate, formatDaysSince, daysSince } from '@/lib/utils';
import type { Interaction } from '@/types';

// One full sine-wave period (80px) as a tiling SVG background.
// Path M 6,0 C 10,10 10,30 6,40 C 2,50 2,70 6,80 has equal tangent
// direction at start and end, so tiles are seamless.
const SQUIGGLE = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='80'%3E%3Cpath d='M 6,0 C 10,10 10,30 6,40 C 2,50 2,70 6,80' stroke='%230ea5e9' stroke-width='1.5' fill='none' stroke-opacity='0.3'/%3E%3C/svg%3E")`;

export function InteractionTimeline({ interactions }: { interactions: Interaction[] }) {
  if (interactions.length === 0) {
    return (
      <p className="text-sm text-ink-faint leading-relaxed">
        No interactions logged yet. When you reach out, log a note here to keep the thread going.
      </p>
    );
  }

  return (
    <div className="relative space-y-5">
      <div
        className="absolute top-0 bottom-0 pointer-events-none"
        style={{
          left: -2,
          width: 12,
          backgroundImage: SQUIGGLE,
          backgroundRepeat: 'repeat-y',
          maskImage: 'linear-gradient(to bottom, transparent, black 8%, black 92%, transparent)',
          WebkitMaskImage: 'linear-gradient(to bottom, transparent, black 8%, black 92%, transparent)',
        }}
      />
      {interactions.map((interaction) => (
        <div key={interaction.id} className="relative pl-7">
          <span className="absolute left-0 top-1.5 w-2 h-2 rounded-full bg-accent ring-4 ring-surface-base" />
          <div className="flex items-baseline justify-between gap-3">
            <time className="text-xs font-medium text-ink-muted" suppressHydrationWarning>
              {formatDate(interaction.interacted_at)}
            </time>
            <span className="text-xs text-ink-faint shrink-0" suppressHydrationWarning>
              {formatDaysSince(daysSince(interaction.interacted_at))}
            </span>
          </div>
          <p className="text-sm text-ink leading-relaxed mt-1">{interaction.note}</p>
        </div>
      ))}
    </div>
  );
}
