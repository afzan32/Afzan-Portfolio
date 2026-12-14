import type { ReactNode } from 'react';

export const cardClass = 'rounded-xl border border-border bg-surface p-6';

export function Section({
  id,
  eyebrow,
  title,
  children,
}: {
  id: string;
  eyebrow: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className='border-t border-border py-20'>
      <div className='mx-auto w-full max-w-6xl px-5 sm:px-10'>
        <div className='mb-10'>
          <p className='font-mono text-xs uppercase tracking-[0.12em] text-accent'>
            {eyebrow}
          </p>
          <h2 className='mt-2 text-3xl font-bold sm:text-4xl'>{title}</h2>
        </div>
        {children}
      </div>
    </section>
  );
}
