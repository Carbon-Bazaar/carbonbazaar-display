'use client';

import { useRef, type CSSProperties } from 'react';
import Image from 'next/image';
import { motion, useScroll, useTransform } from 'motion/react';
import { cn } from '@/lib/utils';
import { SECTION_IDS, SUPPORTED_BY_TITLE, SUPPORTERS, type Supporter } from './content';
import { RevealText } from './motion';

/** Below this count a looping marquee just shows the same logos over and over, so they sit still instead. */
const MARQUEE_FROM = 3;

/** Times the supporters repeat. The strip slides by half its length, so it must be even; ten covers a 4K-wide screen. */
const STRIP_GROUPS = 10;

/**
 * A sheet of paper that slides up over the pinned hero — corners square off and
 * edges widen to full-bleed as it lands — carrying the supporters.
 */
export default function BackedBySheet() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'start start'] });
  const radius = useTransform(scrollYProgress, [0, 0.85], [44, 0]);
  const inset = useTransform(scrollYProgress, [0, 0.85], ['4vw', '0vw']);

  return (
    <section
      id={SECTION_IDS.backedBy}
      ref={ref}
      aria-labelledby="backed-by-title"
      className="relative z-10 -mt-[100svh]"
    >
      <motion.div style={{ marginInline: inset }}>
        <motion.div
          style={{ borderTopLeftRadius: radius, borderTopRightRadius: radius }}
          className="bg-paper-texture overflow-hidden pb-16 pt-14 shadow-[0_-30px_60px_-30px_rgba(15,46,34,0.35)] sm:pt-20"
        >
          <div className="mx-auto max-w-[2560px] px-6 text-center lg:px-12">
            <RevealText
              as="h2"
              id="backed-by-title"
              text={SUPPORTED_BY_TITLE}
              className="font-playfair text-[clamp(1.75rem,3.2vw,2.9rem)] font-normal leading-[1.08] tracking-[-0.01em] !text-ink"
            />
          </div>

          {SUPPORTERS.length < MARQUEE_FROM ? (
            <div className="mt-12 border-y border-ink/10 py-10 sm:py-12">
              <ul className="mx-auto flex max-w-[2560px] flex-wrap items-center justify-center gap-x-20 gap-y-10 px-6 sm:gap-x-32 lg:px-12">
                {SUPPORTERS.map((supporter) => (
                  <SupporterItem key={supporter.name} supporter={supporter} />
                ))}
              </ul>
            </div>
          ) : (
            <div className="mt-12 overflow-hidden border-y border-ink/10 py-10 sm:py-12 motion-safe:[mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]">
              {/* With reduced motion the repeats are gone and the first list stands still, centred. */}
              <div className="flex w-max animate-marquee [animation-duration:130s] hover:[animation-play-state:paused] motion-reduce:w-auto motion-reduce:animate-none motion-reduce:justify-center">
                {Array.from({ length: STRIP_GROUPS }, (_, group) => (
                  <ul
                    key={group}
                    aria-hidden={group > 0 || undefined}
                    className={cn(
                      'flex shrink-0 items-center gap-20 pr-20 motion-reduce:shrink motion-reduce:flex-wrap motion-reduce:justify-center motion-reduce:gap-y-10 motion-reduce:px-6 sm:gap-32 sm:pr-32 motion-reduce:sm:pr-6',
                      group > 0 && 'motion-reduce:hidden',
                    )}
                  >
                    {SUPPORTERS.map((supporter) => (
                      <SupporterItem key={supporter.name} supporter={supporter} />
                    ))}
                  </ul>
                ))}
              </div>
            </div>
          )}
        </motion.div>
      </motion.div>
    </section>
  );
}

/** A logo with its name set under it like a museum label; the name is what screen readers get, so the image alt is empty. */
function SupporterItem({ supporter: { name, detail, logo, initials } }: { supporter: Supporter }) {
  return (
    <li className="flex shrink-0 flex-col items-center gap-4">
      <span className="flex h-[108px] items-center sm:h-32">
        {logo ? (
          <Image
            src={logo.src}
            alt=""
            width={logo.width}
            height={logo.height}
            style={{ '--logo-h': `${logo.stripHeight}px` } as CSSProperties}
            className="h-[calc(var(--logo-h)*0.84)] w-auto max-w-none sm:h-[var(--logo-h)]"
          />
        ) : (
          <span className="flex h-20 w-20 items-center justify-center rounded-full bg-brand-blue font-montserrat text-sm font-bold text-white">{initials}</span>
        )}
      </span>
      <span className="flex items-baseline gap-2.5 whitespace-nowrap">
        <span className="font-playfair text-[17px] leading-tight text-ink">{name}</span>
        {detail && <span className="font-montserrat text-[12px] leading-tight text-ink/65">{detail}</span>}
      </span>
    </li>
  );
}
