import { Trophy } from 'lucide-react';
import { ctf } from '../data/credentials';
import { Section, cardClass } from './Section';

export function Ctf() {
  return (
    <Section id='ctf' eyebrow='05 // Competitions' title='CTF Achievements'>
      <div className='grid gap-6 lg:grid-cols-[1fr_1.4fr]'>
        <div className={cardClass + ' flex flex-col items-start gap-2'}>
          <Trophy size={24} className='text-accent' aria-hidden />
          <p className='font-mono text-5xl font-bold text-accent'>{ctf.headline}</p>
          <p className='text-muted'>{ctf.label}</p>
          <p className='mt-2 text-sm text-muted'>
            {ctf.team} &middot; since {ctf.since}
          </p>
        </div>
        <ul className={cardClass + ' list-disc space-y-3 pl-11 text-muted'}>
          {ctf.highlights.map((h) => (
            <li key={h}>{h}</li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
