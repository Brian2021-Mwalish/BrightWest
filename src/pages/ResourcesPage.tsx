import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  FileText,
  Download,
  ExternalLink,
  Info,
  UserCheck,
  FolderOpen,
  Globe,
  Lightbulb,
  Search,
  ArrowRight,
} from 'lucide-react';
import { PageHeader } from '@/components/PageHeader';
import { Reveal } from '@/components/Reveal';
import { useSeo } from '@/hooks/useSeo';

interface Resource {
  title: string;
  description: string;
  meta: string;
  /** Path or URL of the real file/page, e.g. '/forms/referral-form.pdf'. Leave out until it exists. */
  href?: string;
}

const NDIS_INFO: Resource[] = [
  {
    title: 'Understanding your NDIS plan',
    description:
      'A plain-English walkthrough of the parts of an NDIS plan — core supports, capacity building and capital — and what each category can be used for.',
    meta: 'Guide',
  },
  {
    title: 'How plan reviews work',
    description:
      'What to expect before, during and after a plan reassessment, and how to prepare evidence about what is and is not working.',
    meta: 'Guide',
  },
  {
    title: 'Starting with the NDIS: first steps',
    description:
      'For people new to the scheme — eligibility, how to apply, and what happens in your first planning conversation.',
    meta: 'Guide',
  },
];

const PARTICIPANT_RESOURCES: Resource[] = [
  {
    title: 'Choosing a support provider checklist',
    description:
      'The questions worth asking any provider before you sign a service agreement — including fees, communication and complaints processes.',
    meta: 'Checklist · PDF',
  },
  {
    title: 'Your rights when using a coordinator',
    description:
      'What you can expect from a support coordinator under the NDIS Code of Conduct, and how to raise concerns if standards slip.',
    meta: 'Fact sheet · PDF',
  },
  {
    title: 'Getting the most from your reviews',
    description:
      'A simple template for tracking goals, supports and outcomes between plan reviews, so nothing is forgotten.',
    meta: 'Template · DOCX',
  },
];

const FORMS: Resource[] = [
  {
    title: 'Service agreement (participant copy)',
    description: 'Our standard service agreement explaining services, fees, cancellation and your rights.',
    meta: 'PDF · 6 pages',
  },
  {
    title: 'Referral form',
    description: 'For participants, families, support coordinators and health professionals referring to BrightWest.',
    meta: 'PDF · 2 pages',
  },
  {
    title: 'Consent to exchange information',
    description: 'Authorises us to share information with the providers and services you nominate.',
    meta: 'PDF · 1 page',
  },
  {
    title: 'Feedback and complaints form',
    description:
      'Raise a concern or suggestion. Complaints can also be made by phone and are handled within 5 business days.',
    meta: 'PDF · 2 pages',
  },
  {
    title: 'Change of details form',
    description: 'Update your contact information, nominated person or communication preferences.',
    meta: 'PDF · 1 page',
  },
  {
    title: 'Accessibility and communication preferences',
    description: 'Tell us how you prefer to be contacted and what communication supports you need.',
    meta: 'PDF · 1 page',
  },
];

const EXTERNAL_LINKS: { title: string; description: string; url: string }[] = [
  {
    title: 'National Disability Insurance Agency (NDIA)',
    description: 'The official NDIS site: eligibility, pricing arrangements, provider lists and scheme news.',
    url: 'https://www.ndis.gov.au',
  },
  {
    title: 'NDIS Quality and Safeguards Commission',
    description: 'Rules and standards for providers, plus how to make a complaint about an NDIS service.',
    url: 'https://www.ndiscommission.gov.au',
  },
  {
    title: 'Disability Advocacy Network Australia',
    description: 'Independent advocacy services across WA for people with disability and their families.',
    url: 'https://www.dana.org.au',
  },
  {
    title: 'Carers WA',
    description: 'Support, counselling and respite information for family members and friends in caring roles.',
    url: 'https://www.carerswa.asn.au',
  },
  {
    title: 'People With Disabilities WA',
    description: 'Peer support, systemic advocacy and information by and for people with disability.',
    url: 'https://www.pwdwa.org',
  },
  {
    title: 'Health and Disability Services Complaints Office WA (HaDSCO)',
    description: 'The independent WA body for complaints about health and disability services.',
    url: 'https://www.hadsco.wa.gov.au',
  },
];

const JUMP_LINKS = [
  { href: '#ndis-info-heading', label: 'NDIS information' },
  { href: '#participant-heading', label: 'Participant resources' },
  { href: '#forms-heading', label: 'Forms & documents' },
  { href: '#external-heading', label: 'External resources' },
];

function matches(query: string, ...fields: string[]) {
  if (!query) return true;
  const q = query.trim().toLowerCase();
  return fields.some((field) => field.toLowerCase().includes(q));
}

