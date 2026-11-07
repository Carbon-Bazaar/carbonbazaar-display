'use client';

import { useRef, useState, type CSSProperties } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Clock, MessageCircle, type LucideIcon } from 'lucide-react';
import { motion, useMotionValueEvent, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { cn } from '@/lib/utils';
import { CARD_PATHS, maskFor } from './notch';
import { FINAL_CTA, SECTION_IDS } from './content';
import { EASE, RevealText } from './motion';

/*
 * The scene is the designer's seedling artwork. Everything is placed in the mockup's
 * own 1600×900 pixel space, so the glass panels, divider and copy land exactly where
 * the designer drew them. Phones show a tighter crop around the seedling.
 */
const SCENE = '/images/landing/sapling-scene.webp';
const CARD_W = 306; // px in scene space; panels keep the notch paths' 3:4 shape
const STEM_X = 798.5;

type Tone = 'light' | 'dark';

/** Glass measured from the mockup (total-least-squares fit across every card edge). */
const GLASS: Record<Tone, string> = {
  light: 'rgba(255,250,243,0.66)',
  dark: 'rgba(43,70,45,0.78)',
};

interface GlassPanel {
  tone: Tone;
  Icon: LucideIcon;
  path: string;
  /** Top-left corner in scene space. */
  x: number;
  y: number;
  align: 'left' | 'right';
}

const PANELS: GlassPanel[] = [
  { tone: 'light', Icon: MessageCircle, path: CARD_PATHS.buyer, x: 459.5, y: 358.5, align: 'left' },
  { tone: 'dark', Icon: Clock, path: CARD_PATHS.seller, x: 827.5, y: 359, align: 'right' },
];

/** Scene-space → stage-percentage helpers (the crop comes from responsive CSS variables). */
const sx = (x: number) => `calc((${x} - var(--cx)) / var(--cw) * 100%)`;
const sy = (y: number) => `calc((${y} - var(--cy)) / var(--ch) * 100%)`;
const sw = (w: number) => `calc(${w} / var(--cw) * 100%)`;
const sh = (h: number) => `calc(${h} / var(--ch) * 100%)`;

const placePanel = (panel: GlassPanel): CSSProperties => ({ left: sx(panel.x), top: sy(panel.y), width: sw(CARD_W), aspectRatio: '3 / 4' });

/** Seeds & pollen drifting up out of the soil (scene-space start positions). */
const SEEDS = [
  { x: 640, y: 780, size: 6, color: '#E9A58A', delay: 0, dur: 9 },
  { x: 720, y: 800, size: 4, color: '#9FC08C', delay: 2.4, dur: 11 },
  { x: 880, y: 790, size: 5, color: '#F2D6A2', delay: 1.1, dur: 10 },
  { x: 960, y: 810, size: 3, color: '#FFFFFF', delay: 3.6, dur: 8 },
  { x: 560, y: 820, size: 4, color: '#F2D6A2', delay: 4.8, dur: 12 },
  { x: 1040, y: 800, size: 6, color: '#E9A58A', delay: 5.5, dur: 10 },
  { x: 790, y: 770, size: 3, color: '#FFFFFF', delay: 6.6, dur: 9 },
  { x: 1180, y: 830, size: 4, color: '#9FC08C', delay: 7.4, dur: 13 },
  { x: 420, y: 830, size: 5, color: '#E9A58A', delay: 8.2, dur: 11 },
];

/** Closing invitation on the designer's watercolour seedling, with its glass panels carrying the message. */
export default function FinalCta() {
  const reduceMotion = useReducedMotion();

  const stageRef = useRef<HTMLDivElement>(null);
  // Bloom while the seedling is on screen: from the stage top at 55% of the viewport to 5%.
  const { scrollYProgress } = useScroll({ target: stageRef, offset: ['start 55%', 'start 5%'] });
  // The painting (and its glass) blooms open from the seedling as the stage scrolls in.
  // Sizes in the stage's container units keep the blot circular at any crop (motion can't tween "auto").
  const bloomSize = useTransform(scrollYProgress, (p: number) => {
    const size = reduceMotion ? 420 : 40 + Math.pow(p, 1.4) * 380;
    return `${size}cqi ${size}cqi`;
  });
  const artY = useTransform(scrollYProgress, [0, 1], ['-3%', '0%']);
  const artScale = useTransform(scrollYProgress, [0, 1], [1.06, 1]);

  // Panels (and the divider) arrive once their glass has bloomed in — white type needs the glass behind it.
  const [bloomed, setBloomed] = useState(false);
  useMotionValueEvent(scrollYProgress, 'change', (p) => {
    if (p > 0.45) setBloomed(true);
  });
  const show = bloomed || !!reduceMotion;

  return (
    <section id={SECTION_IDS.contact} aria-labelledby="cta-title" className="bg-paper-texture relative z-10 overflow-hidden">
      {/* Headline above the scene on phones / tablets */}
      <div className="px-6 pb-4 pt-24 text-center sm:px-10 lg:hidden">
        <RevealText
          as="h2"
          id="cta-title"
          text={FINAL_CTA.title}
          className="mx-auto max-w-xl font-playfair text-[clamp(2.3rem,9vw,3.6rem)] font-normal leading-[0.98] tracking-[-0.02em] !text-ink"
        />
      </div>

      <div
        ref={stageRef}
        className={cn(
          'relative w-full [container-type:inline-size]',
          // Crop of the 1600×900 scene: tight around the seedling on small screens, the full scene on desktop.
          '[--cx:430] [--cy:130] [--cw:730] [--ch:770] lg:[--cx:0] lg:[--cy:0] lg:[--cw:1600] lg:[--ch:900]',
          // Soften the crop's top and bottom edges into the paper on small screens.
          '[mask-image:linear-gradient(to_bottom,transparent,#000_12%,#000_88%,transparent)] lg:[mask-image:none]',
        )}
        style={{ aspectRatio: 'var(--cw) / var(--ch)' }}
      >
        {/* Painting + glass bloom in together — the glass is part of the picture */}
        <motion.div
          aria-hidden="true"
          className="absolute inset-0 overflow-hidden"
          style={{
            WebkitMaskImage: 'url(/textures/ink-bloom-mask.webp)',
            maskImage: 'url(/textures/ink-bloom-mask.webp)',
            WebkitMaskRepeat: 'no-repeat',
            maskRepeat: 'no-repeat',
            WebkitMaskPosition: '50% 64%',
            maskPosition: '50% 64%',
            WebkitMaskSize: bloomSize,
            maskSize: bloomSize,
          }}
        >
          <motion.div className="absolute" style={{ left: sx(0), top: sy(0), width: sw(1600), height: sh(900), y: artY, scale: artScale, originY: 1 }}>
            <Image src={SCENE} alt="" fill sizes="(min-width: 1024px) 100vw, 220vw" className="object-cover" />
          </motion.div>

          {PANELS.map((panel) => (
            <span key={panel.tone} className="absolute" style={{ ...placePanel(panel), ...maskFor(panel.path), backgroundColor: GLASS[panel.tone] }} />
          ))}
        </motion.div>

        {/* Dashed divider drawn down the stem */}
        <motion.span
          aria-hidden="true"
          className="absolute w-0 origin-top border-l-2 border-dashed border-white/90"
          style={{ left: sx(STEM_X), top: sy(150), height: sh(610) }}
          initial={{ scaleY: 0 }}
          animate={{ scaleY: show ? 1 : 0 }}
          transition={{ duration: 1.6, ease: EASE }}
        />

        {/* Seeds drifting up from the soil */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 motion-reduce:hidden">
          {SEEDS.map((seed, i) => (
            <span
              key={i}
              className="absolute rounded-full opacity-0 [animation:seed-drift_var(--dur)_ease-in-out_var(--delay)_infinite]"
              style={
                {
                  left: sx(seed.x),
                  top: sy(seed.y),
                  width: seed.size,
                  height: seed.size,
                  background: seed.color,
                  boxShadow: `0 0 ${seed.size * 2}px ${seed.color}`,
                  '--dur': `${seed.dur}s`,
                  '--delay': `${seed.delay}s`,
                } as CSSProperties
              }
            />
          ))}
        </div>

        {/* Glass panels: outline draws in, message rises */}
        {PANELS.map((panel, i) => (
          <PanelContent key={panel.tone} panel={panel} note={FINAL_CTA.notes[i]} index={i} show={show} withCta={panel.tone === 'dark'} />
        ))}

        {/* Desktop headline, where the mockup's tagline sits */}
        <div className="absolute hidden lg:block" style={{ left: sx(90), top: sy(90), width: sw(600) }}>
          <RevealText
            as="h2"
            text={FINAL_CTA.title}
            className="font-playfair text-[clamp(2.2rem,3.7cqi,4.4rem)] font-normal leading-[0.98] tracking-[-0.02em] !text-ink"
          />
        </div>
      </div>
      <div className="h-16 lg:hidden" />
    </section>
  );
}

function PanelContent({ panel, note, index, show, withCta }: { panel: GlassPanel; note: string; index: number; show: boolean; withCta: boolean }) {
  const light = panel.tone === 'light';
  const right = panel.align === 'right';
  const delay = 0.25 + index * 0.15;

  return (
    <div className="absolute [container-type:inline-size]" style={placePanel(panel)}>
      {/* Outline follows the notch and draws itself in */}
      <svg aria-hidden="true" viewBox="0 0 300 400" preserveAspectRatio="none" className="absolute inset-0 h-full w-full overflow-visible">
        <motion.path
          d={panel.path}
          fill="none"
          vectorEffect="non-scaling-stroke"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: show ? 1 : 0 }}
          transition={{ duration: 1.6, ease: EASE, delay }}
          className={cn('[stroke-width:1.5px]', light ? 'stroke-[#1E3A2A]/80' : 'stroke-white/60')}
        />
      </svg>

      <motion.span
        aria-hidden="true"
        initial={{ opacity: 0, scale: 0.6 }}
        animate={show ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.6 }}
        transition={{ duration: 0.8, ease: EASE, delay: delay + 0.5 }}
        className={cn(
          'absolute top-[9cqi] flex h-[clamp(30px,17cqi,54px)] w-[clamp(30px,17cqi,54px)] items-center justify-center rounded-full bg-white shadow-[0_4px_12px_rgba(15,46,34,0.18)]',
          right ? 'right-[10cqi]' : 'left-[10cqi]',
        )}
      >
        <panel.Icon className="h-[46%] w-[46%] text-brand-green" strokeWidth={1.8} />
      </motion.span>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={show ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
        transition={{ duration: 1.1, ease: EASE, delay: delay + 0.35 }}
        className={cn(
          'absolute inset-x-[10cqi] bottom-[12cqi] flex flex-col gap-[6cqi] font-montserrat',
          right ? 'items-end text-right' : 'items-start',
          light ? 'text-brand-ink' : 'text-white',
        )}
      >
        <p className="text-[clamp(13px,9.4cqi,28px)] font-semibold leading-[1.18]">{note}</p>
        {withCta && (
          <Link
            href={FINAL_CTA.cta.href}
            className="group inline-flex h-[clamp(34px,15cqi,46px)] items-center gap-1.5 whitespace-nowrap rounded-full bg-white px-[clamp(10px,6cqi,20px)] text-[clamp(12px,5.2cqi,15px)] font-semibold text-brand-ink transition-transform duration-300 hover:-translate-y-0.5"
          >
            {FINAL_CTA.cta.label}
            <ArrowRight aria-hidden="true" className="h-[1.1em] w-[1.1em] transition-transform duration-300 group-hover:translate-x-0.5" />
          </Link>
        )}
      </motion.div>
    </div>
  );
}
