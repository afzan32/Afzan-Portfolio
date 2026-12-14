import { profile } from '../data/profile';
import { Section, cardClass } from './Section';

export function About() {
  return (
    <Section id='about' eyebrow='01 // Profile' title='About Me'>
      <div className='grid gap-10 lg:grid-cols-[1fr_1.4fr]'>
        <div className={cardClass}>
          <h3 className='text-lg font-semibold'>Core Security Interests</h3>
          <ul className='mt-4 flex flex-wrap gap-2'>
            {profile.interests.map((i) => (
              <li key={i} className='rounded-md border border-border bg-surface-2 px-3 py-1.5 text-sm'>
                {i}
              </li>
            ))}
          </ul>
        </div>
        <div className='space-y-4 text-muted'>
          {profile.about.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      </div>
    </Section>
  );
}
