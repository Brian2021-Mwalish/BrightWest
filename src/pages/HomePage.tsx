import { Link } from 'react-router-dom';
import {
  ArrowRight,
  HeartHandshake,
  Compass,
  ClipboardList,
  Sprout,
  ShieldCheck,
  Phone,
  CheckCircle2,
  Users,
} from 'lucide-react';
import { useSeo } from '@/hooks/useSeo';

const KEY_SERVICES = [
  {
    icon: Compass,
    title: 'Specialist Support Coordination',
    description:
      'Highly specialised assistance for participants with complex needs, navigating multiple systems and cascading supports.',
  },
  {
    icon: HeartHandshake,
    title: 'Support Coordination',
    description:
      'Building your confidence and skills to understand, implement and use your NDIS plan to pursue your goals.',
  },
  {
    icon: ClipboardList,
    title: 'Case Management',
    description:
      'Tailored assessment, planning and coordination of services so every part of your support works together.',
  },
  {
    icon: Sprout,
    title: 'Recovery Coaching',
    description:
      'Specialist mental health support to build capacity, resilience and ownership over your own recovery journey.',
  },
];

const POINTS = [
  'You are the expert in your own life — we work to your goals, not a template',
  'Independent, conflicts-of-interest-free recommendations on all providers',
  'Registered NDIS provider with qualified, experienced practitioners',
  'Culturally respectful practice, including First Nations communities',
];