function ResourceCard({ resource, downloadable }: { resource: Resource; downloadable?: boolean }) {
  const actionClass =
    'group/link mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-navy-700 underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-600';

  return (
    <div className="card group flex h-full flex-col p-6 transition-all duration-300 ease-out hover:-translate-y-1.5 hover:shadow-lg motion-reduce:transform-none">
      <div className="flex items-start justify-between gap-3">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-teal-50 text-teal-600 transition-colors duration-300 group-hover:bg-teal-600 group-hover:text-white">
          {downloadable ? (
            <Download className="h-5 w-5" aria-hidden="true" />
          ) : (
            <FileText className="h-5 w-5" aria-hidden="true" />
          )}
        </span>
        <span className="rounded-full bg-navy-50 px-2.5 py-1 text-xs font-medium text-slate-600">{resource.meta}</span>
      </div>
      <h3 className="mt-4 text-base font-bold text-navy-800">{resource.title}</h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">{resource.description}</p>

      {resource.href ? (
        <a
          href={resource.href}
          {...(downloadable ? { download: true } : {})}
          className={actionClass}
          aria-label={`${downloadable ? 'Download' : 'Read'}: ${resource.title}`}
        >
          {downloadable ? 'Download' : 'Read more'}
          <ArrowRight
            className="h-4 w-4 transition-transform duration-200 group-hover/link:translate-x-1"
            aria-hidden="true"
          />
        </a>
      ) : (
        <Link to="/contact" className={actionClass} aria-label={`Request a copy: ${resource.title}`}>
          Request a copy
          <ArrowRight
            className="h-4 w-4 transition-transform duration-200 group-hover/link:translate-x-1"
            aria-hidden="true"
          />
        </Link>
      )}
    </div>
  );
}

function SectionHeading({
  id,
  icon: Icon,
  title,
  children,
}: {
  id: string;
  icon: typeof Info;
  title: string;
  children?: React.ReactNode;
}) {
  return (
    <Reveal className="flex items-center gap-3">
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-navy-800 text-white">
        <Icon className="h-5 w-5" aria-hidden="true" />
      </span>
      <div>
        <h2 id={id} className="scroll-mt-24 text-2xl font-bold text-navy-800">
          {title}
        </h2>
        {children}
      </div>
    </Reveal>
  );
}

