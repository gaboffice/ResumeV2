import type { Metadata } from 'next';

import { WorkBriefing } from '@/components/contact/work-briefing';

export const metadata: Metadata = {
  title: 'Start a project',
  description:
    'A short briefing for product and UI work with Gabriel Silva.',
};

export default function ContactPage() {
  return (
    <section className="hero-padding container">
      <WorkBriefing />
    </section>
  );
}
