'use client';

import Link from 'next/link';
import { Bell } from 'lucide-react';
import { ContactListView } from './ContactListView';
import type { ContactWithLastInteraction } from '@/types';

export function DashboardClient({
  contacts,
  overdueCount,
}: {
  contacts: ContactWithLastInteraction[];
  overdueCount: number;
}) {
  return (
    <>
      <div className="sticky top-4 z-20 max-w-2xl mx-auto">
        <div className="glass backdrop-blur-xl rounded-md shadow-md px-5 py-3">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold font-serif text-ink tracking-wide">ito</h1>
            <Link
              href="/contacts/new"
              className="glass-button text-white rounded px-5 py-2.5 text-sm font-medium cursor-pointer"
            >
              Add contact
            </Link>
          </div>

          <div className="flex items-center mt-2.5 pt-2.5 border-t border-white/30">
            {overdueCount > 0 ? (
              <div className="flex items-center gap-2 text-urgent">
                <Bell size={13} strokeWidth={2} className="shrink-0" />
                <p className="text-sm font-medium">
                  {overdueCount} {overdueCount === 1 ? 'person' : 'people'} waiting to hear from you
                </p>
              </div>
            ) : (
              <span className="text-sm font-medium text-ink-muted">All caught up</span>
            )}
          </div>
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-6 pt-6 pb-12">
        <ContactListView contacts={contacts} />
      </div>
    </>
  );
}
