import LandingNav from '@/components/landing/LandingNav';
import LandingFooter from '@/components/landing/LandingFooter';
import WorkShell from '@/components/landing/WorkShell';
import { SmoothScroll } from '@/components/landing/motion';

/** Shared by /work-with-us and its six tab URLs, so the heading and tabs stay put when switching. */
export default function WorkWithUsLayout({ children }: { children: React.ReactNode }) {
  return (
    <SmoothScroll>
      <LandingNav tone="paper" />
      <main className="bg-paper">
        <WorkShell>{children}</WorkShell>
      </main>
      <LandingFooter />
    </SmoothScroll>
  );
}
