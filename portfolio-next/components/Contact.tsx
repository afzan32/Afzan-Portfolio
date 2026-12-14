import { ExternalLink, Mail, MapPin } from 'lucide-react';
import { profile } from '../data/profile';
import { ContactForm } from './ContactForm';
import { Section, cardClass } from './Section';

export function Contact() {
  return (
    <Section id='contact' eyebrow='08 // Establish Connection' title='Contact'>
      <div className='grid gap-10 lg:grid-cols-[1fr_1.4fr]'>
        <div>
          <ul className={cardClass + ' flex flex-col gap-4 text-sm'}>
            <li className='flex items-center gap-3'>
              <Mail size={18} className='text-accent' aria-hidden />
              <a href={'mailto:' + profile.email} className='text-muted hover:text-accent'>{profile.email}</a>
            </li>
            <li className='flex items-center gap-3 text-muted'>
              <MapPin size={18} className='text-accent' aria-hidden />
              {profile.location}
            </li>
            {(
              [
                ['GitHub', profile.links.github],
                ['LinkedIn', profile.links.linkedin],
                ['TryHackMe', profile.links.tryhackme],
              ] as const
            ).map(([label, href]) => (
              <li key={label} className='flex items-center gap-3'>
                <ExternalLink size={18} className='text-accent' aria-hidden />
                <a href={href} target='_blank' rel='noopener noreferrer' className='text-muted hover:text-accent'>
                  {label}
                </a>
              </li>
            ))}
          </ul>
          <p className='mt-6 font-mono text-sm text-accent'>[+] Status: {profile.availability}</p>
        </div>
        <ContactForm />
      </div>
    </Section>
  );
}
