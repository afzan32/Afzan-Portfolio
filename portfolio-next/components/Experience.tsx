import { experience } from '../data/experience';
import { Section, cardClass } from './Section';

export function Experience() {
  return (
    <Section id='experience' eyebrow='03 // Career & Practice' title='Professional Experience'>
      <ol className='relative ml-2 space-y-6 border-l border-border pl-7'>
        {experience.map((r) => (
          <li key={r.title} className={cardClass + ' relative'}>
            <span className='absolute -left-[34px] top-8 h-2.5 w-2.5 rounded-full bg-accent' aria-hidden />
            <div className='flex flex-wrap items-start justify-between gap-3'>
              <div>
                <h3 className='text-lg font-semibold'>{r.title}</h3>
                <p className='text-sm text-muted'>{r.org}</p>
              </div>
              <span className='rounded-md border border-border px-2.5 py-1 font-mono text-xs text-accent-2'>
                {r.period}
              </span>
            </div>
            <ul className='mt-4 list-disc space-y-1.5 pl-5 text-sm text-muted'>
              {r.bullets.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </Section>
  );
}
