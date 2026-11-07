'use client';

import { useRef, useState, type KeyboardEvent } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { cn } from '@/lib/utils';
import { SECTION_IDS, WORK, WORK_TABS } from './content';
import CtaLink from './CtaLink';
import { EASE, Reveal, RevealText } from './motion';

/** Six tabs, one for each kind of partner: a preview here, the full detail on the tab's own page. */
export default function WorkTeaser() {
  const [active, setActive] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const tab = WORK_TABS[active];

  const onKeyDown = (event: KeyboardEvent) => {
    const step = event.key === 'ArrowRight' ? 1 : event.key === 'ArrowLeft' ? -1 : 0;
    if (!step) return;
    event.preventDefault();
    const next = (active + step + WORK_TABS.length) % WORK_TABS.length;
    setActive(next);
    tabRefs.current[next]?.focus();
  };

  return (
    <section id={SECTION_IDS.workWithUs} aria-labelledby="work-title" className="bg-paper-texture relative z-10 overflow-hidden">
      <div className="mx-auto max-w-[1440px] px-6 py-24 sm:px-10 lg:px-12 lg:py-32">
        <RevealText
          as="h2"
          id="work-title"
          text={WORK.title}
          className="font-playfair text-[clamp(2.4rem,5vw,4.75rem)] font-normal leading-[1.02] tracking-[-0.02em] !text-ink"
        />
        <Reveal delay={0.2} as="p" className="mt-5 max-w-xl font-montserrat text-[16px] leading-relaxed text-ink/70 sm:text-[17px]">
          {WORK.text}
        </Reveal>

        <div role="tablist" aria-label={WORK.title} onKeyDown={onKeyDown} className="mt-10 flex flex-wrap gap-2.5">
          {WORK_TABS.map((item, i) => (
            <button
              key={item.slug}
              ref={(node) => {
                tabRefs.current[i] = node;
              }}
              type="button"
              role="tab"
              id={`work-tab-${item.slug}`}
              aria-selected={active === i}
              aria-controls="work-panel"
              tabIndex={active === i ? 0 : -1}
              onClick={() => setActive(i)}
              className={cn(
                'min-h-11 rounded-full border px-5 py-2 text-left font-montserrat text-[14px] font-semibold transition-colors duration-300',
                active === i ? 'border-brand-ink bg-brand-ink text-white' : 'border-ink/20 text-ink/75 hover:border-ink/50 hover:text-ink',
              )}
            >
              {item.tab}
            </button>
          ))}
        </div>

        <div
          id="work-panel"
          role="tabpanel"
          aria-labelledby={`work-tab-${tab.slug}`}
          className="relative mt-6 overflow-hidden rounded-[22px] border border-ink/15 bg-paper/60 lg:min-h-[420px]"
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={tab.slug}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.45, ease: EASE }}
              className="grid gap-10 p-7 sm:p-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-16 lg:p-14"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`/textures/${tab.wash}.webp`} alt="" aria-hidden="true" className="pointer-events-none absolute -right-20 -top-20 w-[420px] opacity-60" />
              <div className="relative">
                <h3 className="font-playfair text-[clamp(1.9rem,3vw,2.9rem)] font-normal leading-[1.06] !text-ink">{tab.title}</h3>
                <p className="mt-5 max-w-xl font-montserrat text-[16px] leading-[1.7] text-ink/75 sm:text-[17px]">{tab.intro}</p>
                <CtaLink href={`/work-with-us/${tab.slug}`} className="mt-8">
                  {WORK.teaserCta}
                </CtaLink>
              </div>
              <div className="relative">
                <p className="font-montserrat text-[11px] font-semibold uppercase tracking-[0.3em] text-ink/55">{WORK.offersLabel}</p>
                <ul className="mt-4 border-t border-ink/15">
                  {tab.offers.map((offer) => (
                    <li key={offer.title} className="border-b border-ink/15 py-3.5 font-playfair text-[20px] leading-snug text-ink">
                      {offer.title}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
