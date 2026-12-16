import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  Check,
  Download,
  ExternalLink,
  FileText,
  Lightbulb,
  Phone,
  Search,
} from 'lucide-react';
import { PageHeader } from '@/components/PageHeader';
import { Reveal } from '@/components/Reveal';
import { useSeo } from '@/hooks/useSeo';

/* ------------------------------------------------------------------ */
/* Types & data                                                        */
/* ------------------------------------------------------------------ */

type Category = 'all' | 'guides' | 'forms' | 'glossary' | 'links';

interface Resource {
  title: string;
  description: string;
  meta: string;
  /** Path or URL of the real file/page, e.g. '/forms/referral-form.pdf'. Leave out until it exists. */
  href?: string;
}

const CATEGORIES: { id: Category; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'guides', label: 'Guides & tools' },
  { id: 'forms', label: 'Forms' },
  { id: 'glossary', label: 'Glossary' },
  { id: 'links', label: 'Links' },
];

const NDIS_INFO: Resource[] = [
  {
    title: 'Understanding your NDIS plan',
    description: 'What core, capacity building and capital supports cover.',
    meta: 'Guide',
  },
  {
    title: 'How plan reviews work',
    description: 'What to expect, and how to prepare.',
    meta: 'Guide',
  },
];

const FEATURED: Resource = {
  title: 'Starting with the NDIS: first steps',
  description: 'New to the scheme? Start here.',
  meta: 'Guide',
};

const PARTICIPANT_RESOURCES: Resource[] = [
  {
    title: 'Choosing a support provider',
    description: 'Questions to ask before you sign a service agreement.',
    meta: 'Checklist · PDF',
  },
  {
    title: 'Your rights when using a coordinator',
    description: 'What to expect under the NDIS Code of Conduct.',
    meta: 'Fact sheet · PDF',
  },
  {
    title: 'Getting the most from your reviews',
    description: 'Track goals and outcomes between plan reviews.',
    meta: 'Template · DOCX',
  },
];

const FORMS: Resource[] = [
  {
    title: 'Service agreement',
    description: 'Services, fees, cancellation and your rights.',
    meta: 'PDF · 6 pages',
  },
  {
    title: 'Referral form',
    description: 'For anyone referring someone to BrightWest.',
    meta: 'PDF · 2 pages',
  },
  {
    title: 'Consent to exchange information',
    description: 'Lets us share information with providers you choose.',
    meta: 'PDF · 1 page',
  },
  {
    title: 'Feedback and complaints form',
    description: 'Raise a concern. We respond within 5 business days.',
    meta: 'PDF · 2 pages',
  },
  {
    title: 'Change of details form',
    description: 'Update your contact details or preferences.',
    meta: 'PDF · 1 page',
  },
  {
    title: 'Communication preferences',
    description: 'Tell us how you like to be contacted.',
    meta: 'PDF · 1 page',
  },
];

const REVIEW_CHECKLIST = [
  'Your current NDIS plan',
  'Recent therapist and health reports',
  'Goals for your next plan',
  'What is and isn’t working',
  'Quotes for equipment',
  'Service agreements and invoices',
  'Questions for the meeting',
];

const GLOSSARY: { term: string; meaning: string }[] = [
  { term: 'Capacity building', meaning: 'Supports that build skills and independence, such as therapy.' },
  { term: 'Capital supports', meaning: 'Higher-cost items, such as assistive technology.' },
  { term: 'Core supports', meaning: 'Everyday help, including personal care and transport.' },
  { term: 'Plan reassessment', meaning: 'A review to check your plan still fits your goals.' },
  { term: 'Plan management', meaning: 'Who manages your funding: you, a plan manager, or the NDIA.' },
  { term: 'Service agreement', meaning: 'A written agreement with a provider about supports and costs.' },
  { term: 'Support coordinator', meaning: 'Helps you understand your plan and find providers.' },
  { term: 'Specialist coordination', meaning: 'Extra coordination for people with complex needs.' },
];

