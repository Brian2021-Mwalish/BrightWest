import { Link } from 'react-router-dom';
import { Compass, HeartHandshake, Sprout, ClipboardList, Puzzle, CheckCircle2, ArrowRight, Phone, Layers } from 'lucide-react';
import { PageHeader } from '@/components/PageHeader';
import { EnquiryForm } from '@/components/EnquiryForm';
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

function ServiceSection({ id, icon: Icon, title, tagline, image, imageAlt, children, flip }: ServiceSectionProps) {
  return (
    <section id={id} aria-labelledby={`${id}-heading`} className="scroll-mt-32 border-t border-slate-100 py-14 first:border-t-0 sm:py-16">
      <div className={`grid items-center gap-10 lg:grid-cols-2 ${flip ? 'lg:[&>*:first-child]:order-2' : ''}`}>
        <div>
          <span className="flex h-12 w-12 items-center justify-center rounded-lg bg-navy-800 text-white">
            <Icon className="h-6 w-6" />
          </span>
          <h2 id={`${id}-heading`} className="mt-5 text-2xl font-bold tracking-tight text-navy-800 sm:text-3xl">
            {title}
          </h2>
          <p className="mt-2 text-sm font-semibold uppercase tracking-wide text-teal-700">{tagline}</p>
          <div className="mt-5 space-y-4 leading-relaxed text-slate-600">{children}</div>
        </div>
        <img
          src={image}
          alt={imageAlt}
          loading="lazy"
          className="h-72 w-full rounded-xl object-cover sm:h-96"
        />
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

  const enquiryProps = {
    subjectOptions: [
      'Specialist Support Coordination',
      'Support Coordination',
      'Psychosocial Recovery Coaching',
      'Case Management',
      'Behaviour Support',
      'Something else',
    ],
    sentMessage: 'Your enquiry has been received. A senior coordinator will contact you within one business day to talk through how we can help.',
    compact: true,
  };

  return (
    <>
      <PageHeader
        eyebrow="Our services"
        title="Support coordination and case management, done properly"
        lead="Every service below is delivered by qualified, experienced practitioners and shaped around one thing: your goals. If we are not the right fit, we will say so — and help you find who is."
        image="https://images.pexels.com/photos/8415753/pexels-photo-8415753.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
        imageAlt="A support coordinator assisting a person in a wheelchair on a city street"
      />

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
          <ul className="ml-5 list-disc space-y-2">
            <li>Developing and implementing recovery-focused plans.</li>
            <li>Strengthening daily living and self-management skills.</li>
            <li>Building social connections and community participation.</li>
            <li>Coordinating supports across health and mental health services.</li>
            <li>Providing guidance during periods of change or crisis.</li>
            <li>Promoting long-term independence and wellbeing.</li>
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

        <section id="specialization" aria-labelledby="specialization-heading" className="scroll-mt-32 border-t border-slate-100 py-14 sm:py-16">
          <div className="grid items-start gap-10 lg:grid-cols-[240px_1fr]">
            <span className="flex h-12 w-12 items-center justify-center rounded-lg bg-navy-800 text-white">
              <Layers className="h-6 w-6" />
            </span>
            <div>
              <h2 id="specialization-heading" className="text-2xl font-bold tracking-tight text-navy-800 sm:text-3xl">
                Specialization
              </h2>
              <p className="mt-5 leading-relaxed text-slate-600">
                We focus on assisting individuals with a range of disabilities and complex conditions, including:
              </p>
              <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                {[
                  'Acquired Brain Injury',
                  'Spinal Cord Injuries',
                  'Intellectual Disability',
                  'Psychosocial needs',
                  'Motor Neuron Disease (MND)',
                  'Multiple Sclerosis',
                  'Other disabilities and catastrophic injuries',
                ].map((specialization) => (
                  <li key={specialization} className="flex items-start gap-2 text-slate-700">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal-600" />
                    {specialization}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      </div>

      <section className="bg-navy-50 py-16 sm:py-20">
        <div className="container-page grid items-start gap-12 lg:grid-cols-2">
          <div>
            <p className="eyebrow">Talk to us</p>

            <h2 className="section-title mt-2">Not sure which service fits?</h2>
            <p className="mt-4 leading-relaxed text-slate-600">
              Send us a message and one of our senior coordinators will call you back — free and without obligation.
              Most enquiries are answered within one business day.
            </p>
            <ul className="mt-6 space-y-3 text-sm text-slate-700">
              {[
                'No cost for an initial conversation',
                'We can attend plan meetings with you',
                'Services available across metro and regional WA',
                'After-hours and urgent enquiries: (08) 6244 3900',
              ].map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal-600" />
                  {item}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="tel:+61862443900" className="btn-secondary">
                <Phone className="h-4 w-4" /> (08) 6244 3900
              </a>
              <Link to="/resources" className="btn-secondary">
                Browse resources <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
          <div className="card p-6 sm:p-8">
            <h2 className="text-xl font-bold text-navy-800">Make a service enquiry</h2>
            <p className="mt-1 mb-6 text-sm text-slate-600">Fields marked * are required.</p>
            <EnquiryForm
              subjectOptions={[
                'Specialist Support Coordination',
                'Support Coordination',
                'Psychosocial Recovery Coaching',
                'Case Management',
                'Behaviour Support',
                'Something else',
              ]}
              sentMessage="Your enquiry has been received. A senior coordinator will contact you within one business day to talk through how we can help."
              compact
            />
          </div>
        </div>
      </section>
    </>
  );
}
