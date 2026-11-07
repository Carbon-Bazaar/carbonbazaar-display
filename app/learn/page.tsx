import type { Metadata } from 'next';
import LandingNav from '@/components/landing/LandingNav';
import LearnPage from '@/components/landing/LearnPage';
import LandingFooter from '@/components/landing/LandingFooter';
import { SmoothScroll } from '@/components/landing/motion';
import { LEARN } from '@/components/landing/content';

export const metadata: Metadata = {
  title: LEARN.title,
  description: 'Free, plain-language guides to carbon credits, carbon removal and India’s Carbon Credit Trading Scheme.',
  alternates: { canonical: '/learn' },
};

export default function Learn() {
  return (
    <SmoothScroll>
      <LandingNav tone="paper" />
      <main className="bg-paper">
        <LearnPage />
      </main>
      <LandingFooter />
    </SmoothScroll>
  );
}
