import { useState } from 'react';
import { cn } from '../lib/cn';
import Icon from './ui/Icon';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function Waitlist({ onDark = false }) {
  const [email, setEmail]   = useState('');
  const [status, setStatus] = useState('idle'); // idle | submitting | success | error
  const [error, setError]   = useState('');

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    const value = email.trim();
    if (!EMAIL_RE.test(value)) {
      setError('Please enter a valid email address.');
      return;
    }
    setStatus('submitting');
    try {
      // Formspree: free hosted form endpoint that works on any static host (Vercel, GitHub Pages, S3).
      // Sign up at https://formspree.io, create a form, paste its ID into VITE_FORMSPREE_ID
      // (set it in Vercel → Project → Settings → Environment Variables, or in a local .env file).
      const formId = import.meta.env.VITE_FORMSPREE_ID;
      if (!formId) {
        throw new Error('Form endpoint not configured');
      }
      const res = await fetch(`https://formspree.io/f/${formId}`, {
        method:  'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body:    JSON.stringify({ email: value }),
      });
      if (!res.ok) throw new Error('Network error');
      setStatus('success');
      setEmail('');
    } catch {
      setStatus('error');
      setError("Couldn't submit. Email us at hello@visioride.com instead.");
    }
  }

  if (status === 'success') {
    return (
      <div
        role="status"
        className={cn(
          'inline-flex items-center gap-3 px-5 py-4 rounded-2xl border-2 font-semibold',
          onDark
            ? 'bg-white/10 border-white/30 text-white'
            : 'bg-vr-green-050 border-vr-green-500 text-vr-green-700',
        )}
      >
        <Icon name="check" size={20} color={onDark ? '#fff' : '#2E8B5C'} />
        <span>You&rsquo;re on the list. We&rsquo;ll be in touch.</span>
      </div>
    );
  }

  return (
    <form
      name="waitlist"
      method="POST"
      onSubmit={handleSubmit}
      className="w-full max-w-[480px] mx-auto"
      noValidate
    >
      <label htmlFor="waitlist-email" className="sr-only">Email address</label>

      <div className={cn(
        'flex gap-2 max-sm:flex-col p-2 rounded-2xl border-2',
        onDark ? 'bg-white/10 border-white/25' : 'bg-vr-paper border-vr-border-strong',
      )}>
        <input
          id="waitlist-email"
          type="email"
          name="email"
          required
          autoComplete="email"
          inputMode="email"
          placeholder="you@example.com"
          value={email}
          onChange={(e) => { setEmail(e.target.value); if (error) setError(''); }}
          aria-invalid={!!error}
          aria-describedby={error ? 'waitlist-error' : undefined}
          className={cn(
            'flex-1 min-w-0 h-12 px-4 bg-transparent text-[16px] font-medium outline-none placeholder:font-normal',
            onDark
              ? 'text-white placeholder:text-white/55'
              : 'text-vr-navy placeholder:text-subtle',
          )}
        />
        <button
          type="submit"
          disabled={status === 'submitting'}
          className={cn(
            'inline-flex items-center justify-center gap-2 h-12 px-5 rounded-xl font-semibold text-[15px] whitespace-nowrap transition-transform duration-150 active:scale-[0.97]',
            'bg-vr-green-500 text-white shadow-btn-green',
            status === 'submitting' && 'opacity-60 cursor-not-allowed',
          )}
        >
          {status === 'submitting' ? 'Joining…' : 'Join the waitlist'}
        </button>
      </div>

      {error && (
        <p id="waitlist-error" role="alert" className={cn(
          'mt-3 text-[14px] font-medium',
          onDark ? 'text-vr-amber-500' : 'text-vr-red-500',
        )}>
          {error}
        </p>
      )}
      <p className={cn(
        'mt-3 text-[13px]',
        onDark ? 'text-white/60' : 'text-muted',
      )}>
        We&rsquo;ll only email about launch news. No spam, no sharing.
      </p>
    </form>
  );
}
