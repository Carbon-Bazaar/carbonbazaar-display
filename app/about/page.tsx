import type { Metadata } from 'next';
import LandingNav from '@/components/landing/LandingNav';
import AboutPage from '@/components/landing/AboutPage';
import LandingFooter from '@/components/landing/LandingFooter';
import { SmoothScroll } from '@/components/landing/motion';

export const metadata: Metadata = {
  title: 'About us',
  description: 'Carbon Bazaar started at the Converge 2.0 competition. We are based in Goa and backed by a MeitY GENESIS grant through FiiRE Goa.',
  alternates: { canonical: '/about' },
};

export default function About() {
  return (
    <SmoothScroll>
      <LandingNav tone="paper" />
      <main className="bg-paper">
        <AboutPage />
      </main>
      <LandingFooter />
    </SmoothScroll>
  );
}
