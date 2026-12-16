import { useEffect, useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { LockKeyhole, X } from 'lucide-react';
import { Wordmark } from './Wordmark';

const SERVICE_LINKS = [
  { label: 'Specialist Support Coordination', to: '/services#specialist-support-coordination' },
  { label: 'Support Coordination', to: '/services#support-coordination' },
  { label: 'Psychosocial Recovery Coaching', to: '/services#recovery-coaching' },
  { label: 'Case Management', to: '/services#case-management' },
  { label: 'Behaviour Support', to: '/services#behaviour-support' },
];

const SITE_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Resources', to: '/resources' },
  { label: 'Careers', to: '/careers' },
  { label: 'Contact', to: '/contact' },
];

const ACKNOWLEDGEMENT =
  'BrightWest Case Management acknowledges the Traditional Custodians of Country throughout Australia and their continuing connection to land, sea and community. We pay our respects to Elders past and present.';

export function Footer() {
  const [loginOpen, setLoginOpen] = useState(false);
  const [loginMessage, setLoginMessage] = useState('');

  useEffect(() => {
    if (!loginOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setLoginOpen(false);
    };
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, [loginOpen]);

  const handleLoginSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    event.currentTarget.reset();
    setLoginMessage('Sign-in is not connected yet. Please contact support@brightwestcm.com.au.');
  };

  return (
    <footer className="mt-20 bg-navy-800 text-slate-300">
      <div className="container-page flex justify-end pt-5">
        <button
          type="button"
          onClick={() => {
            setLoginMessage('');
            setLoginOpen(true);
          }}
          aria-label="Open staff login"
          title="Staff login"
          className="inline-flex h-10 w-10 items-center justify-center border border-white/25 text-white transition-colors hover:border-teal-400 hover:text-teal-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-400"
        >
          <LockKeyhole className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>
      <div className="container-page grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="rounded-lg bg-white/95 px-3 py-2.5" style={{ width: 'fit-content' }}>
            <Wordmark className="h-16 w-auto" />
          </div>
          <p className="mt-4 text-sm leading-relaxed">
            Person-centred NDIS case management and support coordination across Western Australia.
          </p>
        </div>

        <nav aria-label="Services">
          <h2 className="text-sm font-bold uppercase tracking-wider text-white">Services</h2>
          <ul className="mt-4 space-y-2 text-sm">
            {SERVICE_LINKS.map((link) => (
              <li key={link.to}>
                <Link to={link.to} className="transition-colors hover:text-white hover:underline underline-offset-4">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Site">
          <h2 className="text-sm font-bold uppercase tracking-wider text-white">Quick links</h2>
          <ul className="mt-4 space-y-2 text-sm">
            {SITE_LINKS.map((link) => (
              <li key={link.to}>
                <Link to={link.to} className="transition-colors hover:text-white hover:underline underline-offset-4">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="text-sm font-bold uppercase tracking-wider text-white">Contact</h2>
          <ul className="mt-4 space-y-2 text-sm">
            <li>27A Bauhinia Road</li>
            <li>Forrestfield WA 6058</li>
            <li>
              <a href="tel:+61420340127" className="transition-colors hover:text-white hover:underline underline-offset-4">
                +61 420 340 127
              </a>
            </li>
            <li>
              <a href="mailto:info@brightwestcm.com.au" className="transition-colors hover:text-white hover:underline underline-offset-4">
                info@brightwestcm.com.au
              </a>
            </li>
            <li>
              <a href="mailto:support@brightwestcm.com.au" className="transition-colors hover:text-white hover:underline underline-offset-4">
                support@brightwestcm.com.au
              </a>
            </li>
            <li className="pt-2 text-xs leading-relaxed text-slate-400">
              Mon–Fri, 8:30am–4:30pm (AWST)
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-page flex flex-col gap-3 py-6 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} BrightWest Case Management Pty Ltd. ABN 56697679440.</p>
          <p className="max-w-xl leading-relaxed">{ACKNOWLEDGEMENT}</p>
        </div>
      </div>
      {loginOpen && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-950/70 p-4"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setLoginOpen(false);
          }}
        >
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="staff-login-title"
            className="w-full max-w-md bg-white p-6 text-slate-800 shadow-2xl sm:p-8"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="eyebrow">BrightWest portal</p>
                <h2 id="staff-login-title" className="mt-1 text-2xl font-bold text-navy-800">Staff login</h2>
              </div>
              <button
                type="button"
                onClick={() => setLoginOpen(false)}
                aria-label="Close staff login"
                className="inline-flex h-9 w-9 items-center justify-center text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-600"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Enter your work account details to access the staff portal.
            </p>
            <form onSubmit={handleLoginSubmit} className="mt-6 space-y-4">
              <div>
                <label htmlFor="staff-login-email" className="form-label">Email</label>
                <input
                  id="staff-login-email"
                  name="email"
                  type="email"
                  autoComplete="username"
                  required
                  className="form-input"
                />
              </div>
              <div>
                <label htmlFor="staff-login-password" className="form-label">Password</label>
                <input
                  id="staff-login-password"
                  name="password"
                  type="password"
                  autoComplete="current-password"
                  required
                  className="form-input"
                />
              </div>
              <button type="submit" className="btn-primary w-full">Sign in</button>
              {loginMessage && <p role="status" className="text-sm text-slate-600">{loginMessage}</p>}
            </form>
          </section>
        </div>
      )}
    </footer>
  );
}
