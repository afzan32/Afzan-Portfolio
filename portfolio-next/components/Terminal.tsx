'use client';

import { useState } from 'react';
import { profile } from '../data/profile';

const commands = {
  whoami: [
    'mohamed-afzan',
    'Web Application Penetration Tester',
    'Computer Engineering undergraduate, University of Jaffna',
    'Focus: OWASP Top 10 . Network Security . Python Automation',
  ],
  skills: [
    'Python, JavaScript, Java',
    'Web App Pentesting, Vulnerability Assessment',
    'Burp Suite, Nmap, Wireshark',
    'Linux, Windows',
  ],
  status: ['[+] Status: ' + profile.availability],
  contact: ['Use the contact form below or email:', profile.email],
} as const;

type Cmd = keyof typeof commands;
const tabs = Object.keys(commands) as Cmd[];

export function Terminal() {
  const [active, setActive] = useState<Cmd>('whoami');

  return (
    <div className='overflow-hidden rounded-xl border border-border bg-surface shadow-2xl shadow-black/40'>
      <div className='flex items-center gap-2 border-b border-border px-4 py-3'>
        <span className='h-3 w-3 rounded-full bg-[#ff5f56]' aria-hidden />
        <span className='h-3 w-3 rounded-full bg-[#ffbd2e]' aria-hidden />
        <span className='h-3 w-3 rounded-full bg-[#27c93f]' aria-hidden />
        <span className='mx-auto font-mono text-xs text-muted'>afzan@security ~ terminal</span>
      </div>
      <div role='tablist' aria-label='Terminal commands' className='flex flex-wrap gap-1 border-b border-border px-4 py-2'>
        {tabs.map((t) => (
          <button
            key={t}
            type='button'
            role='tab'
            id={'tab-' + t}
            aria-selected={active === t}
            aria-controls='term-panel'
            onClick={() => setActive(t)}
            className={
              'rounded-md border px-3 py-1 font-mono text-xs transition-colors ' +
              (active === t
                ? 'border-border bg-surface-2 text-accent'
                : 'border-transparent text-muted hover:text-accent')
            }
          >
            {t}
          </button>
        ))}
      </div>
      <div
        id='term-panel'
        role='tabpanel'
        aria-labelledby={'tab-' + active}
        aria-live='polite'
        className='min-h-56 p-5 font-mono text-sm text-muted'
      >
        <p>
          <span className='text-accent'>$</span> {active}
        </p>
        <div className='mt-2 space-y-1'>
          {commands[active].map((line) => (
            <p key={line} className={line.startsWith('[+]') ? 'text-accent-2' : ''}>
              {line}
            </p>
          ))}
        </div>
      </div>
    </div>
  );
}
