import { useState } from 'react';
import type { FormEvent, ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone } from 'lucide-react';

type SubmitState = 'idle' | 'sending' | 'sent' | 'error';

interface EnquiryFormProps {
  intro?: ReactNode;
  subjectOptions: string[];
  submitLabel?: string;
  sentMessage: string;
  namePhoneFields?: boolean;
  attachFile?: boolean;
  fileLabel?: string;
  compact?: boolean;
}

export function EnquiryForm({
  intro,
  subjectOptions,
  submitLabel = 'Send enquiry',
  sentMessage,
  namePhoneFields = true,
  attachFile = false,
  fileLabel,
  compact = false,
}: EnquiryFormProps) {
  const [state, setState] = useState<SubmitState>('idle');
  const [fileName, setFileName] = useState('');

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (state === 'sending') return;
    setState('sending');
    window.setTimeout(() => setState('sent'), 900);
  };

  if (state === 'sent') {
    return (
      <div
        role="status"
        className="rounded-xl border border-teal-100 bg-teal-50 px-6 py-10 text-center"
      >
        <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-teal-600 text-xl font-bold text-white">
          ✓
        </span>
        <h3 className="mt-4 text-lg font-bold text-navy-800">Thank you</h3>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">{sentMessage}</p>
        <button
          type="button"
          onClick={() => {
            setState('idle');
            setFileName('');
          }}
          className="mt-6 text-sm font-semibold text-teal-700 underline underline-offset-4 hover:text-teal-600"
        >
          Submit another enquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {intro}
      <div className={compact ? 'space-y-4' : 'grid gap-4 sm:grid-cols-2'}>
        {namePhoneFields && (
          <>
            <div>
              <label htmlFor="ef-name" className="form-label">
                Full name <span className="text-teal-600">*</span>
              </label>
              <input id="ef-name" name="name" type="text" required autoComplete="name" className="form-input" placeholder="Jane Citizen" />
            </div>
            <div>
              <label htmlFor="ef-phone" className="form-label">
                Phone
              </label>
              <input id="ef-phone" name="phone" type="tel" autoComplete="tel" className="form-input" placeholder="0400 000 000" />
            </div>
          </>
        )}
      </div>
      <div>
        <label htmlFor="ef-email" className="form-label">
          Email <span className="text-teal-600">*</span>
        </label>
        <input id="ef-email" name="email" type="email" required autoComplete="email" className="form-input" placeholder="you@example.com" />
      </div>
      <div>
        <label htmlFor="ef-subject" className="form-label">
          Enquiry type <span className="text-teal-600">*</span>
        </label>
        <select id="ef-subject" name="subject" required defaultValue="" className="form-input">
          <option value="" disabled>
            Please select…
          </option>
          {subjectOptions.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </div>
      <div>
        <label htmlFor="ef-message" className="form-label">
          Message <span className="text-teal-600">*</span>
        </label>
        <textarea id="ef-message" name="message" required rows={compact ? 4 : 5} className="form-input" placeholder="How can we help?" />
      </div>
      {attachFile && (
        <div>
          <label htmlFor="ef-file" className="form-label">
            {fileLabel ?? 'Attach a document'}
          </label>
          <input
            id="ef-file"
            name="attachment"
            type="file"
            onChange={(event) => setFileName(event.target.files?.[0]?.name ?? '')}
            className="mt-1 block w-full cursor-pointer rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-600 file:mr-3 file:rounded-md file:border-0 file:bg-navy-50 file:px-3 file:py-1.5 file:text-xs file:font-semibold file:text-navy-700 hover:file:bg-navy-100"
          />
          {fileName && <p className="mt-1 text-xs text-slate-500">Attached: {fileName}</p>}
        </div>
      )}
      <p className="text-xs leading-relaxed text-slate-500">
        We collect your details only to respond to your enquiry. See our privacy statement in the Resources section.
      </p>
      <button type="submit" disabled={state === 'sending'} className="btn-primary w-full sm:w-auto disabled:cursor-not-allowed disabled:opacity-70">
        {state === 'sending' ? 'Sending…' : submitLabel}
      </button>
      <p className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-500">
        <span className="inline-flex items-center gap-1">
          <Phone className="h-3.5 w-3.5 text-teal-600" /> +61 420 340 127
        </span>
        <span className="inline-flex items-center gap-1">
          <Mail className="h-3.5 w-3.5 text-teal-600" /> info@brightwestcm.com.au
        </span>
      </p>
      <p className="text-xs text-slate-400">
        Prefer to browse? <Link to="/services" className="font-semibold text-navy-700 underline underline-offset-2">View our services</Link> ·{' '}
        <Link to="/contact" className="font-semibold text-navy-700 underline underline-offset-2">Find our office</Link> ·{' '}
        <MapPin className="mb-0.5 inline h-3.5 w-3.5" /> Forrestfield WA 6058
      </p>
    </form>
  );
}
