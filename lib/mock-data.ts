import type { Contact, ContactWithLastInteraction, Interaction } from '@/types';

// ---------------------------------------------------------------------------
// Presentational mock data. No persistence — this is the single source the
// dashboard and the /contacts/[id] detail pages both read from so they stay
// in sync. Interaction histories are richest for the first few contacts so
// the timeline reads like a real relationship; others have one or none.
// ---------------------------------------------------------------------------

type ContactSeed = Omit<Contact, 'user_id'>;

const USER_ID = 'u1';

const contactSeeds: ContactSeed[] = [
  {
    id: '1',
    name: 'Sarah Chen',
    role: 'VP of Product',
    company: 'Meridian Labs',
    context: 'Met at SF Design Week 2025. Thinking about switching from Figma to something new.',
    cadence: 'monthly',
    avatar_url: 'https://i.pravatar.cc/150?img=47',
    created_at: '2026-01-10T00:00:00Z',
  },
  {
    id: '2',
    name: 'Marcus Webb',
    role: 'Founder',
    company: 'Clearpath',
    context: 'Y Combinator W24. Building dev tooling. Warm intro from James.',
    cadence: 'biweekly',
    created_at: '2026-02-01T00:00:00Z',
  },
  {
    id: '3',
    name: 'Priya Nair',
    role: 'Engineering Manager',
    company: 'Figma',
    context: 'Former colleague from Stripe. Mentor figure — always good for a frank conversation.',
    cadence: 'quarterly',
    avatar_url: 'https://i.pravatar.cc/150?img=25',
    created_at: '2025-11-15T00:00:00Z',
  },
  {
    id: '4',
    name: 'Tom Olawale',
    role: 'Angel Investor',
    company: '',
    context: 'Invests in B2B SaaS and dev tools. Knows everyone in the SF ecosystem.',
    cadence: 'monthly',
    created_at: '2026-01-20T00:00:00Z',
  },
  {
    id: '5',
    name: 'Leila Ahmadi',
    role: 'Design Lead',
    company: 'Arc',
    context: 'Met at Config 2025. Doing interesting work on browser UI patterns.',
    cadence: 'weekly',
    avatar_url: 'https://i.pravatar.cc/150?img=32',
    created_at: '2026-05-01T00:00:00Z',
  },
  {
    id: '6',
    name: 'Jordan Kim',
    role: 'Head of Growth',
    company: 'Vercel',
    context: 'Intro from a mutual friend. Interested in how indie developers find product-market fit.',
    cadence: 'monthly',
    created_at: '2026-03-01T00:00:00Z',
  },
  {
    id: '7',
    name: 'Dev Patel',
    role: 'Staff Engineer',
    company: 'Linear',
    context: 'Met at a systems design reading group. Thinks deeply about product infrastructure.',
    cadence: 'monthly',
    avatar_url: 'https://i.pravatar.cc/150?img=12',
    created_at: '2026-02-10T00:00:00Z',
  },
  {
    id: '8',
    name: 'Camille Fontaine',
    role: 'Head of Design',
    company: 'Notion',
    context: 'Former Airbnb colleague. Now leading design systems at Notion.',
    cadence: 'quarterly',
    avatar_url: 'https://i.pravatar.cc/150?img=44',
    birthday: '06-17',
    created_at: '2025-10-01T00:00:00Z',
  },
  {
    id: '9',
    name: 'Amir Hosseini',
    role: 'Partner',
    company: 'Benchmark',
    context: 'Introduced by a mutual at a dinner in Palo Alto. Focuses on early-stage B2B.',
    cadence: 'quarterly',
    created_at: '2026-01-05T00:00:00Z',
  },
  {
    id: '10',
    name: 'Yuki Tanaka',
    role: 'iOS Engineer',
    company: 'Craft',
    context: 'Twitter DM turned into a real friendship. Building beautiful things quietly.',
    cadence: 'biweekly',
    avatar_url: 'https://i.pravatar.cc/150?img=53',
    birthday: '06-20',
    created_at: '2026-03-15T00:00:00Z',
  },
  {
    id: '11',
    name: 'Rosa Mendez',
    role: 'Product Manager',
    company: 'Stripe',
    context: 'Met at Stripe Sessions. Working on the developer dashboard redesign.',
    cadence: 'monthly',
    avatar_url: 'https://i.pravatar.cc/150?img=38',
    created_at: '2026-04-01T00:00:00Z',
  },
];