export function ResourcesPage() {
  useSeo({
    title: 'Resources',
    description:
      'NDIS information, participant resources, downloadable forms and trusted external links from BrightWest Case Management.',
  });

  const [query, setQuery] = useState('');

  const ndisInfo = useMemo(() => NDIS_INFO.filter((r) => matches(query, r.title, r.description)), [query]);
  const participant = useMemo(
    () => PARTICIPANT_RESOURCES.filter((r) => matches(query, r.title, r.description)),
    [query],
  );
  const forms = useMemo(() => FORMS.filter((r) => matches(query, r.title, r.description)), [query]);
  const external = useMemo(
    () => EXTERNAL_LINKS.filter((l) => matches(query, l.title, l.description)),
    [query],
  );

  const total = ndisInfo.length + participant.length + forms.length + external.length;

  return (
    <>
      <PageHeader
        eyebrow="Resources"
        title="Information you can actually use"
        lead="Plain-language guides, participant resources, our forms, and trusted links beyond BrightWest — for participants, families, carers and professionals."
        image="https://images.pexels.com/photos/7551614/pexels-photo-7551614.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
        imageAlt="A person reading through information with a support worker"
      />

      {/* SEARCH BAR + JUMP LINKS */}
      <section aria-label="Find a resource" className="border-b border-slate-200 bg-navy-50">
        <div className="container-page py-8">
          <Reveal direction="none" className="mx-auto max-w-2xl">
            <label htmlFor="resource-search" className="sr-only">
              Search resources
            </label>
            <div className="relative">
              <Search
                className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400"
                aria-hidden="true"
              />
              <input
                id="resource-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search guides, forms and links"
                autoComplete="off"
                className="w-full rounded-full border border-slate-300 bg-white py-3 pl-12 pr-4 text-sm text-slate-800 transition-colors duration-200 placeholder:text-slate-400 hover:border-teal-600 focus:border-teal-600 focus:outline focus:outline-2 focus:outline-offset-2 focus:outline-teal-600"
              />
            </div>
            <p role="status" aria-live="polite" className="mt-3 text-center text-sm text-slate-600">
              {query ? `${total} ${total === 1 ? 'result' : 'results'} for “${query.trim()}”` : 'Browse by topic or search above.'}
            </p>
            {!query && (
              <nav aria-label="Jump to a section" className="mt-4 flex flex-wrap justify-center gap-2">
                {JUMP_LINKS.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    className="rounded-full border border-slate-300 bg-white px-4 py-1.5 text-sm font-medium text-navy-700 transition-colors duration-200 hover:border-teal-600 hover:bg-teal-600 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-600"
                  >
                    {link.label}
                  </a>
                ))}
              </nav>
            )}
          </Reveal>
        </div>
      </section>

      <div id="resources-body" className="container-page py-14 sm:py-20">
        {total === 0 && (
          <Reveal className="mx-auto max-w-lg rounded-2xl bg-navy-50 p-10 text-center">
            <Search className="mx-auto h-9 w-9 text-teal-600" aria-hidden="true" />
            <h2 className="mt-4 text-xl font-bold text-navy-800">No resources match “{query.trim()}”</h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Try a shorter or different word, or clear the search to see everything.
            </p>
            <button type="button" onClick={() => setQuery('')} className="btn-secondary mt-6">
              Clear search
            </button>
          </Reveal>
        )}

        {ndisInfo.length > 0 && (
          <section aria-labelledby="ndis-info-heading">
            <SectionHeading id="ndis-info-heading" icon={Info} title="NDIS information" />
            <div className="mt-6 grid gap-6 md:grid-cols-3">
              {ndisInfo.map((resource, i) => (
                <Reveal as="article" key={resource.title} delay={i * 100} className="h-full">
                  <ResourceCard resource={resource} />
                </Reveal>
              ))}
            </div>
          </section>
        )}

        {participant.length > 0 && (
          <section aria-labelledby="participant-heading" className="mt-16">
            <SectionHeading id="participant-heading" icon={UserCheck} title="Participant resources" />
            <div className="mt-6 grid gap-6 md:grid-cols-3">
              {participant.map((resource, i) => (
                <Reveal as="article" key={resource.title} delay={i * 100} className="h-full">
                  <ResourceCard resource={resource} />
                </Reveal>
              ))}
            </div>
          </section>
        )}

        {forms.length > 0 && (
          <section aria-labelledby="forms-heading" className="mt-16">
            <SectionHeading id="forms-heading" icon={FolderOpen} title="Forms & documents">
              <p className="mt-1 max-w-2xl text-sm leading-relaxed text-slate-600">
                Need a form in another format — large print, plain text or a language other than English? Contact us and
                we will arrange it.
              </p>
            </SectionHeading>
            <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {forms.map((resource, i) => (
                <Reveal as="article" key={resource.title} delay={(i % 3) * 100} className="h-full">
                  <ResourceCard resource={resource} downloadable />
                </Reveal>
              ))}
            </div>
            <Reveal className="mt-6 flex items-start gap-3 rounded-lg border border-slate-200 bg-navy-50 p-4 text-sm leading-relaxed text-slate-600">
              <Lightbulb className="mt-0.5 h-5 w-5 shrink-0 text-teal-600" aria-hidden="true" />
              <p>
                Tip: keep a copy of every signed service agreement and consent form in one place — it makes plan reviews
                and provider changes much smoother.
              </p>
            </Reveal>
          </section>
        )}

        {external.length > 0 && (
          <section aria-labelledby="external-heading" className="mt-16">
            <SectionHeading id="external-heading" icon={Globe} title="Useful external resources" />
            <div className="mt-6 grid gap-4 md:grid-cols-2">
              {external.map((link, i) => (
                <Reveal key={link.url} delay={(i % 2) * 100} className="h-full">
                  <a
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="card group flex h-full items-start justify-between gap-4 p-5 transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-600 motion-reduce:transform-none"
                  >
                    <div>
                      <h3 className="text-base font-bold text-navy-800 underline-offset-4 group-hover:underline">
                        {link.title}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-slate-600">{link.description}</p>
                    </div>
                    <ExternalLink
                      className="mt-1 h-5 w-5 shrink-0 text-teal-600 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                </Reveal>
              ))}
            </div>
          </section>
        )}

        {/* CTA BAND */}
        <Reveal as="section" className="mt-16 rounded-2xl bg-navy-800 px-6 py-12 text-center text-white sm:px-12">
          <Search className="mx-auto h-9 w-9 text-teal-400" aria-hidden="true" />
          <h2 className="mt-4 text-2xl font-bold sm:text-3xl">Can’t find what you’re after?</h2>
          <p className="mx-auto mt-3 max-w-xl leading-relaxed text-slate-200">
            Our coordinators keep current, plain-language information about the NDIS and WA services. Ask us directly,
            or have a look at what we do first.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Link to="/contact" className="btn-primary transition-transform duration-200 hover:-translate-y-0.5">
              Contact the team
            </Link>
            <Link to="/services" className="btn-secondary transition-transform duration-200 hover:-translate-y-0.5">
              View our services
            </Link>
          </div>
        </Reveal>
      </div>
    </>
  );
}