'use client';

import { useRef } from 'react';
import Link from 'next/link';
import { ArrowUpRight, Linkedin, Mail, MapPin } from 'lucide-react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ABOUT_LINK, FOOTER, SECTION_IDS, SUPPORTERS } from './content';
import { useScrollToId } from './motion';
import BrandLogo from './BrandLogo';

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
        <div className="grid gap-14 border-b border-white/15 pb-16 lg:grid-cols-[minmax(0,1.3fr)_repeat(3,minmax(0,1fr))]">
          <div>
            <p className="max-w-sm font-playfair text-[28px] leading-snug text-white">{FOOTER.blurb}</p>
            <a
              href={`mailto:${FOOTER.email}`}
              className="group mt-8 inline-flex items-center gap-2 text-[15px] font-semibold text-[#CDEBB9] transition-colors hover:text-white"
            >
              {FOOTER.email}
              <ArrowUpRight size={18} className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </div>

          <FooterColumn title="Quick links">
            {FOOTER.links.map((link) => (
              <li key={link.id}>
                <button type="button" onClick={() => scrollToId(link.id)} className="text-[15px] text-white/70 transition-colors hover:text-white">
                  {link.label}
                </button>
              </li>
            ))}
            <li>
              <Link href={ABOUT_LINK.href} className="text-[15px] text-white/70 transition-colors hover:text-white">
                {ABOUT_LINK.label}
              </Link>
            </li>
          </FooterColumn>

          <FooterColumn title="Connect">
            <li>
              <a href={FOOTER.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-[15px] text-white/70 transition-colors hover:text-white">
                <Linkedin size={16} /> LinkedIn
              </a>
            </li>
            <li>
              <a href={`mailto:${FOOTER.email}`} className="inline-flex items-center gap-2 text-[15px] text-white/70 transition-colors hover:text-white">
                <Mail size={16} /> Email us
              </a>
            </li>
            <li className="inline-flex items-center gap-2 text-[15px] text-white/70">
              <MapPin size={16} /> {FOOTER.location}
            </li>
          </FooterColumn>

          <FooterColumn title="Supported by">
            {SUPPORTERS.map((s) => (
              <li key={s.name} className="text-[15px] text-white/70">
                {s.name}
              </li>
            ))}
          </FooterColumn>
        </div>

        <div className="flex flex-col gap-3 py-6 text-[13px] text-white/45 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} CarbonBazaar. All rights reserved.</p>
          <button type="button" onClick={() => scrollToId(SECTION_IDS.home)} className="self-start transition-colors hover:text-white sm:self-auto">
            Back to top ↑
          </button>
        </div>
      </div>

      {/* Giant logo (the site's vector wordmark), shown in full; settles into place as you reach the end */}
      <div aria-hidden="true" className="relative select-none px-2 pb-10 pt-2 text-center text-[clamp(3.6rem,15.6vw,14.5rem)] leading-none sm:pb-14">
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
