'use client';

import { useRef } from 'react';
import { motion, useScroll, useSpring } from 'motion/react';
import { FORMS, WORK, WORK_TABS } from './content';
import CtaLink from './CtaLink';
import LeadForm from './LeadForm';
import { PaintReveal, Reveal, RevealText, useScrollToId } from './motion';

const REGISTER_ID = 'register-interest';

/** One partner's page: what we offer, how it works, where we are, and the next step. */
export default function WorkTabContent({ slug }: { slug: string }) {
  const tab = WORK_TABS.find((item) => item.slug === slug) ?? WORK_TABS[0];
  const position = WORK_TABS.indexOf(tab) + 1;
  const scrollToId = useScrollToId();
  const stepsRef = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: stepsRef, offset: ['start 70%', 'end 60%'] });
  const stem = useSpring(scrollYProgress, { stiffness: 100, damping: 28 });
  const hasRegisterForm = tab.cta.href === `#${REGISTER_ID}`;

  return (
    <article aria-labelledby="work-tab-title" className="px-6 pb-24 sm:px-10 lg:px-14 lg:pb-32">
      <header className="flex items-baseline justify-between gap-4 border-b border-ink/15 py-5">
        <h2 id="work-tab-title" className="font-playfair text-[26px] font-normal leading-tight !text-ink sm:text-[30px]">
          {tab.title}
        </h2>
        <span className="shrink-0 font-montserrat text-xs font-semibold tabular-nums text-ink/40">
          {String(position).padStart(2, '0')} / {String(WORK_TABS.length).padStart(2, '0')}
        </span>
      </header>

      <PaintReveal src={tab.art} className="mt-8 aspect-[1090/328] w-full rounded-[18px]" sizes="(min-width: 1024px) 65vw, 100vw" priority />

      <RevealText
        as="p"
        text={tab.intro}
        className="mt-12 max-w-3xl font-playfair text-[clamp(1.75rem,2.9vw,2.75rem)] leading-[1.12] tracking-[-0.015em] text-ink"
      />

      <h3 className="mt-20 font-montserrat text-[11px] font-semibold uppercase tracking-[0.3em] !text-brand-green">{WORK.offersLabel}</h3>
      <ol className="mt-5 border-t border-ink/15">
        {tab.offers.map((offer, i) => (
          <Reveal key={offer.title} as="li" delay={(i % 3) * 0.08} className="border-b border-ink/15">
            <div className="group grid grid-cols-[3rem_minmax(0,1fr)] items-start gap-x-4 py-7 sm:grid-cols-[4rem_minmax(0,1fr)]">
              <span className="pt-1 font-montserrat text-xs font-semibold tabular-nums text-ink/35 transition-colors duration-500 group-hover:text-brand-green">
                {String(i + 1).padStart(2, '0')}
              </span>
              <div>
                <h4 className="font-playfair text-[24px] font-normal leading-tight !text-ink transition-transform duration-500 ease-out group-hover:translate-x-1.5">{offer.title}</h4>
                <p className="mt-2 max-w-xl font-montserrat text-[15px] leading-relaxed text-ink/70">{offer.body}</p>
              </div>
            </div>
          </Reveal>
        ))}
      </ol>

      <h3 className="mt-20 font-montserrat text-[11px] font-semibold uppercase tracking-[0.3em] !text-brand-green">{WORK.stepsLabel}</h3>
      <ol ref={stepsRef} className="relative mt-7 space-y-8 pl-10">
        <span aria-hidden="true" className="absolute bottom-0 left-[11px] top-0 w-px bg-ink/15" />
        <motion.span aria-hidden="true" style={{ scaleY: stem }} className="absolute bottom-0 left-[10px] top-0 w-[3px] origin-top rounded-full bg-brand-green" />
        {tab.steps.map((step, i) => (
          <li key={step} className="relative">
            <span className="absolute -left-10 top-0 flex h-6 w-6 items-center justify-center rounded-full bg-brand-green font-montserrat text-[10px] font-bold text-white ring-4 ring-paper">
              {i + 1}
            </span>
            <p className="max-w-xl font-montserrat text-[16px] leading-relaxed text-ink/80">{step}</p>
          </li>
        ))}
      </ol>

      <Reveal className="relative mt-20 overflow-hidden rounded-[22px] border border-ink/15 bg-paper/60 p-7 sm:p-10">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`/textures/${tab.wash}.webp`} alt="" aria-hidden="true" className="pointer-events-none absolute -right-16 -top-16 w-80 opacity-60" />
        <p className="relative font-montserrat text-[11px] font-semibold uppercase tracking-[0.3em] text-brand-green">{WORK.statusLabel}</p>
        <p className="relative mt-4 max-w-2xl font-playfair text-[clamp(1.4rem,2.2vw,1.9rem)] leading-snug text-ink">{tab.status}</p>
        {hasRegisterForm ? (
          <button
            type="button"
            onClick={() => scrollToId(REGISTER_ID)}
            className="relative mt-7 inline-flex h-12 items-center rounded-full bg-brand-green px-7 font-montserrat text-[15px] font-semibold text-white shadow-[0_10px_30px_-12px_rgba(70,153,39,0.8)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-green-hover"
          >
            {tab.cta.label}
          </button>
        ) : (
          <CtaLink href={tab.cta.href} className="relative mt-7">
            {tab.cta.label}
          </CtaLink>
        )}
      </Reveal>

      {hasRegisterForm && (
        <section id={REGISTER_ID} aria-labelledby="register-title" className="mt-20">
          <h3 id="register-title" className="font-playfair text-[clamp(1.9rem,3vw,2.75rem)] font-normal leading-tight !text-ink">
            {tab.cta.label}
          </h3>
          <LeadForm name={FORMS.registerInterest.name} fields={FORMS.registerInterest.fields} submit={FORMS.registerInterest.submit} className="mt-8" />
        </section>
      )}
    </article>
  );
}
