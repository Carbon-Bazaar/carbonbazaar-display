'use client';

import { motion } from 'motion/react';
import { cn } from '@/lib/utils';
import { useScrollToId } from './motion';

interface RailIndexProps {
  label: string;
  items: readonly { id: string; label: string }[];
  active: number;
  /** Unique per page, so the marker glides between items. */
  markerId: string;
}

/** Numbered list of a page's chapters for a sticky left rail; the active one carries a green marker. */
export default function RailIndex({ label, items, active, markerId }: RailIndexProps) {
  const scrollToId = useScrollToId();
  return (
    <nav aria-label={label}>
      <ol className="space-y-1">
        {items.map((item, i) => (
          <li key={item.id}>
            <button
              type="button"
              onClick={() => scrollToId(item.id)}
              aria-current={active === i ? 'true' : undefined}
              className={cn(
                'group relative flex items-baseline gap-4 py-1.5 text-left transition-colors duration-500',
                active === i ? 'text-ink' : 'text-ink/40 hover:text-ink/70',
              )}
            >
              <span className="font-montserrat text-[11px] font-semibold tabular-nums">{String(i + 1).padStart(2, '0')}</span>
              <span className="font-playfair text-[22px] leading-tight">{item.label}</span>
              {active === i && (
                <motion.span
                  layoutId={markerId}
                  transition={{ type: 'spring', stiffness: 260, damping: 30 }}
                  className="absolute -left-5 top-[1.15rem] h-2 w-2 rounded-full bg-brand-green"
                />
              )}
            </button>
          </li>
        ))}
      </ol>
    </nav>
  );
}
