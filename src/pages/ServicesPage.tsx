import { Link } from 'react-router-dom';
import {
  Compass,
  HeartHandshake,
  Sprout,
  ClipboardList,
  Puzzle,
  CheckCircle2,
  ArrowRight,
  Phone,
  Layers,
} from 'lucide-react';
import { PageHeader } from '@/components/PageHeader';
import { EnquiryForm } from '@/components/EnquiryForm';
import { Reveal } from '@/components/Reveal';
import { useSeo } from '@/hooks/useSeo';
import type { ReactNode } from 'react';

interface ServiceSectionProps {
  id: string;
  icon: typeof Compass;
  title: string;
  tagline: string;
  image: string;
  imageAlt: string;
  children: ReactNode;
  flip?: boolean;
}

const SERVICE_LINKS = [
  { id: 'specialist-support-coordination', label: 'Specialist Support Coordination' },
  { id: 'support-coordination', label: 'Support Coordination' },
  { id: 'recovery-coaching', label: 'Recovery Coaching' },
  { id: 'case-management', label: 'Case Management' },
  { id: 'behaviour-support', label: 'Behaviour Support' },
  { id: 'specialization', label: 'Specialization' },
];

const SPECIALIZATIONS = [
  'Acquired Brain Injury',
  'Spinal Cord Injuries',
  'Intellectual Disability',
  'Psychosocial needs',
  'Motor Neuron Disease (MND)',
  'Multiple Sclerosis',
  'Other disabilities and catastrophic injuries',
];

const ENQUIRY_PROPS = {
  subjectOptions: [
    'Specialist Support Coordination',
    'Support Coordination',
    'Psychosocial Recovery Coaching',
    'Case Management',
    'Behaviour Support',
    'Something else',
  ],
  sentMessage:
    'Your enquiry has been received. A senior coordinator will contact you within one business day to talk through how we can help.',
  compact: true,
};

