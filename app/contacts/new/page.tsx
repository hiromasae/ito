import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { AddContactForm } from '@/components/contacts/AddContactForm';

export default function NewContactPage() {
  return (
    <div className="max-w-2xl mx-auto px-6 pt-6 pb-16">
      <Link
        href="/"
        className="inline-flex items-center gap-1.5 text-sm text-ink-muted hover:text-ink transition-colors mb-5"
      >
        <ArrowLeft size={15} strokeWidth={2} />
        All people
      </Link>

      <h1 className="text-2xl font-semibold font-serif text-ink leading-tight mb-1">
        Add someone
      </h1>
      <p className="text-sm text-ink-muted mb-6">
        Someone you want to stay close with. You can always fill in the details later.
      </p>

      <AddContactForm />
    </div>
  );
}
