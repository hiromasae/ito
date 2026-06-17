import Link from 'next/link';
import { DashboardClient } from '@/components/contacts/DashboardClient';
import { mockContacts } from '@/lib/mock-data';
import { isOverdue } from '@/lib/utils';

export default function DashboardPage() {
  const overdueCount = mockContacts.filter((c) =>
    isOverdue(c.cadence, c.lastInteraction?.interacted_at ?? null),
  ).length;

  return (
    <div className="min-h-screen">
      {mockContacts.length > 0 ? (
        <DashboardClient contacts={mockContacts} overdueCount={overdueCount} />
      ) : (
        <EmptyState />
      )}
    </div>
  );
}

function EmptyState() {
  return (
    <div className="flex flex-col items-center text-center pt-20 pb-8">
      <h2 className="text-2xl font-semibold font-serif text-ink tracking-tight">
        Your people, all in one place
      </h2>
      <p className="text-base text-ink-muted mt-2 max-w-xs leading-relaxed">
        Add someone you want to stay in touch with and set how often you&apos;d like to reach out.
      </p>
      <Link
        href="/contacts/new"
        className="mt-6 glass-button text-white rounded px-4 py-2 text-sm font-medium transition-all cursor-pointer"
      >
        Add your first contact
      </Link>
    </div>
  );
}
