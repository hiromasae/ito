import Image from 'next/image';
import { cn } from '@/lib/utils';

// Calm, warm identity colors — neutrals and Pine-family sages only.
// Deliberately no coral/terracotta so avatars never compete with the
// Coral "overdue" signal.
const COLORS = [
  { bg: '#e3ddd0', text: '#5e5646' },
  { bg: '#d8cdb8', text: '#443e33' },
  { bg: '#dcebe2', text: '#2f6b4f' },
  { bg: '#efeae1', text: '#79705c' },
  { bg: '#cfe3d6', text: '#24553e' },
];

function getColor(name: string) {
  const hash = name.split('').reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
  return COLORS[hash % COLORS.length];
}

function getInitials(name: string) {
  const parts = name.trim().split(' ');
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

interface AvatarProps {
  name: string;
  avatarUrl?: string | null;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const SIZE = { sm: 32, md: 40, lg: 64 } as const;
const TEXT = { sm: '11px', md: '13px', lg: '20px' } as const;

export function Avatar({ name, avatarUrl, size = 'sm', className }: AvatarProps) {
  const px = SIZE[size];
  const { bg, text } = getColor(name);

  if (avatarUrl) {
    return (
      <Image
        src={avatarUrl}
        alt={name}
        width={px}
        height={px}
        className={cn('rounded-full object-cover shrink-0', className)}
        style={{ width: px, height: px }}
      />
    );
  }

  return (
    <span
      className={cn('rounded-full shrink-0 flex items-center justify-center font-medium select-none', className)}
      style={{ width: px, height: px, backgroundColor: bg, color: text, fontSize: TEXT[size] }}
      aria-label={name}
    >
      {getInitials(name)}
    </span>
  );
}
