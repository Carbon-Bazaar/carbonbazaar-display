'use client';

import { useRef } from 'react';
import Image from 'next/image';
import { motion, useScroll, useTransform } from 'motion/react';
import { MILESTONES, SECTION_IDS } from './content';
import { Reveal, RevealText } from './motion';

/**
 * Milestones on a deep-forest panel that grows from an inset card to full-bleed
 * as it scrolls into view, the watercolour art drifting slower behind it.
 */
export default function Milestones() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'start start'] });
  const scale = useTransform(scrollYProgress, [0, 1], [0.86, 1]);
  const radius = useTransform(scrollYProgress, [0, 1], [48, 0]);
  const artY = useTransform(scrollYProgress, [0, 1], ['-10%', '0%']);

  return (
    <section id={SECTION_IDS.milestones} ref={ref} aria-labelledby="milestones-title" className="relative z-10 bg-white">
      <motion.div
        style={{ scale, borderRadius: radius }}
        className="relative flex min-h-screen origin-top flex-col justify-center overflow-hidden bg-brand-ink px-6 py-28 text-white sm:px-10 lg:px-16"
      >
        {/* The painting at its own banner shape (stays sharp), in full colour, fading into the forest green */}
        <motion.div
          aria-hidden="true"
          style={{ y: artY }}
          className="absolute inset-x-0 top-0 aspect-[1090/328] min-h-[200px] [mask-image:linear-gradient(to_bottom,#000_40%,transparent_100%)]"
        >
          <Image src={MILESTONES.art} alt="" fill sizes="100vw" className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-b from-brand-ink/20 via-brand-ink/35 to-brand-ink/70" />
          {/* deepen only the side where the heading sits; the right of the painting stays vivid */}
          <div className="absolute inset-0 bg-gradient-to-r from-brand-ink/70 via-brand-ink/30 to-transparent" />
        </motion.div>

        <div className="relative mx-auto w-full max-w-[1300px]">
          <RevealText
            as="h2"
            id="milestones-title"
            text={MILESTONES.title}
            className="font-playfair text-[clamp(2.8rem,7vw,7rem)] font-normal leading-[0.95] tracking-[-0.02em] !text-white"
          />

          <ol className="mt-20 grid gap-x-12 gap-y-10 md:grid-cols-2">
            {MILESTONES.items.map((item, i) => (
              <Reveal key={item} as="li" delay={(i % 2) * 0.1} className="grid grid-cols-[2.5rem_minmax(0,1fr)] items-baseline border-t border-white/20 pt-6">
                <span className="font-montserrat text-xs font-semibold tabular-nums text-[#C8EBB0]">{String(i + 1).padStart(2, '0')}</span>
                <span className="font-playfair text-[clamp(1.35rem,2vw,1.75rem)] leading-snug text-white">{item}</span>
              </Reveal>
            ))}
          </ol>
        </div>
      </motion.div>
    </section>
  );
}
