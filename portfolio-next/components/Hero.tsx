import Image from 'next/image';
import { Download, ExternalLink, Mail } from 'lucide-react';
import { profile } from '../data/profile';
import { Terminal } from './Terminal';

const btn =
  'inline-flex items-center gap-2 rounded-lg border border-border bg-surface px-5 py-3 text-sm font-semibold transition hover:-translate-y-0.5 hover:border-accent';

export function Hero() {
  return (
    <section className='py-16 sm:py-24'>
      <div className='mx-auto grid w-full max-w-6xl items-center gap-12 px-5 sm:px-10 lg:grid-cols-[1.2fr_1fr]'>
        <div className='animate-fade-up'>
          <div className='mb-7 flex items-center gap-5'>
            <Image
              src={profile.photo}
              alt='Portrait of Mohamed Afzan'
              width={96}
              height={96}
              priority
              className='h-24 w-24 rounded-full border-2 border-accent object-cover object-[center_18%] shadow-lg shadow-accent/20'
            />
            <span className='rounded-full border border-border bg-surface px-3 py-1.5 text-sm text-accent'>
              {profile.availability}
            </span>
          </div>
          <h1 className='text-4xl font-extrabold leading-tight sm:text-6xl'>{profile.name}</h1>
          <p className='mt-4 text-lg text-muted'>{profile.tagline}</p>
          <p className='mt-4 max-w-xl text-muted'>{profile.summary}</p>
          <div className='mt-8 flex flex-wrap gap-3'>
            <a href='#projects' className={btn + ' !border-accent !bg-accent !text-bg'}>
              View Projects
            </a>
            <a href={profile.cv} download='Mohamed_Afzan_CV.pdf' className={btn}>
              <Download size={16} aria-hidden /> Download CV
            </a>
            <a href='#contact' className={btn}>
              <Mail size={16} aria-hidden /> Get in Touch
            </a>
          </div>
          <ul className='mt-6 flex flex-wrap gap-5 font-mono text-sm text-muted'>
            {(
              [
                ['GitHub', profile.links.github],
                ['LinkedIn', profile.links.linkedin],
                ['TryHackMe', profile.links.tryhackme],
              ] as const
            ).map(([label, href]) => (
              <li key={label}>
                <a
                  href={href}
                  target='_blank'
                  rel='noopener noreferrer'
                  className='inline-flex items-center gap-1 hover:text-accent'
                >
                  {label} <ExternalLink size={13} aria-hidden />
                </a>
              </li>
            ))}
          </ul>
        </div>
        <Terminal />
      </div>
    </section>
  );
}
