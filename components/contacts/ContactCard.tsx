import { ChevronDown } from 'lucide-react';
import { useEffect, useState } from 'react';
import { cn, daysSince, formatDaysSince, isOverdue, isUpcomingBirthday, daysUntilBirthday } from '@/lib/utils';
import { Avatar } from '@/components/ui/Avatar';
import { ExpandedContactDetails } from './ExpandedContactDetails';
import type { ContactWithLastInteraction } from '@/types';

interface ContactCardProps {
  contact: ContactWithLastInteraction;
  isExpanded: boolean;
  onToggle: () => void;
}

export function ContactCard({ contact, isExpanded, onToggle }: ContactCardProps) {
  const [showContent, setShowContent] = useState(isExpanded);
  const [isClosing, setIsClosing] = useState(false);

  useEffect(() => {
    if (isExpanded) {
      setShowContent(true);
      setIsClosing(false);
    } else if (showContent) {
      setIsClosing(true);
    }
  }, [isExpanded]);

  function handleAnimationEnd() {
    if (isClosing) {
      setShowContent(false);
      setIsClosing(false);
    }
  }
  const lastDate = contact.lastInteraction?.interacted_at ?? null;
  const overdue = isOverdue(contact.cadence, lastDate);
  const days = lastDate ? daysSince(lastDate) : null;
  const birthdaySoon = isUpcomingBirthday(contact.birthday);
  const bdayDays = contact.birthday ? daysUntilBirthday(contact.birthday) : null;

  return (
    <div
      className={cn('rounded-md p-5 glass cursor-pointer card', !isExpanded && 'thread-card card-shine')}
      onClick={onToggle}
      role="button"
      tabIndex={0}
      aria-expanded={isExpanded}
      onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && onToggle()}
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
        e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
        e.currentTarget.classList.add('is-shining');
      }}
      onMouseLeave={(e) => {
        e.currentTarget.classList.remove('is-shining');
      }}
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-start gap-3 min-w-0">
          <Avatar name={contact.name} avatarUrl={contact.avatar_url} size="sm" className="mt-0.5 shrink-0" />
          <div className="min-w-0">
            <h2 className="text-base font-semibold font-serif text-ink leading-snug">{contact.name}</h2>
            <p className="text-sm text-ink-muted mt-0.5">
              {contact.role}
              {contact.company && <span className="text-ink-faint"> · {contact.company}</span>}
            </p>
          </div>
        </div>

        <div className="shrink-0 flex items-center gap-2 pt-0.5">
          {birthdaySoon && bdayDays !== null ? (
            <span className="text-sm font-medium text-accent" suppressHydrationWarning>
              🎂 {bdayDays === 0 ? 'Today!' : `in ${bdayDays}d`}
            </span>
          ) : overdue ? (
            <span className="text-sm font-medium text-urgent" suppressHydrationWarning>
              {days !== null ? formatDaysSince(days) : 'Never'}
            </span>
          ) : (
            <span className="text-xs text-ink-faint" suppressHydrationWarning>
              {days !== null ? formatDaysSince(days) : 'Never contacted'}
            </span>
          )}
          <ChevronDown
            size={16}
            strokeWidth={2}
            className={cn(
              'text-ink-faint transition-transform duration-200 shrink-0',
              isExpanded && 'rotate-180',
            )}
          />
        </div>
      </div>

      {showContent && (
        <div
          className={isClosing ? 'card-furl' : 'card-unfurl'}
          onClick={(e) => e.stopPropagation()}
          onAnimationEnd={handleAnimationEnd}
        >
          <div className="overflow-hidden">
            <ExpandedContactDetails contact={contact} />
          </div>
        </div>
      )}
    </div>
  );
}
