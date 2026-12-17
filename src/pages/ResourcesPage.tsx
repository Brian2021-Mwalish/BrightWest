import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  FileText,
  Download,
  ExternalLink,
  Info,
  UserCheck,
  FolderOpen,
  Globe,
  Landmark,
  Search,
} from 'lucide-react';
import { PageHeader } from '@/components/PageHeader';
import { useSeo } from '@/hooks/useSeo';

interface Resource {
  title: string;
  description: string;
  meta: string;
}

const NDIS_INFO: Resource[] = [
  {
    title: 'Understanding your NDIS plan',
    description:
      'A plain-English walkthrough of the parts of an NDIS plan — core supports, capacity building and capital — and what each category can be used for.',
    meta: 'Guide · Updated 2025',
  },
  {
    title: 'How plan reviews work',
    description:
      'What to expect before, during and after a plan reassessment, and how to prepare evidence about what is and is not working.',
    meta: 'Guide · Updated 2025',
  },
  {
    title: 'Starting with the NDIS: first steps',
    description:
      'For people new to the scheme — eligibility, how to apply, and what happens in your first planning conversation.',
    meta: 'Guide · Updated 2025',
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
    description: 'Raise a concern or suggestion. Complaints can also be made by phone and are handled within 5 business days.',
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

function ResourceCard({ resource, downloadable }: { resource: Resource; downloadable?: boolean }) {
  return (
    <article className="card flex flex-col p-6 transition-shadow duration-200 hover:shadow-md">
      <div className="flex items-start justify-between gap-3">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-teal-50 text-teal-600">
          {downloadable ? <Download className="h-5 w-5" /> : <FileText className="h-5 w-5" />}
        </span>
        <span className="text-xs font-semibold uppercase tracking-wide text-slate-400">{resource.meta}</span>
      </div>
      <h3 className="mt-4 text-base font-bold text-navy-800">{resource.title}</h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">{resource.description}</p>
      <a
        href="#resources-body"
        className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-navy-700 underline-offset-4 hover:underline"
        aria-label={`${downloadable ? 'Download' : 'Read'}: ${resource.title}`}
      >
        {downloadable ? 'Download' : 'Read more'}
      </a>
    </article>
  );
}

export function ResourcesPage() {
  useSeo({
    title: 'Resources',
    description:
      'NDIS information, participant resources, downloadable forms and trusted external links from BrightWest Case Management.',
  });

  return (
    <>
      <PageHeader
        eyebrow="Resources"
        title="Information you can actually use"
        lead="Plain-language guides, participant resources, our forms, and trusted links beyond BrightWest — for participants, families, carers and professionals."
        image="https://images.pexels.com/photos/7551614/pexels-photo-7551614.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
        imageAlt="A person reading through information with a support worker"
      />

      <div id="resources-body" className="container-page py-14 sm:py-16">
        <section aria-labelledby="ndis-info-heading">
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-navy-800 text-white">
              <Info className="h-5 w-5" />
            </span>
            <h2 id="ndis-info-heading" className="text-2xl font-bold text-navy-800">NDIS information</h2>
          </div>
          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {NDIS_INFO.map((resource) => (
              <ResourceCard key={resource.title} resource={resource} />
            ))}
          </div>
        </section>

        <section aria-labelledby="participant-heading" className="mt-16">
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-navy-800 text-white">
              <UserCheck className="h-5 w-5" />
            </span>
            <h2 id="participant-heading" className="text-2xl font-bold text-navy-800">Participant resources</h2>
          </div>
          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {PARTICIPANT_RESOURCES.map((resource) => (
              <ResourceCard key={resource.title} resource={resource} />
            ))}
          </div>
        </section>

        <section aria-labelledby="forms-heading" className="mt-16">
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-navy-800 text-white">
              <FolderOpen className="h-5 w-5" />
            </span>
            <div>
              <h2 id="forms-heading" className="text-2xl font-bold text-navy-800">Forms &amp; documents</h2>
              <p className="mt-1 text-sm text-slate-600">
                Need a form in another format — large print, plain text or a language other than English? Contact us and
                we will arrange it.
              </p>
            </div>
          </div>
          <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {FORMS.map((resource) => (
              <ResourceCard key={resource.title} resource={resource} downloadable />
            ))}
          </div>
          <p className="mt-6 rounded-lg border border-slate-200 bg-navy-50 p-4 text-sm leading-relaxed text-slate-600">
            <Landmark className="mr-2 mb-0.5 inline h-4 w-4 text-teal-600" />
            Tip: keep a copy of every signed service agreement and consent form in one place — it makes plan reviews and
            provider changes much smoother.
          </p>
        </section>

        <section aria-labelledby="external-heading" className="mt-16">
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-navy-800 text-white">
              <Globe className="h-5 w-5" />
            </span>
            <h2 id="external-heading" className="text-2xl font-bold text-navy-800">Useful external resources</h2>
          </div>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {EXTERNAL_LINKS.map((link) => (
              <a
                key={link.url}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="card group flex items-start justify-between gap-4 p-5 transition-shadow duration-200 hover:shadow-md"
              >
                <div>
                  <h3 className="text-base font-bold text-navy-800 group-hover:underline underline-offset-4">{link.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-slate-600">{link.description}</p>
                </div>
                <ExternalLink className="mt-1 h-5 w-5 shrink-0 text-teal-600" />
              </a>
            ))}
          </div>
        </section>

        <section className="mt-16 rounded-2xl bg-navy-800 px-6 py-12 text-center text-white sm:px-12">
          <Search className="mx-auto h-9 w-9 text-teal-400" />
          <h2 className="mt-4 text-2xl font-bold sm:text-3xl">Can’t find what you’re after?</h2>
          <p className="mx-auto mt-3 max-w-xl text-slate-200">
            Our coordinators keep current, plain-language information about the NDIS and WA services. Ask us directly —
            or read about{' '}
            <Link to="/services" className="font-bold text-teal-400 underline underline-offset-4">
              our services
            </Link>{' '}
            first.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Link to="/contact" className="btn-primary">
              Contact the team
            </Link>
            <Link to="/services" className="btn-secondary">
              View services
            </Link>
          </div>
        </section>
      </div>
    </>
  );
}