const EXTERNAL_LINKS: { title: string; description: string; url: string }[] = [
  {
    title: 'National Disability Insurance Agency',
    description: 'Eligibility, pricing and scheme news.',
    url: 'https://www.ndis.gov.au',
  },
  {
    title: 'NDIS Quality and Safeguards Commission',
    description: 'Provider standards and how to complain.',
    url: 'https://www.ndiscommission.gov.au',
  },
  {
    title: 'Disability Advocacy Network Australia',
    description: 'Independent advocacy across WA.',
    url: 'https://www.dana.org.au',
  },
  {
    title: 'Carers WA',
    description: 'Support and respite for carers.',
    url: 'https://www.carerswa.asn.au',
  },
  {
    title: 'People With Disabilities WA',
    description: 'Peer support and advocacy.',
    url: 'https://www.pwdwa.org',
  },
  {
    title: 'HaDSCO',
    description: 'Complaints about WA health and disability services.',
    url: 'https://www.hadsco.wa.gov.au',
  },
];

const HELP_LINES = [
  { name: 'Emergency', detail: 'Police, fire, ambulance', display: '000', tel: '000' },
  { name: 'NDIS contact centre', detail: 'Plan and access questions', display: '1800 800 110', tel: '1800800110' },
  { name: 'Lifeline', detail: '24-hour crisis support', display: '13 11 14', tel: '131114' },
  { name: 'National Relay Service', detail: 'Deaf or hard of hearing', display: '133 677', tel: '133677' },
  { name: 'Interpreter service', detail: 'Phone help in your language', display: '131 450', tel: '131450' },
];

/* ------------------------------------------------------------------ */
/* Helpers & small components                                          */
/* ------------------------------------------------------------------ */

function matches(query: string, ...fields: string[]) {
  const q = query.trim().toLowerCase();
  if (!q) return true;
  return fields.some((field) => field.toLowerCase().includes(q));
}

function hostname(url: string) {
  try {
    return new URL(url).hostname.replace(/^www\./, '');
  } catch {
    return url;
  }
}

const focusRing =
  'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-600';

function SectionTitle({ id, title, intro }: { id: string; title: string; intro?: string }) {
  return (
    <Reveal className="max-w-2xl">
      <h2 id={id} className="text-2xl font-bold tracking-tight text-navy-800 sm:text-3xl">
        {title}
      </h2>
      {intro && <p className="mt-2 text-slate-600">{intro}</p>}
    </Reveal>
  );
}

/** A full-width row: the whole row is the link, with the action on the right. */
function GuideRow({ resource }: { resource: Resource }) {
  const inner = (
    <>
      <div className="min-w-0">
        <h4 className="text-base font-bold text-navy-800 transition-colors duration-200 group-hover:text-teal-700">
          {resource.title}
        </h4>
        <p className="mt-1 text-sm text-slate-600">{resource.description}</p>
      </div>
      <div className="flex shrink-0 items-center gap-3 sm:flex-col sm:items-end sm:gap-2">
        <span className="rounded-full bg-navy-50 px-2.5 py-1 text-xs font-medium text-slate-600">{resource.meta}</span>
        <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy-700">
          {resource.href ? 'Open' : 'Request a copy'}
          <ArrowRight
            className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
            aria-hidden="true"
          />
        </span>
      </div>
    </>
  );
  const rowClass = `group flex flex-col gap-3 border-b border-slate-200 px-3 py-5 transition-colors duration-200 hover:bg-navy-50 sm:flex-row sm:items-center sm:justify-between sm:gap-8 ${focusRing}`;

  return resource.href ? (
    <a href={resource.href} className={rowClass}>
      {inner}
    </a>
  ) : (
    <Link to="/contact" className={rowClass}>
      {inner}
    </Link>
  );
}

function FormRow({ resource }: { resource: Resource }) {
  return (
    <li className="grid items-center gap-3 border-b border-slate-200 px-3 py-4 transition-colors duration-200 last:border-b-0 hover:bg-navy-50 sm:grid-cols-[1fr_auto_auto] sm:gap-6">
      <div className="flex items-start gap-3">
        <FileText className="mt-0.5 h-5 w-5 shrink-0 text-teal-600" aria-hidden="true" />
        <div>
          <p className="font-semibold text-navy-800">{resource.title}</p>
          <p className="mt-0.5 text-sm text-slate-600">{resource.description}</p>
        </div>
      </div>
      <span className="text-sm font-medium text-slate-500 sm:text-right">{resource.meta}</span>
      {resource.href ? (
        <a
          href={resource.href}
          download
          aria-label={`Download: ${resource.title}`}
          className={`inline-flex items-center justify-center gap-1.5 rounded-md bg-navy-800 px-4 py-2 text-sm font-semibold text-white transition-colors duration-200 hover:bg-teal-600 ${focusRing}`}
        >
          <Download className="h-4 w-4" aria-hidden="true" /> Download
        </a>
      ) : (
        <Link
          to="/contact"
          aria-label={`Request a copy: ${resource.title}`}
          className={`inline-flex items-center justify-center gap-1.5 rounded-md border border-navy-800 px-4 py-2 text-sm font-semibold text-navy-800 transition-colors duration-200 hover:bg-navy-800 hover:text-white ${focusRing}`}
        >
          Request a copy
        </Link>
      )}
    </li>
  );
}

