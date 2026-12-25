import type { Metadata } from 'next';
import LandingNav from '@/components/landing/LandingNav';
import HeroBloom from '@/components/landing/HeroBloom';
import BackedBySheet from '@/components/landing/BackedBySheet';
import FilmSection from '@/components/landing/FilmSection';
import StoryEditorial from '@/components/landing/StoryEditorial';
import RockWeathering from '@/components/landing/RockWeathering';
import WorkTeaser from '@/components/landing/WorkTeaser';
import LearnTeaser from '@/components/landing/LearnTeaser';
import Milestones from '@/components/landing/Milestones';
import TeamTeaser from '@/components/landing/TeamTeaser';
import FinalCta from '@/components/landing/FinalCta';
import LandingFooter from '@/components/landing/LandingFooter';
import { SmoothScroll } from '@/components/landing/motion';

export const metadata: Metadata = {
  alternates: { canonical: '/' },
};

export default function Home() {
  return (
    <SmoothScroll>
      <LandingNav />
      <main className="bg-paper">
        <HeroBloom />
        <BackedBySheet />
        <FilmSection />
        <StoryEditorial />
        <RockWeathering />
        <WorkTeaser />
        <LearnTeaser />
        <Milestones />
        <TeamTeaser />
        <FinalCta />
      </main>
      <LandingFooter />
    </SmoothScroll>
  );
}
