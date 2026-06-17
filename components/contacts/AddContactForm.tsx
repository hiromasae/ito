'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { cn, formatCadence } from '@/lib/utils';
import type { Cadence } from '@/types';

const CADENCES: Cadence[] = ['weekly', 'biweekly', 'monthly', 'quarterly'];

const inputClass =
  'w-full glass rounded px-3 py-2 text-sm text-ink placeholder:text-ink-faint focus:outline-none focus:ring-2 focus:ring-accent/30 transition-shadow';
const labelClass = 'block text-xs font-medium text-ink-muted mb-1';

// Presentational only — no persistence. Validates then returns to the dashboard.
export function AddContactForm() {
  const router = useRouter();
  const [name, setName] = useState('');
  const [role, setRole] = useState('');
  const [company, setCompany] = useState('');
  const [context, setContext] = useState('');
  const [cadence, setCadence] = useState<Cadence>('monthly');
  const [birthday, setBirthday] = useState('');
  const [error, setError] = useState<string | null>(null);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim()) {
      setError('A name is the one thing we need.');
      return;
    }
    router.push('/');
  }

  return (
    <form onSubmit={handleSubmit} className="glass rounded-md p-6 space-y-5">
      <div>
        <label htmlFor="name" className={labelClass}>
          Name
        </label>
        <input
          id="name"
          value={name}
          onChange={(e) => {
            setName(e.target.value);
            if (error) setError(null);
          }}
          placeholder="Sarah Chen"
          className={inputClass}
          autoFocus
        />
        {error && <p className="text-xs text-urgent mt-1">{error}</p>}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="role" className={labelClass}>
            Role <span className="text-ink-faint font-normal">· optional</span>
          </label>
          <input
            id="role"
            value={role}
            onChange={(e) => setRole(e.target.value)}
            placeholder="VP of Product"
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="company" className={labelClass}>
            Company <span className="text-ink-faint font-normal">· optional</span>
          </label>
          <input
            id="company"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            placeholder="Meridian Labs"
            className={inputClass}
          />
        </div>
      </div>

      <div>
        <label htmlFor="context" className={labelClass}>
          How you know each other <span className="text-ink-faint font-normal">· optional</span>
        </label>
        <textarea
          id="context"
          value={context}
          onChange={(e) => setContext(e.target.value)}
          rows={3}
          placeholder="Met at SF Design Week. Thinking about new prototyping tools…"
          className={inputClass}
        />
      </div>

      <div>
        <span className={labelClass}>How often do you want to reach out?</span>
        <div className="inline-flex flex-wrap items-center gap-1 glass rounded p-1">
          {CADENCES.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCadence(c)}
              className={cn(
                'rounded px-3 py-1.5 text-sm font-medium transition-colors cursor-pointer',
                cadence === c
                  ? 'bg-accent text-white'
                  : 'text-ink-muted hover:text-ink',
              )}
            >
              {formatCadence(c)}
            </button>
          ))}
        </div>
      </div>

      <div>
        <label htmlFor="birthday" className={labelClass}>
          Birthday <span className="text-ink-faint font-normal">· optional</span>
        </label>
        <input
          id="birthday"
          type="date"
          value={birthday}
          onChange={(e) => setBirthday(e.target.value)}
          className={cn(inputClass, 'sm:w-1/2')}
        />
      </div>

      <div className="flex items-center gap-2 pt-1">
        <button
          type="submit"
          className="glass-button text-white rounded px-5 py-2.5 text-sm font-medium cursor-pointer"
        >
          Add contact
        </button>
        <button
          type="button"
          onClick={() => router.push('/')}
          className="text-ink-muted hover:text-ink rounded px-4 py-2.5 text-sm font-medium transition-colors cursor-pointer"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}
