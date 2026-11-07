import type { Metadata } from 'next';
import WorkTabContent from '@/components/landing/WorkTabContent';
import { WORK, WORK_TABS } from '@/components/landing/content';

export const metadata: Metadata = {
  title: WORK.title,
  description: WORK.text,
  alternates: { canonical: '/work-with-us' },
};

export default function WorkWithUs() {
  return <WorkTabContent slug={WORK_TABS[0].slug} />;
}
