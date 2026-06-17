'use client';

import { useState } from 'react';
import { Cake, Sparkles, PenLine, ChevronDown } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { InteractionTimeline } from '@/components/interactions/InteractionTimeline';
import { LogInteractionForm } from '@/components/interactions/LogInteractionForm';
import { getInteractions } from '@/lib/mock-data';
import { daysSince, daysUntilBirthday, formatCadence, formatDate, formatDaysSince, isUpcomingBirthday } from '@/lib/utils';
import type { ContactWithLastInteraction, Interaction } from '@/types';

function formatBirthday(birthday: string): string {
  const [month, day] = birthday.split('-').map(Number);
  return new Date(2000, month - 1, day).toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
  });
}

function SingleEntry({ interaction }: { interaction: Interaction }) {
  return (
    <div className="relative pl-7">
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
  );
}

export function ExpandedContactDetails({ contact }: { contact: ContactWithLastInteraction }) {
  const [logging, setLogging] = useState(false);
  const [historyOpen, setHistoryOpen] = useState(false);
  const interactions = getInteractions(contact.id);
  const birthdaySoon = isUpcomingBirthday(contact.birthday);
  const bdayDays = contact.birthday ? daysUntilBirthday(contact.birthday) : null;

  const latest = interactions[0];
  const olderCount = interactions.length - 1;

  return (
    <div className="mt-4 pt-4 border-t border-white/40 space-y-5">
      {/* Context */}
      {contact.context && (
        <p className="text-sm text-ink leading-relaxed">{contact.context}</p>
      )}

      {/* Meta */}
      <div className="flex flex-wrap items-center gap-2">
        <Badge variant="cadence">{formatCadence(contact.cadence)}</Badge>
        {contact.birthday && (
          <span className="inline-flex items-center gap-1.5 text-xs text-ink-muted">
            <Cake size={13} strokeWidth={2} className={birthdaySoon ? 'text-accent' : 'text-ink-faint'} />
            {formatBirthday(contact.birthday)}
            {birthdaySoon && bdayDays !== null && (
              <span className="text-accent font-medium" suppressHydrationWarning>
                {bdayDays === 0 ? '· today!' : `· in ${bdayDays}d`}
              </span>
            )}
          </span>
        )}
      </div>

      {/* History */}
      <div>
        <h3 className="text-xs font-medium text-ink-faint uppercase tracking-widest mb-3">History</h3>

        {!latest ? (
          <p className="text-sm text-ink-faint leading-relaxed">
            No interactions logged yet. When you reach out, log a note here to keep the thread going.
          </p>
        ) : historyOpen ? (
          <div>
            <InteractionTimeline interactions={interactions} />
            <button
              type="button"
              onClick={() => setHistoryOpen(false)}
              className="mt-3 text-xs text-ink-faint hover:text-ink-muted transition-colors cursor-pointer"
            >
              Show less
            </button>
          </div>
        ) : olderCount > 0 ? (
          <button
            type="button"
            onClick={() => setHistoryOpen(true)}
            className="w-full text-left pl-7 relative group cursor-pointer"
          >
            <span className="absolute left-0 top-1.5 w-2 h-2 rounded-full bg-accent ring-4 ring-surface-base" />
            <div className="flex items-baseline justify-between gap-3">
              <time className="text-xs font-medium text-ink-muted" suppressHydrationWarning>
                {formatDate(latest.interacted_at)}
              </time>
              <span className="text-xs text-ink-faint shrink-0" suppressHydrationWarning>
                {formatDaysSince(daysSince(latest.interacted_at))}
              </span>
            </div>
            <p className="text-sm text-ink leading-relaxed mt-1 line-clamp-2">{latest.note}</p>
            <p className="flex items-center gap-1 text-xs text-ink-faint mt-2 group-hover:text-accent transition-colors">
              <ChevronDown size={12} strokeWidth={2} />
              {olderCount} older {olderCount === 1 ? 'interaction' : 'interactions'}
            </p>
          </button>
        ) : (
          <SingleEntry interaction={latest} />
        )}
      </div>

      {/* Actions */}
      {logging ? (
        <div className="glass rounded p-4">
          <LogInteractionForm
            contactName={contact.name}
            onDone={() => setLogging(false)}
            onCancel={() => setLogging(false)}
          />
        </div>
      ) : (
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setLogging(true)}
            className="inline-flex items-center gap-2 glass rounded px-4 py-2 text-sm font-medium text-ink hover:text-accent transition-colors cursor-pointer"
          >
            <PenLine size={15} strokeWidth={2} />
            Log interaction
          </button>
          <button
            type="button"
            className="glass-button inline-flex items-center gap-2 text-white rounded px-4 py-2 text-sm font-medium cursor-pointer"
          >
            <Sparkles size={15} strokeWidth={2} />
            Draft outreach
          </button>
        </div>
      )}
    </div>
  );
}
