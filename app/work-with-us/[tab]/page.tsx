import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import WorkTabContent from '@/components/landing/WorkTabContent';
import { WORK_TABS } from '@/components/landing/content';

interface TabPageProps {
  params: Promise<{ tab: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return WORK_TABS.map((tab) => ({ tab: tab.slug }));
}

export async function generateMetadata({ params }: TabPageProps): Promise<Metadata> {
  const { tab: slug } = await params;
  const tab = WORK_TABS.find((item) => item.slug === slug);
  if (!tab) return {};
  return {
    title: tab.title,
    description: tab.intro,
    alternates: { canonical: `/work-with-us/${tab.slug}` },
  };
}

export default async function WorkTabPage({ params }: TabPageProps) {
  const { tab: slug } = await params;
  if (!WORK_TABS.some((item) => item.slug === slug)) notFound();
  return <WorkTabContent slug={slug} />;
}