function ServiceSection({ id, icon: Icon, title, tagline, image, imageAlt, children, flip }: ServiceSectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className="scroll-mt-32 border-t border-slate-100 py-14 first:border-t-0 sm:py-20"
    >
      <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
        <Reveal direction={flip ? 'right' : 'left'} className={flip ? 'lg:order-2' : ''}>
          <span className="flex h-12 w-12 items-center justify-center rounded-lg bg-navy-800 text-white transition-colors duration-300 hover:bg-teal-600">
            <Icon className="h-6 w-6" aria-hidden="true" />
          </span>
          <h2 id={`${id}-heading`} className="mt-5 text-2xl font-bold tracking-tight text-navy-800 sm:text-3xl">
            {title}
          </h2>
          <p className="mt-2 text-base font-semibold text-teal-700">{tagline}</p>
          <div className="mt-5 max-w-prose space-y-4 leading-relaxed text-slate-600">{children}</div>
        </Reveal>
        <Reveal direction={flip ? 'left' : 'right'} delay={150} className={flip ? 'lg:order-1' : ''}>
          <div className="overflow-hidden rounded-xl">
            <img
              src={image}
              alt={imageAlt}
              width={940}
              height={650}
              loading="lazy"
              decoding="async"
              className="h-72 w-full object-cover transition-transform duration-700 ease-out hover:scale-105 motion-reduce:transition-none sm:h-96"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function ServicesPage() {
  useSeo({
    title: 'Our Services',
    description:
      'Specialist Support Coordination, Support Coordination, Psychosocial Recovery Coaching, Case Management and Behaviour Support — person-centred NDIS services from BrightWest Case Management.',
  });

  return (
    <>
      <PageHeader
        darkText
        eyebrow="Our services"
        title="Support coordination and case management, done properly"
        lead="Every service below is delivered by qualified, experienced practitioners and shaped around one thing: your goals. If we are not the right fit, we will say so — and help you find who is."
        image="https://images.pexels.com/photos/8415753/pexels-photo-8415753.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
        imageAlt="A support coordinator assisting a person in a wheelchair on a city street"
      />

      {/* JUMP LINKS */}
      <nav aria-label="Jump to a service" className="border-b border-slate-200 bg-navy-50">
        <ul className="container-page flex flex-wrap justify-center gap-2 py-6">
          {SERVICE_LINKS.map((link) => (
            <li key={link.id}>
              <a
                href={`#${link.id}`}
                className="inline-block rounded-full border border-slate-300 bg-white px-4 py-1.5 text-sm font-medium text-navy-700 transition-colors duration-200 hover:border-teal-600 hover:bg-teal-600 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-600"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="container-page">
        <ServiceSection
          id="specialist-support-coordination"
          icon={Compass}
          title="Specialist Support Coordination"
          tagline="For complex needs and cascading supports"
          image="https://images.pexels.com/photos/7699083/pexels-photo-7699083.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
          imageAlt="A specialist coordinator supporting a man with an electric wheelchair"
        >
          <p>
            Our Specialist Support Coordination service provides high-level advocacy for individuals with complex needs.
            We work collaboratively with participants, families, and service providers to integrate supports and align
            them with your personal goals.
          </p>
          <p>
            Our experienced coordinators identify barriers to service access, develop risk management strategies, and
            build sustainable networks that foster independence and positive outcomes for our participants. We are
            committed to empowering you to exercise choice and control over your funded supports through collaboration
            with stakeholders and responsive coordination that adapts to your changing needs and circumstances.
          </p>
        </ServiceSection>

        <ServiceSection
          id="support-coordination"
          icon={HeartHandshake}
          title="Support Coordination"
          tagline="Make your plan work for you"
          image="https://images.pexels.com/photos/7446785/pexels-photo-7446785.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
          imageAlt="A coordinator and participant communicating with sign language"
          flip
        >
          <p>
            Support Coordination is designed to help you navigate your NDIS plan and connect you with service providers
            that align with your goals. Our role is to provide expertise, empowering you to make informed choices and
            managing communication with your providers. Additionally, our Support Coordinator will prepare all
            necessary reports required for plan reviews when your circumstances change.
          </p>
        </ServiceSection>

        <ServiceSection
          id="recovery-coaching"
          icon={Sprout}
          title="Psychosocial Recovery Coaching"
          tagline="Build resilience and pursue a meaningful life"
          image="https://images.pexels.com/photos/7345463/pexels-photo-7345463.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
          imageAlt="A recovery coach talking with a person during a home visit"
        >
          <p>
            Our Psychosocial Recovery Coaches support individuals living with psychosocial disabilities to build
            resilience, strengthen independence, and pursue a meaningful life.
          </p>
          <p>
            Our Recovery Coaches use a person-centered approach to understand each participant&apos;s unique journey.
            We work collaboratively to help participants develop practical skills, increase confidence, and connect
            with essential services. Our goal is to empower individuals to take control of their lives and make informed
            decisions to achieve their goals and aspirations.
          </p>
          <p>Our comprehensive support includes:</p>
          <ul className="space-y-2">
            {[
              'Developing and implementing recovery-focused plans.',
              'Strengthening daily living and self-management skills.',
              'Building social connections and community participation.',
              'Coordinating supports across health and mental health services.',
              'Providing guidance during periods of change or crisis.',
              'Promoting long-term independence and wellbeing.',
            ].map((item) => (
              <li key={item} className="flex items-start gap-2 text-slate-700">
                <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-teal-600" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
        </ServiceSection>

        <ServiceSection
          id="case-management"
          icon={ClipboardList}
          title="Case Management"
          tagline="Everything coordinated, nothing missed"
          image="https://images.pexels.com/photos/7551614/pexels-photo-7551614.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
          imageAlt="A case manager supporting a person in their home"
          flip
        >
          <p>
            Our Case Managers support individuals following a complex injury by coordinating their services, treatments,
            and supports necessary for a smooth transition from hospital to homes or alternative accommodation. All our
            Case Managers are degree-qualified health professionals who collaborate with you and your care team to build
            your capacity to manage your personal circumstances.
          </p>
          <p>
            We also work closely with various funding bodies, families, service providers, public guardians and trustees
            to ensure all compliance requirements are met and your needs are regularly reviewed.
          </p>
        </ServiceSection>

        <ServiceSection
          id="behaviour-support"
          icon={Puzzle}
          title="Behaviour Support"
          tagline="Positive, evidence-based, person-centred"
          image="https://images.pexels.com/photos/6284845/pexels-photo-6284845.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
          imageAlt="A behaviour support practitioner walking alongside a person outdoors"
        >
          <p>
            Our Behaviour Support services focus on understanding the reasons behind behaviours of concern and
            developing proactive, person-centred strategies. We work collaboratively with participants, families, and
            support networks to implement evidence-based positive behaviour support plans that enhance quality of life,
            build communication skills, and reduce the need for restrictive practices.
          </p>
          <p>
            Our experienced practitioners conduct comprehensive functional behaviour assessments to identify the
            underlying causes of behaviours. We then develop and implement tailored support strategies that promote skill
            development, environmental adjustments, and meaningful engagement, empowering individuals to achieve their
            goals and participate fully in their community.
          </p>
        </ServiceSection>

        {/* SPECIALIZATION */}
        <section
          id="specialization"
          aria-labelledby="specialization-heading"
          className="scroll-mt-32 border-t border-slate-100 py-14 sm:py-20"
        >
          <Reveal className="mx-auto max-w-3xl text-center">
            <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-lg bg-navy-800 text-white">
              <Layers className="h-6 w-6" aria-hidden="true" />
            </span>
            <h2 id="specialization-heading" className="mt-5 text-2xl font-bold tracking-tight text-navy-800 sm:text-3xl">
              Specialization
            </h2>
            <p className="mt-4 leading-relaxed text-slate-600">
              We focus on assisting individuals with a range of disabilities and complex conditions, including:
            </p>
          </Reveal>
          <ul className="mx-auto mt-10 grid max-w-4xl gap-4 sm:grid-cols-2">
            {SPECIALIZATIONS.map((item, i) => (
              <Reveal as="li" key={item} delay={(i % 2) * 100} className="h-full">
                <div className="card group flex h-full items-center gap-3 p-4 transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-lg motion-reduce:transform-none">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-teal-50 text-teal-600 transition-colors duration-300 group-hover:bg-teal-600 group-hover:text-white">
                    <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="font-medium text-slate-800">{item}</span>
                </div>
              </Reveal>
            ))}
          </ul>
        </section>
      </div>

      {/* ENQUIRY */}
      <section aria-labelledby="enquiry-heading" className="bg-navy-50 py-16 sm:py-24">
        <div className="container-page grid items-start gap-12 lg:grid-cols-2">
          <Reveal direction="left">
            <p className="eyebrow">Talk to us</p>
            <h2 id="enquiry-heading" className="section-title mt-2">
              Not sure which service fits?
            </h2>
            <p className="mt-4 leading-relaxed text-slate-600">
              Send us a message and one of our senior coordinators will call you back — free and without obligation.
              Most enquiries are answered within one business day.
            </p>
            <ul className="mt-6 space-y-3 text-sm text-slate-700">
              {[
                'No cost for an initial conversation',
                'We can attend plan meetings with you',
                'Services available across metro and regional WA',
                'After-hours and urgent enquiries: +61 420 340 127',
              ].map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal-600" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="tel:+61420340127" className="btn-secondary transition-transform duration-200 hover:-translate-y-0.5">
                <Phone className="h-4 w-4" aria-hidden="true" /> +61 420 340 127
              </a>
              <Link to="/resources" className="btn-secondary transition-transform duration-200 hover:-translate-y-0.5">
                Browse resources <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
          <Reveal direction="right" delay={150} className="card p-6 sm:p-8">
            <h3 className="text-xl font-bold text-navy-800">Make a service enquiry</h3>
            <p className="mt-1 mb-6 text-sm text-slate-600">Fields marked * are required.</p>
            <EnquiryForm {...ENQUIRY_PROPS} />
          </Reveal>
        </div>
      </section>
    </>
  );
}