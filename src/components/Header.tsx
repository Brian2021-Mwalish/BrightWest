import { useEffect, useState } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone, Mail, ArrowUpRight, Clock } from 'lucide-react';
import { Wordmark, NdisBadge } from './Wordmark';

const NAV_ITEMS = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Resources', to: '/resources' },
  { label: 'Careers', to: '/careers' },
  { label: 'Contact', to: '/contact' },
];

const PHONE_DISPLAY = '(08) 6244 3900';
const PHONE_HREF = 'tel:+61862443900';

function isActivePath(pathname: string, to: string) {
  return to === '/' ? pathname === '/' : pathname.startsWith(to);
}

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();

  // Close the menu on route change
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // Track scroll to collapse the utility strip
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Lock body scroll + close on Escape while the mobile menu is open
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-40 bg-white">
      {/* ───────── Utility strip (solid navy) ───────── */}
      <div
        className={`hidden overflow-hidden bg-navy-700 text-white transition-all duration-300 md:block ${
          scrolled ? 'max-h-0' : 'max-h-12'
        }`}
      >
        <div className="container-page flex items-center justify-between gap-6 py-2 text-xs font-medium">
          <div className="flex items-center gap-5">
            <NdisBadge />
            <span className="hidden items-center gap-1.5 text-slate-200 lg:inline-flex">
              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
              Mon – Fri, 8:30am – 5:00pm AWST
            </span>
          </div>
          <div className="flex items-center gap-6">
            <a
              href="mailto:info@brightwest.com.au"
              className="inline-flex items-center gap-1.5 text-slate-200 transition-colors hover:text-white"
            >
              <Mail className="h-3.5 w-3.5" aria-hidden="true" />
              info@brightwest.com.au
            </a>
            <a
              href={PHONE_HREF}
              className="inline-flex items-center gap-1.5 font-semibold text-white"
            >
              <Phone className="h-3.5 w-3.5" aria-hidden="true" />
              {PHONE_DISPLAY}
            </a>
          </div>
        </div>
      </div>

      {/* ───────── Main bar (solid white, thick teal base line) ───────── */}
      <div className="border-b-4 border-teal-600 bg-white">
        <div className="container-page flex items-stretch justify-between gap-6">
          <Link
            to="/"
            aria-label="BrightWest Case Management home"
            className="flex shrink-0 items-center py-4"
          >
            <Wordmark />
          </Link>

          {/* Desktop nav */}
          <nav aria-label="Primary" className="hidden md:flex">
            <ul className="flex items-stretch">
              {NAV_ITEMS.map((item) => {
                const active = isActivePath(pathname, item.to);
                return (
                  <li key={item.to} className="flex">
                    <NavLink
                      to={item.to}
                      end={item.to === '/'}
                      aria-current={active ? 'page' : undefined}
                      className={[
                        'group relative flex items-center px-5 text-sm font-semibold transition-colors duration-200',
                        active
                          ? 'bg-navy-700 text-white'
                          : 'text-slate-700 hover:bg-sky-50 hover:text-navy-700',
                      ].join(' ')}
                    >
                      {/* Teal marker bar on top of each tab */}
                      <span
                        aria-hidden="true"
                        className={`absolute inset-x-0 top-0 h-1 transition-colors duration-200 ${
                          active ? 'bg-teal-600' : 'bg-transparent group-hover:bg-teal-600'
                        }`}
                      />
                      {item.label}
                    </NavLink>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Desktop CTA */}
          <div className="hidden items-center md:flex">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-none bg-teal-600 px-5 py-3 text-sm font-bold text-white transition-colors duration-200 hover:bg-navy-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-navy-700 focus-visible:ring-offset-2"
            >
              Make a Referral
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          {/* Mobile toggle */}
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            className="my-3 ml-auto inline-flex h-11 w-11 items-center justify-center bg-navy-700 text-white transition-colors hover:bg-teal-600 md:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* ───────── Mobile menu (solid navy, full height) ───────── */}
      {open && (
        <div
          id="mobile-menu"
          className="fixed inset-x-0 bottom-0 top-[var(--header-h,76px)] z-30 overflow-y-auto bg-navy-700 md:hidden"
        >
          <nav aria-label="Mobile" className="container-page py-6">
            <ul className="flex flex-col">
              {NAV_ITEMS.map((item) => {
                const active = isActivePath(pathname, item.to);
                return (
                  <li key={item.to} className="border-b border-white/20">
                    <NavLink
                      to={item.to}
                      end={item.to === '/'}
                      aria-current={active ? 'page' : undefined}
                      className={[
                        'block py-4 text-2xl font-bold transition-colors',
                        active ? 'text-teal-600' : 'text-white hover:text-teal-600',
                      ].join(' ')}
                    >
                      {item.label}
                    </NavLink>
                  </li>
                );
              })}
            </ul>

            <div className="mt-8 flex flex-col gap-3">
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 bg-teal-600 px-5 py-4 text-base font-bold text-white transition-colors hover:bg-white hover:text-navy-700"
              >
                Make a Referral
                <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
              </Link>
              <a
                href={PHONE_HREF}
                className="inline-flex items-center justify-center gap-2 bg-white px-5 py-4 text-base font-bold text-navy-700"
              >
                <Phone className="h-5 w-5" aria-hidden="true" /> {PHONE_DISPLAY}
              </a>
            </div>

            <div className="mt-8">
              <NdisBadge />
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}