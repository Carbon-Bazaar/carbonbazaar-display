'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Play } from 'lucide-react';
import { FILM } from './content';
import { Reveal } from './motion';

/** The explainer film. Only the still is loaded with the page; the film itself loads on click. */
export default function FilmSection() {
  const [playing, setPlaying] = useState(false);

  return (
    <section aria-labelledby="film-title" className="bg-paper-texture relative z-10 border-b border-ink/10">
      <div className="mx-auto max-w-[1280px] px-6 pb-20 pt-16 sm:px-10 lg:px-12 lg:pb-28 lg:pt-24">
        <Reveal className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
          <h2 id="film-title" className="font-playfair text-[clamp(2rem,3.4vw,3.2rem)] font-normal leading-[1.08] tracking-[-0.015em] !text-ink">
            {FILM.title}
          </h2>
          <p className="max-w-[420px] font-montserrat text-[15px] font-medium leading-relaxed text-ink/70 lg:pb-1">{FILM.text}</p>
        </Reveal>

        <Reveal className="mt-9 lg:mt-12">
          <div className="relative aspect-video overflow-hidden rounded-[22px] bg-ink shadow-[0_30px_60px_-30px_rgba(15,46,34,0.45)]">
            {playing ? (
              <video src={FILM.src} poster={FILM.poster} controls autoPlay playsInline className="h-full w-full" aria-label={FILM.title} />
            ) : (
              <button
                type="button"
                onClick={() => setPlaying(true)}
                aria-label={`Play the film, ${FILM.length}`}
                className="group absolute inset-0 block text-left focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-inset focus-visible:ring-brand-green"
              >
                <Image src={FILM.poster} alt="" fill sizes="(min-width: 1280px) 1184px, 100vw" className="object-cover transition-transform duration-1000 ease-out group-hover:scale-[1.02]" />
                <span aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(20deg,rgba(15,46,34,0.6),transparent_45%)]" />
                <span aria-hidden="true" className="absolute bottom-4 left-4 flex items-center gap-3 sm:bottom-8 sm:left-8 sm:gap-5">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-paper text-ink transition-colors duration-300 group-hover:bg-white sm:h-20 sm:w-20">
                    <Play size={22} fill="currentColor" strokeWidth={0} className="ml-1" />
                  </span>
                  <span className="font-montserrat text-white">
                    <span className="hidden text-[18px] font-semibold sm:block">Play the film</span>
                    <span className="block text-[13px] font-medium tabular-nums text-white/85 sm:text-[15px]">{FILM.length}</span>
                  </span>
                </span>
              </button>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
