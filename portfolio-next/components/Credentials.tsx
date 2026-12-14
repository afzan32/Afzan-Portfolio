import { Award, GraduationCap, Users } from 'lucide-react';
import { certifications, education, leadership, memberships } from '../data/credentials';
import { Section, cardClass } from './Section';

export function Credentials() {
  return (
    <Section id='credentials' eyebrow='06 // Credentials' title='Education and Certifications'>
      <div className='grid gap-6 md:grid-cols-3'>
        {certifications.map((c) => (
          <div key={c.name} className={cardClass}>
            <Award size={20} className='text-accent' aria-hidden />
            <h3 className='mt-3 text-lg font-semibold'>{c.name}</h3>
            <p className='font-mono text-sm text-accent-2'>{c.issuer}</p>
            <p className='mt-3 text-sm text-muted'>{c.note}</p>
          </div>
        ))}
      </div>
      <div className='mt-6 grid gap-6 md:grid-cols-2'>
        <div className={cardClass}>
          <GraduationCap size={20} className='text-accent' aria-hidden />
          <h3 className='mt-3 text-lg font-semibold'>{education.school}</h3>
          <p className='text-sm text-muted'>{education.degree}</p>
          <p className='font-mono text-xs text-accent-2'>{education.period}</p>
          <p className='mt-4 font-mono text-xs uppercase tracking-[0.12em] text-accent'>Relevant coursework</p>
          <ul className='mt-2 list-disc space-y-1 pl-5 text-sm text-muted'>
            {education.coursework.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        </div>
        <div className={cardClass}>
          <Users size={20} className='text-accent' aria-hidden />
          <h3 className='mt-3 text-lg font-semibold'>Leadership &amp; Memberships</h3>
          <ul className='mt-3 list-disc space-y-1.5 pl-5 text-sm text-muted'>
            {leadership.map((l) => (
              <li key={l}>{l}</li>
            ))}
            {memberships.map((m) => (
              <li key={m}>{m}</li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
