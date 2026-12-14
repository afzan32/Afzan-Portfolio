import { Download } from 'lucide-react';
import { profile } from '../data/profile';
import { Section, cardClass } from './Section';

export function Resume() {
  return (
    <Section id='resume' eyebrow='07 // Resume' title='Resume Download'>
      <div className={cardClass + ' flex flex-wrap items-center justify-between gap-4'}>
        <p className='max-w-xl text-muted'>
          A full overview of my education, experience, projects and certifications.
        </p>
        <a
          href={profile.cv}
          download='Mohamed_Afzan_CV.pdf'
          className='inline-flex items-center gap-2 rounded-lg border border-accent bg-accent px-5 py-3 text-sm font-semibold text-bg transition hover:-translate-y-0.5'
        >
          <Download size={16} aria-hidden /> Download CV (PDF)
        </a>
      </div>
    </Section>
  );
}
