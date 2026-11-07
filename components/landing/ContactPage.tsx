'use client';

import { Linkedin, Mail, MapPin } from 'lucide-react';
import { motion } from 'motion/react';
import { CONTACT, CONTACT_DETAILS, FORMS } from './content';
import LeadForm from './LeadForm';
import { EASE, RevealText } from './motion';

const DETAIL_ROW = 'inline-flex items-center gap-3 font-montserrat text-[15px] font-medium text-ink/80';

/** Talk to us: who we are on the left, the form on the right. */
export default function ContactPage() {
  return (
    <section aria-labelledby="contact-title" className="bg-paper-texture relative overflow-hidden pt-28 lg:pt-36">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/textures/wash-sky.webp" alt="" aria-hidden="true" className="pointer-events-none absolute -left-24 top-16 w-[460px] opacity-60" />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/textures/wash-peach.webp" alt="" aria-hidden="true" className="pointer-events-none absolute -bottom-16 -right-16 w-[460px] opacity-60" />

      <div className="relative mx-auto grid max-w-[1440px] gap-12 px-6 pb-20 sm:px-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16 lg:px-12 lg:pb-28">
        <div>
          <RevealText
            as="h1"
            id="contact-title"
            text={CONTACT.title}
            immediate
            delay={0.15}
            className="font-gambetta text-[clamp(2.8rem,6vw,5.5rem)] font-semibold leading-[1.02] tracking-[-0.015em] !text-ink"
          />
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.1, ease: EASE, delay: 0.5 }}
            className="mt-6 max-w-md font-montserrat text-[16px] leading-relaxed text-ink/75 sm:text-[17px]"
          >
            {CONTACT.text}
          </motion.p>
          <motion.ul
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.1, ease: EASE, delay: 0.7 }}
            className="mt-10 flex flex-col items-start gap-4"
          >
            <li>
              <a href={`mailto:${CONTACT_DETAILS.email}`} className={`${DETAIL_ROW} transition-colors hover:text-brand-green-hover`}>
                <Mail aria-hidden="true" size={18} className="shrink-0 text-brand-green" />
                {CONTACT_DETAILS.email}
              </a>
            </li>
            <li>
              <a href={CONTACT_DETAILS.linkedin} target="_blank" rel="noopener noreferrer" className={`${DETAIL_ROW} break-all transition-colors hover:text-brand-green-hover`}>
                <Linkedin aria-hidden="true" size={18} className="shrink-0 text-brand-green" />
                {CONTACT_DETAILS.linkedinLabel}
              </a>
            </li>
            <li className={DETAIL_ROW}>
              <MapPin aria-hidden="true" size={18} className="shrink-0 text-brand-green" />
              {CONTACT_DETAILS.location}
            </li>
          </motion.ul>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, ease: EASE, delay: 0.4 }}
          className="rounded-[22px] border border-ink/15 bg-paper/70 p-6 backdrop-blur-sm sm:p-9"
        >
          <LeadForm name={FORMS.contact.name} fields={FORMS.contact.fields} submit={FORMS.contact.submit} />
        </motion.div>
      </div>
    </section>
  );
}
