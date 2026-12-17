import { Target, Eye, HeartHandshake, Scale, Users, ArrowRight } from 'lucide-react';
import { PageHeader } from '@/components/PageHeader';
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

const TEAM = [
  {
    name: 'Margaret Jaika',
    role: 'Director — Specialist Support Coordinator & Case Manager',
    photo:
      'https://images.pexels.com/photos/10174456/pexels-photo-10174456.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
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
        eyebrow="About BrightWest"
        title="People first. Always."
        lead="BrightWest Case Management was founded on a simple belief: every person living with disability deserves supports coordinated around their life, their goals and their community."
        image="https://images.pexels.com/photos/6284833/pexels-photo-6284833.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
        imageAlt="A woman in a wheelchair outdoors with a supportive child beside her"
      />

      <section aria-labelledby="background-heading" className="container-page grid items-center gap-12 py-16 sm:py-20 lg:grid-cols-2">
        <div>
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
        </div>
        <img
          src="https://images.pexels.com/photos/7551618/pexels-photo-7551618.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
          alt="A coordinator supporting a person in their home"
          loading="lazy"
          className="h-72 w-full rounded-xl object-cover sm:h-96"
        />
      </section>

      <section aria-labelledby="purpose-heading" className="bg-navy-50 py-16 sm:py-20">
        <div className="container-page grid gap-6 lg:grid-cols-3">
          <article className="card p-8">
            <span className="flex h-12 w-12 items-center justify-center rounded-lg bg-teal-50 text-teal-600">
              <Target className="h-6 w-6" />
            </span>
            <h2 id="purpose-heading" className="mt-5 text-xl font-bold text-navy-800">Our Purpose</h2>
            <p className="mt-3 leading-relaxed text-slate-600">
              To walk alongside people with disability and their families, turning NDIS plans into real, everyday
              outcomes — greater independence, genuine choice, and a life lived fully in the community.
            </p>
          </article>
          <article className="card p-8">
            <span className="flex h-12 w-12 items-center justify-center rounded-lg bg-teal-50 text-teal-600">
              <Eye className="h-6 w-6" />
            </span>
            <h2 className="mt-5 text-xl font-bold text-navy-800">Our Vision</h2>
            <p className="mt-3 leading-relaxed text-slate-600">
              To empower individuals to live meaningful, fulfilling, and purpose-driven lives. We are committed to helping you achieve emotional well-being, personal growth, and lasting resilience through compassionate, person-centered care.
            </p>
          </article>
          <article className="card p-8">
            <span className="flex h-12 w-12 items-center justify-center rounded-lg bg-teal-50 text-teal-600">
              <HeartHandshake className="h-6 w-6" />
            </span>
            <h2 className="mt-5 text-xl font-bold text-navy-800">Our Mission</h2>
            <p className="mt-3 leading-relaxed text-slate-600">
              To provide professional, evidence-based psychological and wellness services that support you in leading a meaningful life that aligns with your goals, values, and aspirations. We are committed to a person-centered approach that prioritizes choice, control, dignity, and empowerment, helping you build resilience and reach your full potential.
            </p>
          </article>
        </div>
      </section>

      <section aria-labelledby="values-heading" className="container-page py-16 sm:py-20">
        <div className="mx-auto max-w-2xl text-center">
          <p className="eyebrow">Our values</p>
          <h2 id="values-heading" className="section-title mt-2">
            What guides every decision we make
          </h2>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {VALUES.map(({ icon: Icon, title, description }) => (
            <article key={title} className="card p-8 text-center">
              <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-navy-800 text-white">
                <Icon className="h-7 w-7" />
              </span>
              <h3 className="mt-5 text-lg font-bold text-navy-800">{title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">{description}</p>
            </article>
          ))}
        </div>
      </section>

      <section aria-labelledby="team-heading" className="bg-navy-50 py-16 sm:py-20">
        <div className="container-page">
          <div className="mx-auto max-w-2xl text-center">
            <p className="eyebrow">Our people</p>
            <h2 id="team-heading" className="section-title mt-2">
              Our Founders
            </h2>
            <p className="mt-4 leading-relaxed text-slate-600">
              Meet the people who lead BrightWest.
            </p>
          </div>
          <div className="mx-auto mt-12 max-w-sm">
            {TEAM.map((member) => (
              <article key={member.name} className="card overflow-hidden">
                <img
                  src={member.photo}
                  alt={`Professional portrait of ${member.name}`}
                  loading="lazy"
                  className="aspect-[4/5] w-full object-cover object-top"
                />
                <div className="p-5">
                  <h3 className="text-base font-bold text-navy-800">{member.name}</h3>
                  <p className="mt-0.5 text-xs font-semibold uppercase tracking-wide text-teal-700">{member.role}</p>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">{member.bio}</p>
                </div>
              </article>
            ))}
          </div>
          <div className="mt-12 text-center">
            <a
              href="https://www.ndis.gov.au"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary"
            >
              Visit the official NDIS website <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
