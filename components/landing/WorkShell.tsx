'use client';

import { useEffect, useRef, type ReactNode } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'motion/react';
import { cn } from '@/lib/utils';
import { WORK, WORK_TABS } from './content';
import { EASE, RevealText, useScrollToId } from './motion';

const TABS_ID = 'work-tabs';

/** The heading and tabs stay put across the six tab URLs; only the tab's content changes. */
export default function WorkShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const scrollToId = useScrollToId();
  // Static hosts may serve a tab as /work-with-us/government.html; match it either way.
  const path = pathname?.replace(/\.html$/, '');
  const activeSlug = WORK_TABS.find((tab) => path?.endsWith(`/${tab.slug}`))?.slug ?? WORK_TABS[0].slug;

  // Keep the active tab visible in the phone row, including when someone lands directly on a tab's URL.
  const rowRef = useRef<HTMLElement>(null);
  useEffect(() => {
    const row = rowRef.current;
    const current = row?.querySelector('[aria-current="page"]');
    if (row && current instanceof HTMLElement) row.scrollTo({ left: current.offsetLeft - (row.clientWidth - current.offsetWidth) / 2 });
  }, [activeSlug]);

  // Switching tabs from further down the page: start reading the new tab from its top.
  const onTabClick = () => {
    const top = document.getElementById(TABS_ID)?.getBoundingClientRect().top ?? 0;
    if (top < 72) scrollToId(TABS_ID);
  };

  const tabLink = (slug: string) => `/work-with-us/${slug}`;

  return (
    <>
      <section aria-labelledby="work-page-title" className="bg-paper-texture relative overflow-hidden pt-28 lg:pt-36">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/textures/wash-sky.webp" alt="" aria-hidden="true" className="pointer-events-none absolute -right-16 -top-10 w-[46vw] max-w-[560px] opacity-70" />
        <div className="relative mx-auto max-w-[1440px] px-6 pb-10 sm:px-10 lg:px-12 lg:pb-16">
          <RevealText
            as="h1"
            id="work-page-title"
            text={WORK.title}
            immediate
            delay={0.15}
            className="font-gambetta text-[clamp(2.6rem,5.6vw,5.5rem)] font-semibold leading-[1.02] tracking-[-0.015em] !text-ink [text-wrap:balance]"
          />
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.1, ease: EASE, delay: 0.6 }}
            className="mt-5 max-w-xl font-montserrat text-[16px] leading-relaxed text-ink/75 sm:text-[17px]"
          >
            {WORK.text}
          </motion.p>
        </div>
      </section>

      <div id={TABS_ID} className="bg-paper-texture relative z-10">
        <div className="mx-auto grid max-w-[1440px] lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]">
          {/* Phones / tablets: a scrolling row of tabs pinned under the header */}
          <nav ref={rowRef} aria-label={WORK.title} data-lenis-prevent className="bg-paper-texture sticky top-[72px] z-20 overflow-x-auto border-y border-ink/15 lg:hidden">
            <ul className="flex w-max gap-2 px-6 py-3 sm:px-10">
              {WORK_TABS.map((tab) => (
                <li key={tab.slug}>
                  <Link
                    href={tabLink(tab.slug)}
                    scroll={false}
                    onClick={onTabClick}
                    aria-current={activeSlug === tab.slug ? 'page' : undefined}
                    className={cn(
                      'flex h-10 items-center whitespace-nowrap rounded-full border px-4 font-montserrat text-[13px] font-semibold transition-colors duration-300',
                      activeSlug === tab.slug ? 'border-brand-ink bg-brand-ink text-white' : 'border-ink/20 text-ink/75',
                    )}
                  >
                    {tab.tab}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Desktop: the same sticky rail as the home page */}
          <aside className="hidden lg:block">
            <nav aria-label={WORK.title} className="sticky top-[72px] px-12 pt-10">
              <ol className="space-y-1">
                {WORK_TABS.map((tab, i) => (
                  <li key={tab.slug}>
                    <Link
                      href={tabLink(tab.slug)}
                      scroll={false}
                      onClick={onTabClick}
                      aria-current={activeSlug === tab.slug ? 'page' : undefined}
                      className={cn(
                        'relative flex items-baseline gap-4 py-1.5 transition-colors duration-500',
                        activeSlug === tab.slug ? 'text-ink' : 'text-ink/40 hover:text-ink/70',
                      )}
                    >
                      <span className="font-montserrat text-[11px] font-semibold tabular-nums">{String(i + 1).padStart(2, '0')}</span>
                      <span className="font-playfair text-[22px] leading-tight">{tab.tab}</span>
                      {activeSlug === tab.slug && (
                        <motion.span
                          layoutId="work-marker"
                          transition={{ type: 'spring', stiffness: 260, damping: 30 }}
                          className="absolute -left-5 top-[1.15rem] h-2 w-2 rounded-full bg-brand-green"
                        />
                      )}
                    </Link>
                  </li>
                ))}
              </ol>
            </nav>
          </aside>

          <div className="min-w-0 border-ink/10 lg:border-l">{children}</div>
        </div>
      </div>
    </>
  );
}
