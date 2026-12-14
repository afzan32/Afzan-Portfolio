import { Code, Flag, Network, Shield, Terminal } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { skillGroups } from '../data/skills';
import { Section, cardClass } from './Section';

const icons: Record<string, LucideIcon> = {
  code: Code,
  shield: Shield,
  network: Network,
  terminal: Terminal,
  flag: Flag,
};

export function Skills() {
  return (
    <Section id='skills' eyebrow='02 // Technical Stack' title='Technical Skills'>
      <div className='grid gap-6 sm:grid-cols-2 lg:grid-cols-3'>
        {skillGroups.map((g) => {
          const Icon = icons[g.icon] ?? Code;
          return (
            <div key={g.title} className={cardClass}>
              <div className='flex items-center gap-3'>
                <Icon size={20} className='text-accent' aria-hidden />
                <h3 className='text-lg font-semibold'>{g.title}</h3>
              </div>
              <ul className='mt-4 flex flex-wrap gap-2'>
                {g.items.map((s) => (
                  <li key={s} className='rounded-md border border-border bg-surface-2 px-2.5 py-1.5 text-sm'>
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </Section>
  );
}
