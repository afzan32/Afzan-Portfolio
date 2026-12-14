'use client';

import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { navItems, profile } from '../data/profile';

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className='sticky top-0 z-50 border-b border-border bg-bg/80 backdrop-blur'>
      <div className='mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-5 sm:px-10'>
        <a href='#top' className='font-mono font-bold text-accent'>
          {profile.brand}
        </a>
        <nav
          aria-label='Primary'
          className='hidden items-center gap-6 text-sm text-muted lg:flex'
        >
          {navItems.map((n) => (
            <a key={n.href} href={n.href} className='transition-colors hover:text-text'>
              {n.label}
            </a>
          ))}
        </nav>
        <button
          type='button'
          className='rounded-lg border border-border p-2 lg:hidden'
          aria-expanded={open}
          aria-controls='mobile-nav'
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={20} aria-hidden /> : <Menu size={20} aria-hidden />}
        </button>
      </div>
      {open && (
        <nav id='mobile-nav' aria-label='Mobile' className='border-t border-border bg-bg lg:hidden'>
          <ul className='mx-auto flex max-w-6xl flex-col px-5 py-2 sm:px-10'>
            {navItems.map((n) => (
              <li key={n.href}>
                <a
                  href={n.href}
                  onClick={() => setOpen(false)}
                  className='block py-3 text-sm text-muted hover:text-text'
                >
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
