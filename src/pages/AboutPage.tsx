import { Target, Eye, HeartHandshake, Scale, Users, ArrowRight } from 'lucide-react';
import { PageHeader } from '@/components/PageHeader';
import { Reveal } from '@/components/Reveal';
import { useSeo } from '@/hooks/useSeo';

const VALUES = [
  {
    icon: HeartHandshake,
    title: 'Respect',
    description:
      'At BrightWest Care, we value diverse perspectives and strive to build meaningful relationships with our participants and colleagues based on genuine care and compassion.',
  },
  {
    icon: Scale,
    title: 'Ethical',
    description:
      'We maintain high levels of professionalism and accountability in all our interactions with colleagues, participants, and service providers. Our goal is to provide services that are valuable, meaningful, and cost-effective.',
  },
  {
    icon: Users,
    title: 'Collaboration',
    description:
      'We value clear and open communication. We encourage the sharing of information, resources, and feedback among our teams, our participants, and their entire care network to ensure all decisions are made in partnership.',
  },
];

const PILLARS = [
  {
    icon: Target,
    title: 'Our Purpose',
    description:
      'To walk alongside people with disability and their families, turning NDIS plans into real, everyday outcomes — greater independence, genuine choice, and a life lived fully in the community.',
  },
  {
    icon: Eye,
    title: 'Our Vision',
    description:
      'To empower individuals to live meaningful, fulfilling, and purpose-driven lives. We are committed to helping you achieve emotional well-being, personal growth, and lasting resilience through compassionate, person-centered care.',
  },
  {
    icon: HeartHandshake,
    title: 'Our Mission',
    description:
      'To provide professional, evidence-based psychological and wellness services that support you in leading a meaningful life that aligns with your goals, values, and aspirations. We are committed to a person-centered approach that prioritizes choice, control, dignity, and empowerment, helping you build resilience and reach your full potential.',
  },
];

const TEAM = [
  {
    name: 'Margaret Jaika',
    role: 'Director — Specialist Support Coordinator & Case Manager',
    bio: 'Margaret holds a Bachelor of Arts in Economics and Public Administration and a Master of Public Health. She also holds a Diploma in Human Resource Management and a Certificate 3 in Individual Support. She has extensive experience across the disability, healthcare, and aged care industries. Her previous roles include serving as a Health Liaison Officer for the NDIA, as a Specialist Support Coordinator at Bright West Care, among other roles in the Disability, Health and Aged Care industries.',
  },
];

export function AboutPage() {
  useSeo({
    title: 'About Us',
    description:
      'Learn about BrightWest Case Management — our purpose, vision, mission and the values of respect, ethical practice and collaboration that guide our NDIS work.',
  });

  return (
    <>
      <PageHeader
        darkText
        eyebrow="About BrightWest"
        title="People first. Always."
        lead="BrightWest Case Management was founded on a simple belief: every person living with disability deserves supports coordinated around their life, their goals and their community."
        image="https://images.pexels.com/photos/6284833/pexels-photo-6284833.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
        imageAlt="A woman in a wheelchair outdoors with a supportive child beside her"
      />

      {/* BACKGROUND — media & text block */}
      <section aria-labelledby="background-heading" className="container-page grid items-center gap-12 py-16 sm:py-24 lg:grid-cols-2">
        <Reveal direction="left">
          <p className="eyebrow">Our background</p>
          <h2 id="background-heading" className="section-title mt-2">
            Built in Western Australia, for Western Australians
          </h2>
          <p className="mt-5 leading-relaxed text-slate-600">
            BrightWest began in Perth when its founders saw too many NDIS participants left to piece their supports
            together alone — endless phone calls, missed referrals and plans that never translated into real life.
            Starting as a small coordination practice, BrightWest has grown into a registered provider offering
            specialist support coordination, support coordination, recovery coaching, case management and behaviour
            support across the Perth metropolitan area and regional WA.
          </p>
          <p className="mt-4 leading-relaxed text-slate-600">
            We remain deliberately independent: connected to hundreds of local providers, but affiliated with none.
            That independence means every recommendation we make is shaped by one thing only — what is genuinely right
            for you.
          </p>
        </Reveal>
        <Reveal direction="right" delay={150}>
          <div className="overflow-hidden rounded-xl">
            <img
              src="https://images.pexels.com/photos/7551618/pexels-photo-7551618.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
              alt="A coordinator supporting a person in their home"
              width={940}
              height={650}
              loading="lazy"
              decoding="async"
              className="h-72 w-full object-cover transition-transform duration-700 ease-out hover:scale-105 motion-reduce:transition-none sm:h-96"
            />
          </div>
        </Reveal>
      </section>

      {/* PURPOSE / VISION / MISSION — 3-column block */}
      <section aria-labelledby="purpose-heading" className="bg-navy-50 py-16 sm:py-24">
        <h2 id="purpose-heading" className="sr-only">
          Our purpose, vision and mission
        </h2>
        <div className="container-page grid gap-6 lg:grid-cols-3">
          {PILLARS.map(({ icon: Icon, title, description }, i) => (
            <Reveal as="article" key={title} delay={i * 110} className="h-full">
              <div className="card group h-full p-8 transition-all duration-300 ease-out hover:-translate-y-1.5 hover:shadow-lg motion-reduce:transform-none">
                <span className="flex h-12 w-12 items-center justify-center rounded-lg bg-teal-50 text-teal-600 transition-colors duration-300 group-hover:bg-teal-600 group-hover:text-white">
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </span>
                <h3 className="mt-5 text-xl font-bold text-navy-800">{title}</h3>
                <p className="mt-3 leading-relaxed text-slate-600">{description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* VALUES */}
      <section aria-labelledby="values-heading" className="container-page py-16 sm:py-24">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="eyebrow">Our values</p>
          <h2 id="values-heading" className="section-title mt-2">
            What guides every decision we make
          </h2>
        </Reveal>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {VALUES.map(({ icon: Icon, title, description }, i) => (
            <Reveal as="article" key={title} delay={i * 110} className="h-full">
              <div className="card group h-full p-8 text-center transition-all duration-300 ease-out hover:-translate-y-1.5 hover:shadow-lg motion-reduce:transform-none">
                <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-navy-800 text-white transition-colors duration-300 group-hover:bg-teal-600">
                  <Icon className="h-7 w-7" aria-hidden="true" />
                </span>
                <h3 className="mt-5 text-lg font-bold text-navy-800">{title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">{description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* FOUNDER — no photo */}
      <section aria-labelledby="team-heading" className="bg-navy-50 py-16 sm:py-24">
        <div className="container-page">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="eyebrow">Our people</p>
            <h2 id="team-heading" className="section-title mt-2">
              Our Founders
            </h2>
            <p className="mt-4 leading-relaxed text-slate-600">Meet the people who lead BrightWest.</p>
          </Reveal>
          <div className="mx-auto mt-12 max-w-2xl">
            {TEAM.map((member, i) => (
              <Reveal as="article" key={member.name} delay={i * 110}>
                <div className="card border-l-4 border-teal-600 p-8">
                  <h3 className="text-xl font-bold text-navy-800">{member.name}</h3>
                  <p className="mt-1 text-sm font-semibold text-teal-700">{member.role}</p>
                  <p className="mt-4 text-sm leading-relaxed text-slate-600">{member.bio}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-12 text-center" delay={150}>
            <a
              href="https://www.ndis.gov.au"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary transition-transform duration-200 hover:-translate-y-0.5"
            >
              Visit the official NDIS website <ArrowRight className="h-4 w-4" aria-hidden="true" />
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </Reveal>
        </div>
      </section>
    </>
  );
}