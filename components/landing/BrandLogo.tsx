import { cn } from '@/lib/utils';

/**
 * Carbon Bazaar logo: the official artwork (21 Dec 2026), the same as in the app.
 * Sized in `em` so every `size` keeps its place in the layout.
 */
interface BrandLogoProps {
  /** `inherit` takes the font size from the parent (e.g. the giant footer logo). */
  size?: 'sm' | 'md' | 'lg' | 'inherit';
  className?: string;
}

const SIZES = {
  sm: 'text-[26px]',
  md: 'text-[34px]',
  lg: 'text-[46px]',
  inherit: 'text-[1em]',
} as const;

export default function BrandLogo({ size = 'md', className }: BrandLogoProps) {
  return (
    <span className={cn('inline-flex flex-col items-center leading-none', SIZES[size], className)}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/images/brand/carbon-bazaar-logo.webp" width={2000} height={359} alt="Carbon Bazaar" draggable={false} className="block h-[1.16em] w-auto max-w-full select-none" />
    </span>
  );
}
