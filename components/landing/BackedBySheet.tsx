'use client';

import { useRef } from 'react';
import Image from 'next/image';
import { motion, useScroll, useTransform } from 'motion/react';
import { cn } from '@/lib/utils';
import { SECTION_IDS, SUPPORTED_BY_TITLE, SUPPORTERS, type Supporter } from './content';
import { RevealText } from './motion';

/** Below this count a looping marquee just shows the same logos over and over, so they sit still instead. */
const MARQUEE_FROM = 3;

/** Supporters repeated so the strip is wider than any screen before it loops. */
const STRIP = [...SUPPORTERS, ...SUPPORTERS, ...SUPPORTERS];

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
          <div className="mx-auto max-w-[1440px] px-6 text-center lg:px-12">
            <RevealText
              as="h2"
              id="backed-by-title"
              text={SUPPORTED_BY_TITLE}
              className="font-playfair text-[clamp(1.75rem,3.2vw,2.9rem)] font-normal leading-[1.08] tracking-[-0.01em] !text-ink"
            />
          </div>

          {SUPPORTERS.length < MARQUEE_FROM ? (
            <div className="mt-12 border-y border-ink/10">
              <ul className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-center gap-x-20 gap-y-8 px-6 py-8 lg:px-12">
                {SUPPORTERS.map((supporter) => (
                  <SupporterItem key={supporter.name} supporter={supporter} />
                ))}
              </ul>
            </div>
          ) : (
            <div className="group relative mt-12 overflow-hidden border-y border-ink/10 py-8 [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
              <ul className="flex w-max animate-marquee items-center gap-16 pr-16 group-hover:[animation-play-state:paused] motion-reduce:animate-none sm:gap-24 sm:pr-24">
                {[...STRIP, ...STRIP].map((supporter, i) => (
                  <SupporterItem key={`${supporter.name}-${i}`} supporter={supporter} hidden={i >= SUPPORTERS.length} muted />
                ))}
              </ul>
            </div>
          )}
        </motion.div>
      </motion.div>
    </section>
  );
}

function SupporterItem({ supporter, hidden, muted }: { supporter: Supporter; hidden?: boolean; muted?: boolean }) {
  return (
    <li
      aria-hidden={hidden}
      className={cn('flex shrink-0 items-center gap-4 transition duration-500', muted && 'opacity-70 grayscale hover:opacity-100 hover:grayscale-0')}
    >
      {supporter.logo ? (
        <Image src={supporter.logo} alt="" width={56} height={56} className="h-12 w-auto object-contain" />
      ) : (
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-blue font-montserrat text-xs font-bold text-white">{supporter.initials}</span>
      )}
      <span className="flex flex-col">
        <span className="font-playfair text-[22px] leading-tight text-ink">{supporter.name}</span>
        {supporter.detail && <span className="max-w-[240px] font-montserrat text-[11px] leading-snug text-ink/55">{supporter.detail}</span>}
      </span>
    </li>
  );
}