// Interaction histories keyed by contact id, newest first. Contacts absent
// from this map (6, 11) have never been contacted.
const interactionSeeds: Record<string, { note: string; interacted_at: string }[]> = {
  '1': [
    {
      note: "Caught up at the SF design meetup. She's evaluating new prototyping tools and wants to chat again about the enterprise angle.",
      interacted_at: '2026-04-02T00:00:00Z',
    },
    {
      note: 'Sent her the Meridian case study she asked for. She replied that the team is kicking off a tooling review in Q2.',
      interacted_at: '2026-02-18T00:00:00Z',
    },
    {
      note: 'First real conversation at SF Design Week. Talked about the gap between design and engineering handoff.',
      interacted_at: '2026-01-12T00:00:00Z',
    },
  ],
  '2': [
    {
      note: 'Had a 30-min call about his go-to-market strategy. Offered to intro him to someone at Stripe.',
      interacted_at: '2026-05-10T00:00:00Z',
    },
    {
      note: 'He shipped the beta. Sent a quick note of congrats and some early feedback on the onboarding.',
      interacted_at: '2026-04-22T00:00:00Z',
    },
  ],
  '3': [
    {
      note: 'Coffee in SF. Talked about career growth, managing senior ICs, and the new infra reorg at Figma.',
      interacted_at: '2026-03-15T00:00:00Z',
    },
    {
      note: 'Quick check-in over text after her promotion. She seems energized by the new scope.',
      interacted_at: '2026-01-08T00:00:00Z',
    },
  ],
  '4': [
    {
      note: "Quick LinkedIn message. He's looking at a few seed deals and asked if I knew anyone in the AI infra space.",
      interacted_at: '2026-05-28T00:00:00Z',
    },
  ],
  '5': [
    {
      note: 'Traded notes on the new Arc Spaces feature. She shared a Figma file of early explorations.',
      interacted_at: '2026-05-30T00:00:00Z',
    },
  ],
  '7': [
    {
      note: 'He walked me through how Linear handles optimistic updates. Fascinating approach to conflict resolution.',
      interacted_at: '2026-05-01T00:00:00Z',
    },
  ],
  '8': [
    {
      note: "Grabbed lunch in SoMa. She shared early thinking on Notion's new mobile direction.",
      interacted_at: '2026-02-14T00:00:00Z',
    },
  ],
  '9': [
    {
      note: 'Brief coffee. He asked about our retention numbers and seemed genuinely interested in the space.',
      interacted_at: '2026-04-20T00:00:00Z',
    },
  ],
  '10': [
    {
      note: "Traded notes on SwiftUI animation APIs. He sent me a prototype he'd been working on.",
      interacted_at: '2026-06-01T00:00:00Z',
    },
  ],
};

// Build full Interaction objects (with ids) per contact, newest first.
const interactionsByContact: Record<string, Interaction[]> = Object.fromEntries(
  contactSeeds.map((c) => {
    const seeds = interactionSeeds[c.id] ?? [];
    const interactions = seeds.map((s, i) => ({
      id: `i${c.id}-${i}`,
      contact_id: c.id,
      user_id: USER_ID,
      note: s.note,
      interacted_at: s.interacted_at,
      created_at: s.interacted_at,
    }));
    return [c.id, interactions];
  }),
);

export const mockContacts: ContactWithLastInteraction[] = contactSeeds.map((c) => ({
  ...c,
  user_id: USER_ID,
  lastInteraction: interactionsByContact[c.id][0] ?? null,
}));

export function getContactById(id: string): ContactWithLastInteraction | undefined {
  return mockContacts.find((c) => c.id === id);
}

export function getInteractions(contactId: string): Interaction[] {
  return interactionsByContact[contactId] ?? [];
}
