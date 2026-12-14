'use client';

import { useState } from 'react';
import type { FormEvent } from 'react';
import { Send } from 'lucide-react';

type Status = { kind: 'idle' | 'sending' | 'ok' | 'error'; text: string };

const field =
  'w-full rounded-lg border border-border bg-surface-2 px-3.5 py-3 text-sm text-text placeholder:text-muted/70';

export function ContactForm() {
  const [status, setStatus] = useState<Status>({ kind: 'idle', text: '' });

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    setStatus({ kind: 'sending', text: 'Sending...' });
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      const body = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) {
        setStatus({ kind: 'error', text: body.error ?? 'Something went wrong. Please try again.' });
        return;
      }
      form.reset();
      setStatus({ kind: 'ok', text: 'Thanks! Your message has been sent.' });
    } catch {
      setStatus({ kind: 'error', text: 'Network error. Please try again.' });
    }
  }

  return (
    <form onSubmit={onSubmit} className='flex flex-col gap-5 rounded-xl border border-border bg-surface p-6'>
      <div>
        <label htmlFor='name' className='mb-1.5 block text-sm text-muted'>Your name or organization</label>
        <input id='name' name='name' type='text' required maxLength={100} autoComplete='name' className={field} />
      </div>
      <div>
        <label htmlFor='email' className='mb-1.5 block text-sm text-muted'>Email address</label>
        <input id='email' name='email' type='email' required maxLength={200} autoComplete='email' placeholder='you@company.com' className={field} />
      </div>
      <div>
        <label htmlFor='message' className='mb-1.5 block text-sm text-muted'>Message</label>
        <textarea id='message' name='message' required minLength={10} maxLength={3000} rows={5} className={field + ' resize-y'} />
      </div>
      <div aria-hidden className='absolute -left-[9999px] h-0 w-0 overflow-hidden'>
        <label htmlFor='website'>Leave this field empty</label>
        <input id='website' name='website' type='text' tabIndex={-1} autoComplete='off' />
      </div>
      <button
        type='submit'
        disabled={status.kind === 'sending'}
        className='inline-flex w-fit items-center gap-2 rounded-lg border border-accent bg-accent px-5 py-3 text-sm font-semibold text-bg transition hover:-translate-y-0.5 disabled:cursor-wait disabled:opacity-60'
      >
        <Send size={16} aria-hidden /> Send Message
      </button>
      <p role='status' className={'min-h-5 text-sm ' + (status.kind === 'error' ? 'text-[#ff7b72]' : 'text-accent')}>
        {status.text}
      </p>
    </form>
  );
}
