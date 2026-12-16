import type { Metadata } from 'next';
import SchedulePage from '@/components/sections/SchedulePage';

const title = '2026 Season Recap | Patrick Wingert';
const description =
  'Patrick Wingert’s 2026 race results, splits and stories from five triathlon podiums to a Boston qualifying time at the California International Marathon.';
const images = ['/og-image-v2.webp'];

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/schedule' },
  openGraph: { title, description, url: '/schedule', type: 'website', images },
  twitter: { card: 'summary_large_image', title, description, images },
};

export default function Schedule() {
  return <SchedulePage />;
}
