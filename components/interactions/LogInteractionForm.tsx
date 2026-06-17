'use client';

import { useState } from 'react';

const inputClass =
  'w-full glass rounded px-3 py-2 text-sm text-ink placeholder:text-ink-faint focus:outline-none focus:ring-2 focus:ring-accent/30 transition-shadow';

// Presentational only — no persistence. Validates then calls onDone so the
// surrounding UI can close the form, the way a real "log interaction" would
// reset the cadence.
export function LogInteractionForm({
  contactName,
  onDone,
  onCancel,
}: {
  contactName: string;
  onDone: () => void;
  onCancel?: () => void;
}) {
  const [note, setNote] = useState('');
  const [date, setDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [error, setError] = useState<string | null>(null);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!note.trim()) {
      setError('Add a short note about what you talked about.');
      return;
    }
    onDone();
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <div>
        <label className="block text-xs font-medium text-ink-muted mb-1">When</label>
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          className={inputClass}
        />
      </div>
      <div>
        <label className="block text-xs font-medium text-ink-muted mb-1">
          What did you and {contactName.split(' ')[0]} talk about?
        </label>
        <textarea
          value={note}
          onChange={(e) => {
            setNote(e.target.value);
            if (error) setError(null);
          }}
          rows={3}
          placeholder="Caught up over coffee about…"
          className={inputClass}
        />
        {error && <p className="text-xs text-urgent mt-1">{error}</p>}
      </div>
      <div className="flex items-center gap-2">
        <button
          type="submit"
          className="glass-button text-white rounded px-4 py-2 text-sm font-medium cursor-pointer"
        >
          Save note
        </button>
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="text-ink-muted hover:text-ink rounded px-3 py-2 text-sm font-medium transition-colors cursor-pointer"
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}
