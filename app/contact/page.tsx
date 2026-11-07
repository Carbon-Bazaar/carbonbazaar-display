import type { Metadata } from 'next';
import LandingNav from '@/components/landing/LandingNav';
import ContactPage from '@/components/landing/ContactPage';
import LandingFooter from '@/components/landing/LandingFooter';
import { SmoothScroll } from '@/components/landing/motion';
import { CONTACT } from '@/components/landing/content';

export const metadata: Metadata = {
  title: CONTACT.title,
  description: CONTACT.text,
  alternates: { canonical: '/contact' },
};

export default function Contact() {
  return (
    <SmoothScroll>
      <LandingNav tone="paper" />
      <main className="bg-paper">
        <ContactPage />
      </main>
      <LandingFooter />
    </SmoothScroll>
  );
}