function ReviewChecklist() {
  const [done, setDone] = useState<Record<string, boolean>>({});
  const count = REVIEW_CHECKLIST.filter((item) => done[item]).length;
  const percent = Math.round((count / REVIEW_CHECKLIST.length) * 100);

  return (
    <Reveal className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h3 className="text-xl font-bold text-navy-800">Plan review checklist</h3>
          <p className="mt-1 text-sm text-slate-600">Tick items as you gather them. Progress isn’t saved.</p>
        </div>
        <p className="text-sm font-semibold text-navy-700" aria-live="polite">
          {count} of {REVIEW_CHECKLIST.length} ready
        </p>
      </div>

      <div
        role="progressbar"
        aria-label="Plan review preparation"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={percent}
        className="mt-5 h-2 overflow-hidden rounded-full bg-slate-200"
      >
        <div
          className="h-full rounded-full bg-teal-600 transition-all duration-500 ease-out motion-reduce:transition-none"
          style={{ width: `${percent}%` }}
        />
      </div>

      <ul className="mt-6 grid gap-x-8 gap-y-3 md:grid-cols-2">
        {REVIEW_CHECKLIST.map((item) => {
          const checked = !!done[item];
          return (
            <li key={item}>
              <label className="flex cursor-pointer items-start gap-3 text-sm">
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => setDone((prev) => ({ ...prev, [item]: !prev[item] }))}
                  className="peer sr-only"
                />
                <span
                  aria-hidden="true"
                  className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded border-2 transition-colors duration-200 peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-teal-600 ${
                    checked ? 'border-teal-600 bg-teal-600 text-white' : 'border-slate-400 bg-white text-transparent'
                  }`}
                >
                  <Check className="h-3.5 w-3.5" />
                </span>
                <span
                  className={`transition-colors duration-200 ${checked ? 'text-slate-400 line-through' : 'text-slate-700'}`}
                >
                  {item}
                </span>
              </label>
            </li>
          );
        })}
      </ul>
    </Reveal>
  );
}

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

export function ResourcesPage() {
  useSeo({
    title: 'Resources',
    description:
      'NDIS guides, a plan review checklist, forms, a plain-English glossary and trusted links from BrightWest Case Management.',
  });

  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<Category>('all');

  const searching = query.trim().length > 0;
  const show = (c: Category) => category === 'all' || category === c;

  const ndisInfo = useMemo(() => NDIS_INFO.filter((r) => matches(query, r.title, r.description)), [query]);
  const participant = useMemo(
    () => PARTICIPANT_RESOURCES.filter((r) => matches(query, r.title, r.description)),
    [query],
  );
  const forms = useMemo(() => FORMS.filter((r) => matches(query, r.title, r.description)), [query]);
  const glossary = useMemo(() => GLOSSARY.filter((g) => matches(query, g.term, g.meaning)), [query]);
  const external = useMemo(
    () => EXTERNAL_LINKS.filter((l) => matches(query, l.title, l.description, hostname(l.url))),
    [query],
  );

  const guidesCount = ndisInfo.length + participant.length;
  const visibleTotal =
    (show('guides') ? guidesCount : 0) +
    (show('forms') ? forms.length : 0) +
    (show('glossary') ? glossary.length : 0) +
    (show('links') ? external.length : 0);

  const showFeatured = !searching && show('guides');
  const showChecklist = !searching && show('guides');
  const showGuides = show('guides') && (guidesCount > 0 || showFeatured);

  return (
    <>
      <PageHeader
        darkText
        eyebrow="Resources"
        title="Information you can actually use"
        lead="Guides, forms and trusted links for participants, families and carers."
        image="https://images.pexels.com/photos/7551614/pexels-photo-7551614.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
        imageAlt="A person reading through information with a support worker"
      />

      {/* TOOLBAR: search + category filter */}
      <section aria-label="Find a resource" className="border-b border-slate-200 bg-white">
        <div className="container-page py-6">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div role="group" aria-label="Filter by type" className="flex flex-wrap gap-2">
              {CATEGORIES.map((c) => {
                const active = category === c.id;
                return (
                  <button
                    key={c.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setCategory(c.id)}
                    className={`rounded-md px-4 py-2 text-sm font-semibold transition-colors duration-200 ${focusRing} ${
                      active
                        ? 'bg-navy-800 text-white'
                        : 'bg-navy-50 text-navy-700 hover:bg-teal-600 hover:text-white'
                    }`}
                  >
                    {c.label}
                  </button>
                );
              })}
            </div>

            <div className="relative w-full lg:max-w-sm">
              <label htmlFor="resource-search" className="sr-only">
                Search resources
              </label>
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400"
                aria-hidden="true"
              />
              <input
                id="resource-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search resources"
                autoComplete="off"
                className="w-full rounded-md border border-slate-300 bg-white py-2.5 pl-11 pr-4 text-sm text-slate-800 transition-colors duration-200 placeholder:text-slate-400 hover:border-teal-600 focus:border-teal-600 focus:outline focus:outline-2 focus:outline-offset-2 focus:outline-teal-600"
              />
            </div>
          </div>
          <p role="status" aria-live="polite" className="mt-3 min-h-[1.25rem] text-sm text-slate-600">
            {searching ? `${visibleTotal} ${visibleTotal === 1 ? 'result' : 'results'} for “${query.trim()}”` : ''}
          </p>
        </div>
      </section>

      <div className="container-page space-y-16 py-12 sm:py-16">
        {visibleTotal === 0 && !showFeatured && (
          <Reveal className="mx-auto max-w-md rounded-2xl bg-navy-50 p-10 text-center">
            <Search className="mx-auto h-9 w-9 text-teal-600" aria-hidden="true" />
            <h2 className="mt-4 text-xl font-bold text-navy-800">Nothing found</h2>
            <p className="mt-2 text-sm text-slate-600">Try another word, or ask our team.</p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setCategory('all');
                }}
                className="btn-secondary"
              >
                Clear search
              </button>
              <Link to="/contact" className="btn-primary">
                Ask the team
              </Link>
            </div>
          </Reveal>
        )}

        {/* GUIDES & TOOLS */}
        {showGuides && (
          <section aria-labelledby="guides-heading">
            <SectionTitle id="guides-heading" title="Guides & tools" />

            {showFeatured && (
              <Reveal className="mt-8 grid overflow-hidden rounded-2xl bg-navy-800 text-white lg:grid-cols-[1.2fr_1fr]">
                <div className="p-8 sm:p-10">
                  <p className="inline-flex items-center gap-2 text-sm font-semibold text-teal-400">
                    <BookOpen className="h-4 w-4" aria-hidden="true" /> Start here
                  </p>
                  <h3 className="mt-3 text-2xl font-bold sm:text-3xl">{FEATURED.title}</h3>
                  <p className="mt-3 max-w-lg text-slate-200">{FEATURED.description}</p>
                  {FEATURED.href ? (
                    <a
                      href={FEATURED.href}
                      className="btn-primary group mt-6 transition-transform duration-200 hover:-translate-y-0.5"
                    >
                      Read the guide
                      <ArrowRight
                        className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </a>
                  ) : (
                    <Link
                      to="/contact"
                      className="btn-primary group mt-6 transition-transform duration-200 hover:-translate-y-0.5"
                    >
                      Request this guide
                      <ArrowRight
                        className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </Link>
                  )}
                </div>
                <div className="bg-teal-600 p-8 sm:p-10">
                  <p className="font-bold">Covers</p>
                  <ul className="mt-4 space-y-3 text-sm">
                    {['Eligibility', 'How to apply', 'Your first planning meeting'].map((point) => (
                      <li key={point} className="flex items-start gap-2.5">
                        <Check className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            )}

            {ndisInfo.length > 0 && (
              <div className="mt-10">
                <Reveal as="h3" className="text-sm font-bold text-teal-700">
                  Understanding the NDIS
                </Reveal>
                <div className="mt-2 border-t border-slate-200">
                  {ndisInfo.map((resource, i) => (
                    <Reveal key={resource.title} delay={i * 80}>
                      <GuideRow resource={resource} />
                    </Reveal>
                  ))}
                </div>
              </div>
            )}

            {participant.length > 0 && (
              <div className="mt-10">
                <Reveal as="h3" className="text-sm font-bold text-teal-700">
                  For participants
                </Reveal>
                <div className="mt-2 border-t border-slate-200">
                  {participant.map((resource, i) => (
                    <Reveal key={resource.title} delay={i * 80}>
                      <GuideRow resource={resource} />
                    </Reveal>
                  ))}
                </div>
              </div>
            )}

            {showChecklist && (
              <div className="mt-12">
                <ReviewChecklist />
              </div>
            )}
          </section>
        )}

        {/* FORMS */}
        {show('forms') && forms.length > 0 && (
          <section aria-labelledby="forms-heading">
            <SectionTitle id="forms-heading" title="Forms" intro="Need another format? Contact us." />
            <Reveal className="mt-8 overflow-hidden rounded-xl border border-slate-200">
              <ul>
                {forms.map((resource) => (
                  <FormRow key={resource.title} resource={resource} />
                ))}
              </ul>
            </Reveal>
            <Reveal className="mt-5 flex items-start gap-3 text-sm text-slate-600">
              <Lightbulb className="mt-0.5 h-5 w-5 shrink-0 text-teal-600" aria-hidden="true" />
              <p>Keep signed agreements and consent forms together.</p>
            </Reveal>
          </section>
        )}

        {/* GLOSSARY */}
        {show('glossary') && glossary.length > 0 && (
          <section aria-labelledby="glossary-heading">
            <SectionTitle id="glossary-heading" title="Glossary" intro="Planning-meeting words, explained simply." />
            <dl className="mt-8 grid gap-x-12 gap-y-6 md:grid-cols-2">
              {glossary.map((item, i) => (
                <Reveal key={item.term} delay={(i % 2) * 80} className="border-l-4 border-teal-600 pl-5">
                  <dt className="font-bold text-navy-800">{item.term}</dt>
                  <dd className="mt-1 text-sm text-slate-600">{item.meaning}</dd>
                </Reveal>
              ))}
            </dl>
          </section>
        )}

        {/* LINKS */}
        {show('links') && external.length > 0 && (
          <section aria-labelledby="links-heading">
            <SectionTitle id="links-heading" title="Useful links" />
            <ul className="mt-8 grid gap-x-12 md:grid-cols-2">
              {external.map((link, i) => (
                <Reveal as="li" key={link.url} delay={(i % 2) * 80} className="border-b border-slate-200">
                  <a
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`group flex items-start justify-between gap-4 py-5 ${focusRing}`}
                  >
                    <span>
                      <span className="block font-bold text-navy-800 transition-colors duration-200 group-hover:text-teal-700">
                        {link.title}
                      </span>
                      <span className="mt-1 block text-sm text-slate-600">{link.description}</span>
                      <span className="mt-1 block text-xs font-medium text-slate-500">{hostname(link.url)}</span>
                    </span>
                    <ExternalLink
                      className="mt-1 h-5 w-5 shrink-0 text-teal-600 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                </Reveal>
              ))}
            </ul>
          </section>
        )}
      </div>

      {/* HELP LINES */}
      <section aria-labelledby="help-heading" className="bg-navy-50 py-14 sm:py-20">
        <div className="container-page">
          <SectionTitle id="help-heading" title="Help when you need it" intro="Free to call from anywhere in Australia." />
          <ul className="mt-8 grid gap-x-12 gap-y-2 md:grid-cols-2">
            {HELP_LINES.map((line, i) => (
              <Reveal as="li" key={line.name} delay={(i % 2) * 80} className="border-b border-slate-300">
                <a
                  href={`tel:${line.tel}`}
                  className={`group flex items-center justify-between gap-4 py-4 ${focusRing}`}
                >
                  <span>
                    <span className="block font-semibold text-navy-800">{line.name}</span>
                    <span className="block text-sm text-slate-600">{line.detail}</span>
                  </span>
                  <span className="inline-flex shrink-0 items-center gap-2 text-lg font-bold text-navy-800 transition-colors duration-200 group-hover:text-teal-700">
                    <Phone className="h-4 w-4" aria-hidden="true" />
                    {line.display}
                  </span>
                </a>
              </Reveal>
            ))}
          </ul>
          <Reveal className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-xl bg-white p-6">
            <p className="font-semibold text-navy-800">Can’t find what you need?</p>
            <Link to="/contact" className="btn-primary transition-transform duration-200 hover:-translate-y-0.5">
              Ask the team
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}