'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { AnimatePresence, motion, useInView } from 'motion/react';
import { PLACES, SECTION_IDS, WHAT_WE_DO } from './content';
import { EASE, PaintReveal, Reveal, RevealText } from './motion';
import RailIndex from './RailIndex';

const CHAPTERS = WHAT_WE_DO.items;

/**
 * What we do (after altcarbon.com): a sticky left rail with a chapter index and a
 * reshuffling deck of Goa photographs, and a right column of chapters — pinned
 * headings, brush-painted art, statements and detail.
 */
export default function StoryEditorial() {
  const [active, setActive] = useState(0);

  return (
    <section id={SECTION_IDS.whatWeDo} aria-label={WHAT_WE_DO.title} className="bg-paper-texture relative z-10">
      <div className="mx-auto grid max-w-[1440px] lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <aside className="hidden lg:block">
          <div className="sticky top-[72px] flex h-[calc(100vh-72px)] flex-col justify-between px-12 pb-12 pt-10">
            <div>
              <h2 className="mb-5 font-playfair text-[clamp(2rem,3vw,3rem)] font-normal leading-none tracking-[-0.015em] !text-ink">{WHAT_WE_DO.title}</h2>
              <RailIndex label={WHAT_WE_DO.title} items={CHAPTERS} active={active} markerId="chapter-marker" />
            </div>
            <PhotoDeck active={active} />
          </div>
        </aside>

        <div className="border-ink/10 lg:border-l">
          <h2 className="px-6 pb-2 pt-12 font-playfair text-[clamp(2.4rem,9vw,3.4rem)] font-normal leading-none tracking-[-0.015em] !text-ink sm:px-10 lg:hidden">{WHAT_WE_DO.title}</h2>
          {CHAPTERS.map((chapter, i) => (
            <Chapter key={chapter.id} index={i} onActive={setActive} />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── Left rail ───────────────────────── */

/** Deck position for each card relative to the active one (0 = on top). */
const DECK_POSE = [
  { rotate: 0, x: 0, y: 0, scale: 1, zIndex: 3, filter: 'saturate(1)' },
  { rotate: -5, x: -18, y: 12, scale: 0.95, zIndex: 2, filter: 'saturate(0.7)' },
  { rotate: 6, x: 20, y: 22, scale: 0.9, zIndex: 1, filter: 'saturate(0.5)' },
] as const;

function PhotoDeck({ active }: { active: number }) {
  const place = PLACES[active];
  return (
    <figure className="w-full">
      <div className="relative aspect-[4/5] max-w-[min(330px,calc(80vh-360px))]">
        {/* Offset outlines echo a stack of prints */}
        <span aria-hidden="true" className="absolute inset-0 translate-x-3 translate-y-3 rounded-[22px] border border-ink/15" />
        <span aria-hidden="true" className="absolute inset-0 translate-x-6 translate-y-6 rounded-[22px] border border-ink/10" />
        {PLACES.map((photo, i) => {
          const pose = DECK_POSE[(i - active + PLACES.length) % PLACES.length];
          return (
            <motion.div
              key={photo.src}
              initial={false}
              animate={pose}
              transition={{ type: 'spring', stiffness: 120, damping: 20, mass: 0.9 }}
              className="absolute inset-0 overflow-hidden rounded-[22px] border-[6px] border-white bg-white shadow-[0_25px_50px_-20px_rgba(15,46,34,0.45)]"
            >
              <Image src={photo.src} alt={`${photo.note} in ${photo.place}, Goa`} fill sizes="330px" className="object-cover" />
            </motion.div>
          );
        })}
      </div>
      <figcaption className="mt-10 h-10 overflow-hidden">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={place.place}
            initial={{ y: 24, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -24, opacity: 0 }}
            transition={{ duration: 0.6, ease: EASE }}
            className="flex items-baseline gap-3"
          >
            <span className="font-playfair text-xl text-ink">{place.place}</span>
            <span className="font-montserrat text-xs font-medium uppercase tracking-[0.2em] text-ink/50">{place.note}</span>
          </motion.div>
        </AnimatePresence>
      </figcaption>
    </figure>
  );
}

/* ───────────────────────── Chapters ───────────────────────── */

function Chapter({ index, onActive }: { index: number; onActive: (index: number) => void }) {
  const chapter = CHAPTERS[index];
  const ref = useRef<HTMLElement>(null);
  // Active while the chapter crosses the middle of the viewport.
  const inView = useInView(ref, { margin: '-50% 0px -50% 0px' });

  useEffect(() => {
    if (inView) onActive(index);
  }, [inView, index, onActive]);

  return (
    <article id={chapter.id} ref={ref} aria-labelledby={`${chapter.id}-title`} className="relative px-6 pb-24 sm:px-10 lg:px-14 lg:pb-32">
      <header className="bg-paper-texture sticky top-[72px] z-10 -mx-6 flex items-baseline justify-between border-b border-ink/15 px-6 py-5 sm:-mx-10 sm:px-10 lg:-mx-14 lg:px-14">
        <h3 id={`${chapter.id}-title`} className="font-playfair text-[26px] font-normal leading-none !text-ink sm:text-[30px]">
          {chapter.label}
        </h3>
        <span className="font-montserrat text-xs font-semibold tabular-nums text-ink/40">
          {chapter.index} / {String(CHAPTERS.length).padStart(2, '0')}
        </span>
      </header>

      <PaintReveal src={chapter.art} className="mt-8 aspect-[1090/328] w-full rounded-[18px]" />

      <RevealText
        as="p"
        text={chapter.statement}
        className="mt-12 max-w-3xl font-playfair text-[clamp(1.9rem,3.4vw,3.25rem)] leading-[1.08] tracking-[-0.015em] text-ink"
      />

      <Reveal as="p" className="mt-10 max-w-2xl font-montserrat text-[16px] leading-[1.75] text-ink/75">
        {chapter.body}
      </Reveal>
    </article>
  );
}
