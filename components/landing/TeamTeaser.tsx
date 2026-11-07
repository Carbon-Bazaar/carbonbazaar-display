'use client';

import { TEAM_TEASER } from './content';
import CtaLink from './CtaLink';
import { Reveal } from './motion';

/** A short pointer to the founders' bios on the About page. */
export default function TeamTeaser() {
  return (
    <section aria-label="Team" className="bg-paper-texture relative z-10 px-6 pt-20 sm:px-10 lg:px-12 lg:pt-28">
      <Reveal className="mx-auto flex max-w-[1344px] flex-col gap-6 rounded-[22px] border border-ink/15 bg-paper/60 p-7 sm:p-9 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <p className="max-w-2xl font-playfair text-[clamp(1.5rem,2.6vw,2.2rem)] leading-tight text-ink">{TEAM_TEASER.text}</p>
          <p className="mt-3 font-montserrat text-[14px] font-medium text-ink/60">{TEAM_TEASER.names.join(' · ')}</p>
        </div>
        <CtaLink href={TEAM_TEASER.cta.href} variant="outline" className="shrink-0 self-start lg:self-auto">
          {TEAM_TEASER.cta.label}
        </CtaLink>
      </Reveal>
    </section>
  );
}
