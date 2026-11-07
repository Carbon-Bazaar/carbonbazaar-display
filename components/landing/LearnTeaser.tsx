'use client';

import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { LEARN, LEARN_TEASER, SECTION_IDS } from './content';
import CtaLink from './CtaLink';
import { Reveal, RevealText } from './motion';

/** Learn: the invitation on the left, and every guide one click away on the right. */
export default function LearnTeaser() {
  return (
    <section id={SECTION_IDS.learn} aria-labelledby="learn-title" className="relative z-10 bg-white">
      <div className="mx-auto grid max-w-[1440px] gap-14 px-6 py-24 sm:px-10 lg:grid-cols-[minmax(0,6fr)_minmax(0,6fr)] lg:gap-20 lg:px-12 lg:py-32">
        <div>
          <RevealText
            as="h2"
            id="learn-title"
            text={LEARN_TEASER.title}
            className="font-playfair text-[clamp(2.4rem,5vw,4.75rem)] font-normal leading-[1.02] tracking-[-0.02em] !text-ink"
          />
          <Reveal delay={0.2} as="p" className="mt-6 max-w-xl font-montserrat text-[16px] leading-relaxed text-ink/70 sm:text-[17px]">
            {LEARN_TEASER.text}
          </Reveal>
          <Reveal delay={0.3} className="mt-9 flex flex-wrap gap-3">
            <CtaLink href={LEARN_TEASER.primary.href}>{LEARN_TEASER.primary.label}</CtaLink>
            <CtaLink href={LEARN_TEASER.secondary.href} variant="outline">
              {LEARN_TEASER.secondary.label}
            </CtaLink>
          </Reveal>
        </div>

        <ol className="border-t border-ink/15">
          {LEARN.guides.map((guide, i) => (
            <Reveal key={guide.id} as="li" delay={(i % 3) * 0.08} className="border-b border-ink/15">
              <Link href={`/learn#${guide.id}`} className="group grid grid-cols-[2.5rem_minmax(0,1fr)_auto] items-baseline gap-x-3 py-5">
                <span className="font-montserrat text-xs font-semibold tabular-nums text-ink/35 transition-colors duration-500 group-hover:text-brand-green">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className="font-playfair text-[22px] leading-snug text-ink transition-transform duration-500 ease-out group-hover:translate-x-1.5">{guide.title}</span>
                <ArrowUpRight
                  aria-hidden="true"
                  size={20}
                  className="self-center text-ink/25 transition-all duration-500 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-brand-green"
                />
              </Link>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
