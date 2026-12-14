'use client';

import { useState } from 'react';
import { projectFilters, projects } from '../data/projects';
import type { ProjectCategory } from '../data/projects';
import { Section, cardClass } from './Section';

export function Projects() {
  const [filter, setFilter] = useState<'all' | ProjectCategory>('all');
  const visible = projects.filter((p) => filter === 'all' || p.categories.includes(filter));

  return (
    <Section id='projects' eyebrow='04 // Work' title='Projects'>
      <div className='mb-6 flex flex-wrap gap-2' role='group' aria-label='Filter projects'>
        {projectFilters.map((f) => (
          <button
            key={f.id}
            type='button'
            aria-pressed={filter === f.id}
            onClick={() => setFilter(f.id)}
            className={
              'rounded-full border px-4 py-2 text-sm transition-colors ' +
              (filter === f.id
                ? 'border-accent bg-accent text-bg'
                : 'border-border bg-surface text-muted hover:text-text')
            }
          >
            {f.label}
          </button>
        ))}
      </div>
      <div className='grid gap-6 md:grid-cols-2'>
        {visible.map((p) => (
          <article key={p.slug} className={cardClass + ' flex flex-col gap-3'}>
            <h3 className='text-lg font-semibold'>{p.title}</h3>
            <p className='text-sm text-muted'>{p.description}</p>
            {p.bullets && (
              <ul className='list-disc space-y-1.5 pl-5 text-sm text-muted'>
                {p.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            )}
            <ul className='mt-auto flex flex-wrap gap-2 pt-2'>
              {p.tags.map((t) => (
                <li key={t} className='rounded-md bg-surface-2 px-2.5 py-1 text-xs text-muted'>
                  {t}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </Section>
  );
}
