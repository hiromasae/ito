'use client';

import { useState } from 'react';
import { ContactCard } from './ContactCard';
import { isOverdue, isUpcomingBirthday, isDueSoon } from '@/lib/utils';
import { cn } from '@/lib/utils';
import type { ContactWithLastInteraction } from '@/types';

export function ContactListView({ contacts }: { contacts: ContactWithLastInteraction[] }) {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const toggle = (id: string) => setExpandedId((cur) => (cur === id ? null : id));

  const birthdayContacts = contacts.filter((c) => isUpcomingBirthday(c.birthday));
  const birthdayIds = new Set(birthdayContacts.map((c) => c.id));

  const overdue = contacts.filter(
    (c) => !birthdayIds.has(c.id) && isOverdue(c.cadence, c.lastInteraction?.interacted_at ?? null),
  );

  const dueSoon = contacts.filter(
    (c) =>
      !birthdayIds.has(c.id) &&
      !isOverdue(c.cadence, c.lastInteraction?.interacted_at ?? null) &&
      isDueSoon(c.cadence, c.lastInteraction?.interacted_at ?? null),
  );

  const upToDate = contacts.filter(
    (c) =>
      !birthdayIds.has(c.id) &&
      !isOverdue(c.cadence, c.lastInteraction?.interacted_at ?? null) &&
      !isDueSoon(c.cadence, c.lastInteraction?.interacted_at ?? null),
  );

  return (
    <div className="space-y-8">
      {overdue.length > 0 && (
        <Section
          label="Overdue"
          count={overdue.length}
          contacts={overdue}
          labelColor="text-urgent"
          expandedId={expandedId}
          onToggle={toggle}
        />
      )}
      {birthdayContacts.length > 0 && (
        <Section
          label="Birthdays this week"
          contacts={birthdayContacts}
          labelColor="text-accent"
          expandedId={expandedId}
          onToggle={toggle}
        />
      )}
      {dueSoon.length > 0 && (
        <Section
          label="Due this week"
          contacts={dueSoon}
          labelColor="text-ink-muted"
          expandedId={expandedId}
          onToggle={toggle}
        />
      )}
      {upToDate.length > 0 && (
        <Section
          label="All caught up"
          contacts={upToDate}
          labelColor="text-ink-faint"
          expandedId={expandedId}
          onToggle={toggle}
        />
      )}
    </div>
  );
}

function Section({
  label,
  count,
  contacts,
  labelColor,
  expandedId,
  onToggle,
}: {
  label: string;
  count?: number;
  contacts: ContactWithLastInteraction[];
  labelColor: string;
  expandedId: string | null;
  onToggle: (id: string) => void;
}) {
  return (
    <div>
      <div className="flex items-center gap-3 mb-3">
        <h3 className={cn('text-xs font-medium uppercase tracking-widest shrink-0', labelColor)}>
          {label}{count !== undefined ? ` · ${count}` : ''}
        </h3>
        <div className="flex-1 h-px bg-surface-border" />
      </div>
      <div className="space-y-3">
        {contacts.map((contact) => (
          <ContactCard
            key={contact.id}
            contact={contact}
            isExpanded={expandedId === contact.id}
            onToggle={() => onToggle(contact.id)}
          />
        ))}
      </div>
    </div>
  );
}
