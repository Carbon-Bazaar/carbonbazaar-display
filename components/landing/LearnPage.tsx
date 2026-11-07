'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'motion/react';
import { FORMS, LEARN } from './content';
import LeadForm from './LeadForm';
import { EASE, PaintReveal, Reveal, RevealText } from './motion';
import RailIndex from './RailIndex';

const { guides: GUIDES, invite: INVITE } = LEARN;

/** Learn: free plain-language guides beside a sticky index, then the invitation to speak. */
export default function LearnPage() {
  const [active, setActive] = useState(0);

  return (
    <div className="bg-paper-texture relative">
      <section aria-labelledby="learn-page-title" className="relative overflow-hidden pt-28 lg:pt-36">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/textures/wash-peach.webp" alt="" aria-hidden="true" className="pointer-events-none absolute -right-16 -top-10 w-[46vw] max-w-[560px] opacity-70" />
        <div className="relative mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-12">
          <RevealText
            as="h1"
            id="learn-page-title"
            text={LEARN.title}
            immediate
            delay={0.15}
            className="max-w-5xl font-gambetta text-[clamp(2.6rem,5.6vw,5.5rem)] font-semibold leading-[1.02] tracking-[-0.015em] !text-ink [text-wrap:balance]"
          />
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.1, ease: EASE, delay: 0.7 }}
            className="mt-6 max-w-2xl font-montserrat text-[16px] leading-relaxed text-ink/75 sm:text-[17px]"
          >
            {LEARN.intro}
          </motion.p>
          <PaintReveal src={LEARN.art} className="mt-12 aspect-[1090/328] w-full rounded-[18px]" sizes="(min-width: 1440px) 1344px, 100vw" priority />
        </div>
      </section>

      <div className="relative mx-auto mt-16 grid max-w-[1440px] lg:mt-24 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]">
        <aside className="hidden lg:block">
          <div className="sticky top-[72px] px-12 pt-10">
            <h2 className="mb-5 font-montserrat text-[11px] font-semibold uppercase tracking-[0.3em] !text-ink/50">{LEARN.guidesLabel}</h2>
            <RailIndex label={LEARN.guidesLabel} items={GUIDES.map((guide) => ({ id: guide.id, label: guide.title }))} active={active} markerId="guide-marker" />
          </div>
        </aside>

        <div className="min-w-0 border-ink/10 lg:border-l">
          {GUIDES.map((guide, i) => (
            <Guide key={guide.id} index={i} onActive={setActive} />
          ))}
        </div>
      </div>

      <section id={INVITE.id} aria-labelledby="invite-title" className="relative mt-8 overflow-hidden border-t border-ink/15">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/textures/wash-sage.webp" alt="" aria-hidden="true" className="pointer-events-none absolute -left-24 top-10 w-[420px] opacity-60" />
        <div className="relative mx-auto grid max-w-[1440px] gap-12 px-6 py-20 sm:px-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16 lg:px-12 lg:py-28">
          <div>
            <RevealText
              as="h2"
              id="invite-title"
              text={INVITE.title}
              className="font-playfair text-[clamp(2.4rem,4.4vw,4.25rem)] font-normal leading-[1.02] tracking-[-0.02em] !text-ink"
            />
            <Reveal delay={0.2} as="p" className="mt-6 max-w-md font-montserrat text-[16px] leading-relaxed text-ink/75 sm:text-[17px]">
              {INVITE.text}
            </Reveal>
          </div>
          <Reveal delay={0.15}>
            <LeadForm name={FORMS.inviteToSpeak.name} fields={FORMS.inviteToSpeak.fields} submit={FORMS.inviteToSpeak.submit} />
          </Reveal>
        </div>
      </section>
    </div>
  );
}

function Guide({ index, onActive }: { index: number; onActive: (index: number) => void }) {
  const guide = GUIDES[index];
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { margin: '-50% 0px -50% 0px' });

  useEffect(() => {
    if (inView) onActive(index);
  }, [inView, index, onActive]);

  return (
    <article id={guide.id} ref={ref} aria-labelledby={`${guide.id}-title`} className="border-b border-ink/15 px-6 py-14 last:border-b-0 sm:px-10 lg:px-14 lg:py-20">
      <span className="font-montserrat text-xs font-semibold tabular-nums text-ink/40">
        {String(index + 1).padStart(2, '0')} / {String(GUIDES.length).padStart(2, '0')}
      </span>
      <RevealText
        as="h2"
        id={`${guide.id}-title`}
        text={guide.title}
        className="mt-4 max-w-3xl font-playfair text-[clamp(1.9rem,3.4vw,3.25rem)] font-normal leading-[1.08] tracking-[-0.015em] !text-ink"
      />
      <Reveal as="p" className="mt-7 max-w-2xl font-montserrat text-[16px] leading-[1.8] text-ink/80 sm:text-[17px]">
        {guide.body}
      </Reveal>
    </article>
  );
}