export function HomePage() {
  useSeo({
    title: 'Home',
    description:
      'BrightWest Case Management delivers person-centred NDIS support coordination, case management, recovery coaching and behaviour support across Western Australia.',
  });

  return (
    <>
      <section className="relative overflow-hidden bg-navy-800 text-white">
        <img
          src="https://images.pexels.com/photos/8415506/pexels-photo-8415506.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
          alt="A support coordinator helping a man in a wheelchair outdoors"
          className="absolute inset-0 h-full w-full object-cover object-center opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-900/95 via-navy-800/80 to-navy-800/40" />
        <div className="container-page relative grid gap-10 py-20 sm:py-24 lg:grid-cols-[1.2fr_1fr] lg:items-center lg:py-28">
          <div>
            <p className="eyebrow text-teal-400">Registered NDIS Provider · Western Australia</p>
            <h1 className="mt-3 max-w-2xl text-4xl font-bold leading-[1.15] tracking-tight sm:text-5xl">
              Support that starts with <span className="text-teal-400">you</span>, not the system.
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-slate-200">
              BrightWest Case Management helps NDIS participants and their families understand, navigate and get the
              most from their plans — through person-centred coordination, case management and specialist support.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/contact" className="btn-primary">
                Book a free conversation <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/services" className="btn-secondary">
                Explore our services
              </Link>
            </div>
            <p className="mt-6 inline-flex items-center gap-2 text-sm text-slate-300">
              <Phone className="h-4 w-4 text-teal-400" />
              Talk to a coordinator: <a href="tel:+61862443900" className="font-semibold text-white underline underline-offset-4">(08) 6244 3900</a>
            </p>
          </div>
        </div>
      </section>

      <section aria-labelledby="intro-heading" className="container-page grid items-center gap-12 py-16 sm:py-20 lg:grid-cols-2">
        <div>
          <p className="eyebrow">Who we are</p>
          <h2 id="intro-heading" className="section-title mt-2">
            A person-centred approach, every time
          </h2>
          <p className="mt-5 leading-relaxed text-slate-600">
            BrightWest Case Management is a Western Australian NDIS provider working with participants of all ages,
            abilities and backgrounds. We take the time to understand your story, your goals and the supports that
            genuinely make a difference — then we coordinate everything behind the scenes so you can get on with living.
          </p>
          <ul className="mt-6 space-y-3">
            {POINTS.map((point) => (
              <li key={point} className="flex items-start gap-3 text-sm leading-relaxed text-slate-700">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-teal-600" />
                {point}
              </li>
            ))}
          </ul>
          <Link to="/about" className="mt-7 inline-flex items-center gap-1.5 text-sm font-bold text-navy-700 underline-offset-4 hover:underline">
            Learn more about us <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <img
            src="https://images.pexels.com/photos/7699083/pexels-photo-7699083.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
            alt="A support worker assisting a man with an electric wheelchair outdoors"
            loading="lazy"
            className="h-64 w-full rounded-xl object-cover sm:h-80"
          />
          <img
            src="https://images.pexels.com/photos/7446785/pexels-photo-7446785.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
            alt="Two people communicating with sign language indoors"
            loading="lazy"
            className="mt-8 h-64 w-full rounded-xl object-cover sm:h-80"
          />
        </div>
      </section>

      <section aria-labelledby="services-heading" className="bg-navy-50 py-16 sm:py-20">
        <div className="container-page">
          <div className="mx-auto max-w-2xl text-center">
            <p className="eyebrow">What we do</p>
            <h2 id="services-heading" className="section-title mt-2">
              Services built around your NDIS plan
            </h2>
            <p className="mt-4 leading-relaxed text-slate-600">
              From complex specialist coordination to day-to-day case management, our team supports you across every
              part of your plan.
            </p>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {KEY_SERVICES.map(({ icon: Icon, title, description }) => (
              <article key={title} className="card group flex flex-col p-6 transition-shadow duration-200 hover:shadow-md">
                <span className="flex h-12 w-12 items-center justify-center rounded-lg bg-teal-50 text-teal-600 transition-colors duration-200 group-hover:bg-teal-600 group-hover:text-white">
                  <Icon className="h-6 w-6" />
                </span>
                <h3 className="mt-5 text-base font-bold text-navy-800">{title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">{description}</p>
              </article>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link to="/services" className="btn-primary">
              View all services <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <section aria-labelledby="difference-heading" className="container-page grid items-center gap-12 py-16 sm:py-20 lg:grid-cols-2">
        <div className="order-2 lg:order-1">
          <img
            src="https://images.pexels.com/photos/18429308/pexels-photo-18429308.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
            alt="A coordinator and participants talking together around a table"
            loading="lazy"
            className="h-72 w-full rounded-xl object-cover sm:h-96"
          />
        </div>
        <div className="order-1 lg:order-2">
          <p className="eyebrow">Why families choose BrightWest</p>
          <h2 id="difference-heading" className="section-title mt-2">
            Experienced people, genuinely independent advice
          </h2>
          <p className="mt-5 leading-relaxed text-slate-600">
            Our coordinators and case managers come from allied health, mental health and community services
            backgrounds. We are not affiliated with any provider group, so every recommendation we make is shaped only
            by what is right for you.
          </p>
          <dl className="mt-8 grid grid-cols-2 gap-6">
            <div>
              <dt className="text-3xl font-bold text-teal-600">15+</dt>
              <dd className="mt-1 text-sm text-slate-600">years of combined coordination experience</dd>
            </div>
            <div>
              <dt className="text-3xl font-bold text-teal-600">400+</dt>
              <dd className="mt-1 text-sm text-slate-600">West Australian participants supported</dd>
            </div>
            <div>
              <dt className="text-3xl font-bold text-teal-600">100%</dt>
              <dd className="mt-1 text-sm text-slate-600">independent, conflict-free recommendations</dd>
            </div>
            <div className="flex items-start gap-2">
              <Users className="mt-1 h-5 w-5 text-teal-600" />
              <dd className="text-sm text-slate-600">Support for families, carers and guardians at every step</dd>
            </div>
          </dl>
        </div>
      </section>

      <section className="container-page pb-20">
        <div className="rounded-2xl bg-navy-800 px-6 py-12 text-center text-white sm:px-12">
          <ShieldCheck className="mx-auto h-10 w-10 text-teal-400" />
          <h2 className="mt-4 text-2xl font-bold sm:text-3xl">Ready to get the right supports in place?</h2>
          <p className="mx-auto mt-3 max-w-2xl leading-relaxed text-slate-200">
            A free, no-obligation conversation with one of our senior coordinators. We will listen first, then map out
            how we can help.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Link to="/contact" className="btn-primary">
              Contact us today <ArrowRight className="h-4 w-4" />
            </Link>
            <a href="tel:+61862443900" className="btn-secondary">
              <Phone className="h-4 w-4" /> (08) 6244 3900
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
