import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { cn } from '@/lib/utils';

const VARIANTS = {
  primary: 'bg-brand-green text-white shadow-[0_10px_30px_-12px_rgba(70,153,39,0.8)] hover:bg-brand-green-hover',
  outline: 'border border-ink/25 text-ink hover:border-ink/50',
} as const;

interface CtaLinkProps {
  href: string;
  children: React.ReactNode;
  variant?: keyof typeof VARIANTS;
  className?: string;
}

/** The site's pill button, as a link to another page or section. */
export default function CtaLink({ href, children, variant = 'primary', className }: CtaLinkProps) {
  return (
    <Link
      href={href}
      className={cn(
        'group inline-flex min-h-12 items-center gap-2.5 rounded-full px-7 py-3 font-montserrat text-[15px] font-semibold leading-tight transition-all duration-300 hover:-translate-y-0.5',
        VARIANTS[variant],
        className,
      )}
    >
      {children}
      <ArrowRight aria-hidden="true" size={18} className="shrink-0 transition-transform duration-300 group-hover:translate-x-1" />
    </Link>
  );
}
