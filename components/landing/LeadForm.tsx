'use client';

import { useEffect, useRef, useState, type FormEvent } from 'react';
import { ArrowRight, Check, ChevronDown, Mail } from 'lucide-react';
import { cn } from '@/lib/utils';
import { CONTACT_DETAILS, FORM_COPY, type FormField } from './content';

// This site has no server of its own: the host hands this address on to our platform, which
// checks the form and mails it to the team (next.config.js on AWS; public/_redirects on Netlify).
const SUBMIT_PATH = '/api/contact';

const CONTROL =
  'w-full rounded-[14px] border border-ink/20 bg-white/70 px-4 font-montserrat text-[15px] text-ink transition-colors focus:border-brand-green focus:outline-none focus:ring-2 focus:ring-brand-green/25';

type Status = 'idle' | 'sending' | 'sent' | 'failed';

interface LeadFormProps {
  name: string;
  fields: FormField[];
  submit: string;
  className?: string;
}

/** Sends to our mail route; if that fails, offers the same details as a pre-filled email so nothing is lost. */
export default function LeadForm({ name, fields, submit, className }: LeadFormProps) {
  const formRef = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<Status>('idle');
  const [mailto, setMailto] = useState('');

  // Links such as /contact?about=industry pre-select the matching dropdown option.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    fields.forEach((field) => {
      const value = params.get(field.name);
      const control = formRef.current?.elements.namedItem(field.name);
      if (value && field.options?.some((option) => option.value === value) && control instanceof HTMLSelectElement) {
        control.value = value;
      }
    });
  }, [fields]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    setStatus('sending');
    try {
      const response = await fetch(SUBMIT_PATH, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(Object.fromEntries(data)),
      });
      if (!response.ok) throw new Error(`Form post failed: ${response.status}`);
      setStatus('sent');
    } catch {
      const body = fields.map((field) => `${field.label}: ${data.get(field.name) ?? ''}`).join('\n');
      setMailto(`mailto:${CONTACT_DETAILS.email}?subject=${encodeURIComponent(`Website: ${name}`)}&body=${encodeURIComponent(body)}`);
      setStatus('failed');
    }
  }

  if (status === 'sent') {
    return (
      <p role="status" className={cn('flex items-center gap-3 rounded-[14px] border border-brand-green/40 bg-white/70 p-6 font-montserrat text-[16px] font-medium text-ink', className)}>
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-green text-white">
          <Check aria-hidden="true" size={18} />
        </span>
        {FORM_COPY.sent}
      </p>
    );
  }

  return (
    <form ref={formRef} name={name} onSubmit={handleSubmit} className={cn('grid gap-5 sm:grid-cols-2', className)}>
      <input type="hidden" name="form-name" value={name} />
      {/* Honeypot: hidden from people, filled in by bots, the mail route discards those submissions */}
      <input type="text" name="bot-field" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />

      {fields.map((field) => (
        <Field key={field.name} formName={name} field={field} />
      ))}

      <div className="sm:col-span-2">
        <button
          type="submit"
          disabled={status === 'sending'}
          className="group inline-flex h-12 items-center gap-2.5 rounded-full bg-brand-green px-7 font-montserrat text-[15px] font-semibold text-white shadow-[0_10px_30px_-12px_rgba(70,153,39,0.8)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-green-hover disabled:translate-y-0 disabled:opacity-70"
        >
          {status === 'sending' ? FORM_COPY.sending : submit}
          <ArrowRight aria-hidden="true" size={18} className="transition-transform duration-300 group-hover:translate-x-1" />
        </button>

        {status === 'failed' && (
          <div role="alert" className="mt-5 rounded-[14px] border border-ink/15 bg-white/70 p-5">
            <p className="font-montserrat text-[14px] leading-relaxed text-ink/80">{FORM_COPY.failed}</p>
            <a href={mailto} className="mt-3 inline-flex items-center gap-2 font-montserrat text-[14px] font-semibold text-brand-green-hover underline underline-offset-4">
              <Mail aria-hidden="true" size={16} />
              {FORM_COPY.emailFallback}
            </a>
          </div>
        )}
      </div>
    </form>
  );
}

function Field({ formName, field }: { formName: string; field: FormField }) {
  const id = `${formName}-${field.name}`;
  const shared = { id, name: field.name, required: field.required, autoComplete: field.autoComplete };

  return (
    <div className={cn(field.wide && 'sm:col-span-2')}>
      <label htmlFor={id} className="mb-2 block font-montserrat text-[13px] font-semibold text-ink/80">
        {field.label}
      </label>
      {field.type === 'textarea' ? (
        <textarea {...shared} rows={5} data-lenis-prevent className={cn(CONTROL, 'resize-y py-3 leading-relaxed')} />
      ) : field.type === 'select' ? (
        <div className="relative">
          <select {...shared} defaultValue="" className={cn(CONTROL, 'h-12 appearance-none pr-10')}>
            <option value="" disabled>
              {FORM_COPY.selectPrompt}
            </option>
            {field.options?.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
          <ChevronDown aria-hidden="true" size={18} className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-ink/50" />
        </div>
      ) : (
        <input {...shared} type={field.type ?? 'text'} className={cn(CONTROL, 'h-12')} />
      )}
    </div>
  );
}
