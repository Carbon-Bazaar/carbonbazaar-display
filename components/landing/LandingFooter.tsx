'use client';

import { useRef } from 'react';
import Link from 'next/link';
import { ArrowUpRight, Linkedin, Mail, MapPin } from 'lucide-react';
import { motion, useScroll, useTransform } from 'motion/react';
import { CONTACT_DETAILS, FOOTER, SECTION_IDS, SUPPORTERS, WORK, WORK_TABS } from './content';
import { useScrollToId } from './motion';
import BrandLogo from './BrandLogo';

const FOOTER_LINK = 'text-[15px] text-white/70 transition-colors hover:text-white';

/** Footer with the full Carbon Bazaar logo, settling into place as you reach the end. */
export default function LandingFooter() {
  const ref = useRef<HTMLElement>(null);
  const scrollToId = useScrollToId();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end end'] });
  const logoY = useTransform(scrollYProgress, [0.4, 0.95], ['30%', '0%']);
  const logoOpacity = useTransform(scrollYProgress, [0.4, 0.85], [0, 1]);

  return (
    <footer ref={ref} className="relative z-10 overflow-hidden bg-brand-ink font-montserrat text-white">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/textures/wash-sky.webp" alt="" aria-hidden="true" className="pointer-events-none absolute -left-32 top-10 w-[560px] opacity-20 mix-blend-screen" />

      <div className="relative mx-auto max-w-[1440px] px-6 pt-24 sm:px-10 lg:px-12">
        <div className="grid gap-x-10 gap-y-14 border-b border-white/15 pb-16 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-[minmax(0,1.3fr)_repeat(4,minmax(0,1fr))]">
          <div className="sm:col-span-2 lg:col-span-4 xl:col-span-1">
            <p className="max-w-sm font-playfair text-[28px] leading-snug text-white">{FOOTER.blurb}</p>
            <a
              href={`mailto:${CONTACT_DETAILS.email}`}
              className="group mt-8 inline-flex items-center gap-2 text-[15px] font-semibold text-[#CDEBB9] transition-colors hover:text-white"
            >
              {CONTACT_DETAILS.email}
              <ArrowUpRight size={18} className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </div>

          <FooterColumn title="Quick links">
            {FOOTER.links.map((link) =>
              'href' in link ? (
                <li key={link.href}>
                  <Link href={link.href} className={FOOTER_LINK}>
                    {link.label}
                  </Link>
                </li>
              ) : (
                <li key={link.id}>
                  <button type="button" onClick={() => scrollToId(link.id)} className={FOOTER_LINK}>
                    {link.label}
                  </button>
                </li>
              ),
            )}
          </FooterColumn>

          <FooterColumn title={WORK.title}>
            {WORK_TABS.map((tab) => (
              <li key={tab.slug}>
                <Link href={`/work-with-us/${tab.slug}`} className={FOOTER_LINK}>
                  {tab.tab}
                </Link>
              </li>
            ))}
          </FooterColumn>

          <FooterColumn title="Connect">
            <li>
              <a href={CONTACT_DETAILS.linkedin} target="_blank" rel="noopener noreferrer" className={`inline-flex items-center gap-2 ${FOOTER_LINK}`}>
                <Linkedin size={16} /> LinkedIn
              </a>
            </li>
            <li>
              <a href={`mailto:${CONTACT_DETAILS.email}`} className={`inline-flex items-center gap-2 ${FOOTER_LINK}`}>
                <Mail size={16} /> Email us
              </a>
            </li>
            <li className="inline-flex items-center gap-2 text-[15px] text-white/70">
              <MapPin size={16} /> {CONTACT_DETAILS.location}
            </li>
          </FooterColumn>

          <FooterColumn title="Supported by">
            {SUPPORTERS.map((s) => (
              <li key={s.name} className="text-[15px] text-white/70">
                {s.detail ? `${s.name} ${s.detail}` : s.name}
              </li>
            ))}
          </FooterColumn>
        </div>

        <div className="flex flex-col gap-3 py-6 text-[13px] text-white/45 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {FOOTER.legalName}. All rights reserved.{' '}
            <Link href="/privacy" className="underline underline-offset-2 transition-colors hover:text-white">
              Privacy policy
            </Link>
          </p>
          <button type="button" onClick={() => scrollToId(SECTION_IDS.home)} className="self-start transition-colors hover:text-white sm:self-auto">
            Back to top ↑
          </button>
        </div>
      </div>

      {/* Giant logo (the site's vector wordmark), shown in full; settles into place as you reach the end */}
      <div aria-hidden="true" className="relative select-none px-2 pb-12 pt-4 text-center text-[clamp(2.4rem,7.5vw,6.25rem)] leading-none sm:pb-16">
        <motion.div style={{ y: logoY, opacity: logoOpacity }} className="inline-block">
          <BrandLogo size="inherit" tone="light" />
        </motion.div>
      </div>
    </footer>
  );
}

function FooterColumn({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="mb-5 text-[11px] font-semibold uppercase tracking-[0.3em] text-white/45">{title}</p>
      <ul className="space-y-3">{children}</ul>
    </div>
  );
}
