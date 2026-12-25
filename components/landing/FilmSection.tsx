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
      <div className="mx-auto grid max-w-[1720px] items-center gap-8 px-6 py-14 sm:px-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-16 lg:px-12 lg:py-20">
        <Reveal className="order-last lg:order-first">
          <div className="relative aspect-video overflow-hidden rounded-[22px] bg-ink shadow-[0_30px_60px_-30px_rgba(15,46,34,0.45)]">
            {playing ? (
              <video ref={(v) => v?.focus()} src={FILM.src} poster={FILM.poster} controls autoPlay playsInline className="h-full w-full" aria-label={FILM.title} />
            ) : (
              <button
                type="button"
                onClick={() => setPlaying(true)}
                aria-label={`Play the film, ${FILM.length}`}
                className="group absolute inset-0 block text-left focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-inset focus-visible:ring-brand-green"
              >
                <Image src={FILM.poster} alt="" fill sizes="(min-width: 1024px) 58vw, 100vw" className="object-cover transition-transform duration-1000 ease-out group-hover:scale-[1.02]" />
                <span aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(20deg,rgba(15,46,34,0.6),transparent_45%)]" />
                <span aria-hidden="true" className="absolute bottom-4 left-4 flex items-center gap-3 sm:bottom-6 sm:left-6 sm:gap-4">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-paper text-ink transition-colors duration-300 group-hover:bg-white sm:h-16 sm:w-16">
                    <Play size={22} fill="currentColor" strokeWidth={0} className="ml-1" />
                  </span>
                  <span className="font-montserrat text-white">
                    <span className="hidden text-[16px] font-semibold sm:block">Play the film</span>
                    <span className="block text-[13px] font-medium tabular-nums text-white/85 sm:text-[14px]">{FILM.length}</span>
                  </span>
                </span>
              </button>
            )}
          </div>
        </Reveal>

        <Reveal>
          <h2 id="film-title" className="font-playfair [text-wrap:balance] text-[clamp(2rem,3.2vw,3rem)] font-normal leading-[1.1] tracking-[-0.015em] !text-ink">
            {FILM.title}
          </h2>
          <p className="mt-4 max-w-[400px] font-montserrat text-[16px] font-medium leading-relaxed text-ink/70 lg:mt-5">{FILM.text}</p>
        </Reveal>
      </div>
    </section>
  );
}
