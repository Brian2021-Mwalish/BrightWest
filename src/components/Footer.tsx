import { Link } from 'react-router-dom';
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
  return (
    <footer className="mt-20 bg-navy-800 text-slate-300">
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
            <li>Level 2, 229 Commonwealth Avenue</li>
            <li>West Leederville WA 6007</li>
            <li>
              <a href="tel:+61862443900" className="transition-colors hover:text-white hover:underline underline-offset-4">
                (08) 6244 3900
              </a>
            </li>
            <li>
              <a href="mailto:admin@brightwest.com.au" className="transition-colors hover:text-white hover:underline underline-offset-4">
                admin@brightwest.com.au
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
          <p>© {new Date().getFullYear()} BrightWest Case Management Pty Ltd. ABN 42 118 549 962.</p>
          <p className="max-w-xl leading-relaxed">{ACKNOWLEDGEMENT}</p>
        </div>
      </div>
    </footer>
  );
}
