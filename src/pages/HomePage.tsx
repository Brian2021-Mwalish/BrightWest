import { useEffect, useRef, useState } from 'react';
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
  ChevronDown,
} from 'lucide-react';
import { useSeo } from '@/hooks/useSeo';

/* ------------------------------------------------------------------ */
/* Data                                                                */
/* ------------------------------------------------------------------ */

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

const STATS = [
  { value: 15, suffix: '+', label: 'years of combined coordination experience' },
  { value: 400, suffix: '+', label: 'West Australian participants supported' },
  { value: 100, suffix: '%', label: 'independent, conflict-free recommendations' },
];

const STEPS = [
  {
    title: 'Have a free conversation',
    description: 'Talk with a senior coordinator about your goals, your plan and what is not working yet.',
  },
  {
    title: 'Map out your supports',
    description: 'We match you with providers and services that fit your goals, with independent advice.',
  },
  {
    title: 'Get going and keep reviewing',
    description: 'We coordinate everything behind the scenes and check in so your supports keep fitting your life.',
  },
];

const FAQS = [
  {
    q: 'What does a support coordinator do?',
    a: 'A support coordinator helps you understand your NDIS plan, find and connect with providers, and make the most of your funding so you can pursue your goals with confidence.',
  },
  {
    q: 'Can my family or carers be involved?',
    a: 'Yes. We support families, carers and guardians at every step, and we involve them as much or as little as you would like.',
  },
  {
    q: 'Are your recommendations really independent?',
    a: 'We are not affiliated with any provider group, so our recommendations are shaped only by what is right for you.',
  },
  {
    q: 'How do I get started?',
    a: 'Book a free, no-obligation conversation through our contact page or call (08) 6244 3900. We listen first, then map out how we can help.',
  },
];

/* ------------------------------------------------------------------ */
/* Motion helpers                                                      */
/* ------------------------------------------------------------------ */

function prefersReducedMotion() {
  return typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
}

/** Returns [ref, inView]. Fires once, and is immediately true for reduced-motion users. */
function useInView(threshold = 0.15) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return undefined;
    if (prefersReducedMotion() || typeof IntersectionObserver === 'undefined') {
      setInView(true);
      return undefined;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold, rootMargin: '0px 0px -8% 0px' },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [threshold]);

  return [ref, inView];
}

/** Fades and lifts its children into place the first time they scroll into view. */
function Reveal({ as: Tag = 'div', delay = 0, direction = 'up', className = '', children, ...rest }) {
  const [ref, inView] = useInView();
  const hidden =
    direction === 'left' ? '-translate-x-6' : direction === 'right' ? 'translate-x-6' : direction === 'none' ? '' : 'translate-y-6';

  return (
    <Tag
      ref={ref}
      style={{ transitionDelay: inView ? `${delay}ms` : '0ms' }}
      className={`transition-all duration-700 ease-out motion-reduce:transition-none ${
        inView ? 'translate-x-0 translate-y-0 opacity-100' : `opacity-0 ${hidden}`
      } ${className}`}
      {...rest}
    >
      {children}
    </Tag>
  );
}

/** Counts up to `value` when scrolled into view. */
function CountUp({ value, suffix = '' }) {
  const [ref, inView] = useInView(0.4);
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return undefined;
    if (prefersReducedMotion()) {
      setDisplay(value);
      return undefined;
    }
    let frame;
    const start = performance.now();
    const duration = 1400;
    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(value * eased));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, value]);

  return (
    <span ref={ref}>
      {display}
      {suffix}
    </span>
  );
}

function FaqItem({ q, a, open, onToggle, id }) {
  return (
    <div className="border-b border-slate-200 last:border-b-0">
      <h3>
        <button
          type="button"
          onClick={onToggle}
          aria-expanded={open}
          aria-controls={`${id}-panel`}
          id={`${id}-button`}
          className="flex w-full items-center justify-between gap-4 py-5 text-left text-base font-semibold text-navy-800 transition-colors duration-200 hover:text-teal-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-600"
        >
          {q}
          <ChevronDown
            aria-hidden="true"
            className={`h-5 w-5 shrink-0 text-teal-600 transition-transform duration-300 motion-reduce:transition-none ${
              open ? 'rotate-180' : ''
            }`}
          />
        </button>
      </h3>
      <div
        id={`${id}-panel`}
        role="region"
        aria-labelledby={`${id}-button`}
        className={`grid transition-all duration-300 ease-out motion-reduce:transition-none ${
          open ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
        }`}
      >
        <div className="overflow-hidden">
          <p className="pb-5 text-sm leading-relaxed text-slate-600">{a}</p>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

export function HomePage() {
  useSeo({
    title: 'Home',
    description:
      'BrightWest Case Management delivers person-centred NDIS support coordination, case management, recovery coaching and behaviour support across Western Australia.',
  });

  const [heroReady, setHeroReady] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);

  useEffect(() => {
    const id = requestAnimationFrame(() => setHeroReady(true));
    return () => cancelAnimationFrame(id);
  }, []);

  const heroItem = (delay) => ({
    style: { transitionDelay: `${delay}ms` },
    className: `transition-all duration-700 ease-out motion-reduce:transition-none ${
      heroReady ? 'translate-y-0 opacity-100' : 'translate-y-5 opacity-0'
    }`,
  });

  return (
    <>
      {/* HERO — full-width cover block with overlay */}
      <section className="relative isolate overflow-hidden bg-navy-800 text-white">
        <img
          src="https://images.pexels.com/photos/8415506/pexels-photo-8415506.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
          alt="A support coordinator helping a man in a wheelchair outdoors"
          width={940}
          height={650}
          fetchpriority="high"
          decoding="async"
          className={`absolute inset-0 -z-20 h-full w-full object-cover object-center transition-transform duration-[2500ms] ease-out motion-reduce:transition-none ${
            heroReady ? 'scale-100' : 'scale-110'
          }`}
        />
        {/* Solid overlay keeps text readable on any photo */}
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-navy-800/80" />

        <div className="container-page grid gap-10 py-24 sm:py-28 lg:grid-cols-[1.2fr_1fr] lg:items-center lg:py-36">
          <div>
            <p {...heroItem(0)} className={`eyebrow text-teal-400 ${heroItem(0).className}`}>
              Registered NDIS Provider · Western Australia
            </p>
            <h1
              {...heroItem(120)}
              className={`mt-3 max-w-2xl text-4xl font-bold leading-[1.15] tracking-tight sm:text-5xl lg:text-6xl ${heroItem(120).className}`}
            >
              Support that starts with <span className="text-teal-400">you</span>, not the system.
            </h1>
            <p {...heroItem(240)} className={`mt-5 max-w-xl text-lg leading-relaxed text-slate-100 ${heroItem(240).className}`}>
              BrightWest Case Management helps NDIS participants and their families understand, navigate and get the
              most from their plans — through person-centred coordination, case management and specialist support.
            </p>
            <div {...heroItem(360)} className={`mt-8 flex flex-wrap gap-3 ${heroItem(360).className}`}>
              <Link
                to="/contact"
                className="btn-primary transition-transform duration-200 hover:-translate-y-0.5 active:translate-y-0"
              >
                Book a free conversation <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
              <Link
                to="/services"
                className="btn-secondary transition-transform duration-200 hover:-translate-y-0.5 active:translate-y-0"
              >
                Explore our services
              </Link>
            </div>
            <p {...heroItem(480)} className={`mt-6 inline-flex items-center gap-2 text-sm text-slate-200 ${heroItem(480).className}`}>
              <Phone className="h-4 w-4 text-teal-400" aria-hidden="true" />
              Talk to a coordinator:{' '}
              <a
                href="tel:+61862443900"
                className="font-semibold text-white underline underline-offset-4 transition-colors duration-200 hover:text-teal-400"
              >
                (08) 6244 3900
              </a>
            </p>
          </div>
        </div>
      </section>

      {/* TRUST BAR — stats as a WordPress "columns" block */}
      <section aria-label="BrightWest at a glance" className="border-b border-slate-200 bg-white">
        <dl className="container-page grid gap-8 py-10 text-center sm:grid-cols-3">
          {STATS.map((stat, i) => (
            <Reveal key={stat.label} delay={i * 120}>
              <dt className="text-4xl font-bold text-teal-600">
                <CountUp value={stat.value} suffix={stat.suffix} />
              </dt>
              <dd className="mt-1 text-sm text-slate-600">{stat.label}</dd>
            </Reveal>
          ))}
        </dl>
      </section>

      {/* WHO WE ARE — media & text block */}
      <section aria-labelledby="intro-heading" className="container-page grid items-center gap-12 py-16 sm:py-24 lg:grid-cols-2">
        <Reveal direction="left">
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
            {POINTS.map((point, i) => (
              <Reveal as="li" key={point} delay={150 + i * 90} className="flex items-start gap-3 text-sm leading-relaxed text-slate-700">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-teal-600" aria-hidden="true" />
                {point}
              </Reveal>
            ))}
          </ul>
          <Link
            to="/about"
            className="group mt-7 inline-flex items-center gap-1.5 text-sm font-bold text-navy-700 underline-offset-4 hover:underline"
          >
            Learn more about us{' '}
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
          </Link>
        </Reveal>

        <Reveal direction="right" delay={150} className="grid grid-cols-2 gap-4">
          <div className="overflow-hidden rounded-xl">
            <img
              src="https://images.pexels.com/photos/7699083/pexels-photo-7699083.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
              alt="A support worker assisting a man with an electric wheelchair outdoors"
              width={470}
              height={320}
              loading="lazy"
              decoding="async"
              className="h-64 w-full object-cover transition-transform duration-700 ease-out hover:scale-105 motion-reduce:transition-none sm:h-80"
            />
          </div>
          <div className="mt-8 overflow-hidden rounded-xl">
            <img
              src="https://images.pexels.com/photos/7446785/pexels-photo-7446785.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
              alt="Two people communicating with sign language indoors"
              width={470}
              height={320}
              loading="lazy"
              decoding="async"
              className="h-64 w-full object-cover transition-transform duration-700 ease-out hover:scale-105 motion-reduce:transition-none sm:h-80"
            />
          </div>
        </Reveal>
      </section>

      {/* SERVICES — 4-column icon cards */}
      <section aria-labelledby="services-heading" className="bg-navy-50 py-16 sm:py-24">
        <div className="container-page">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="eyebrow">What we do</p>
            <h2 id="services-heading" className="section-title mt-2">
              Services built around your NDIS plan
            </h2>
            <p className="mt-4 leading-relaxed text-slate-600">
              From complex specialist coordination to day-to-day case management, our team supports you across every
              part of your plan.
            </p>
          </Reveal>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {KEY_SERVICES.map(({ icon: Icon, title, description }, i) => (
              <Reveal as="article" key={title} delay={i * 100} className="h-full">
                <div className="card group flex h-full flex-col p-6 transition-all duration-300 ease-out hover:-translate-y-1.5 hover:shadow-lg motion-reduce:transform-none">
                  <span className="flex h-12 w-12 items-center justify-center rounded-lg bg-teal-50 text-teal-600 transition-colors duration-300 group-hover:bg-teal-600 group-hover:text-white">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 text-base font-bold text-navy-800">{title}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">{description}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-10 text-center" delay={200}>
            <Link to="/services" className="btn-primary transition-transform duration-200 hover:-translate-y-0.5">
              View all services <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* WHY BRIGHTWEST — media & text, reversed */}
      <section aria-labelledby="difference-heading" className="container-page grid items-center gap-12 py-16 sm:py-24 lg:grid-cols-2">
        <Reveal direction="left" className="order-2 lg:order-1">
          <div className="overflow-hidden rounded-xl">
            <img
              src="https://images.pexels.com/photos/18429308/pexels-photo-18429308.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
              alt="A coordinator and participants talking together around a table"
              width={940}
              height={650}
              loading="lazy"
              decoding="async"
              className="h-72 w-full object-cover transition-transform duration-700 ease-out hover:scale-105 motion-reduce:transition-none sm:h-96"
            />
          </div>
        </Reveal>
        <Reveal direction="right" delay={120} className="order-1 lg:order-2">
          <p className="eyebrow">Why families choose BrightWest</p>
          <h2 id="difference-heading" className="section-title mt-2">
            Experienced people, genuinely independent advice
          </h2>
          <p className="mt-5 leading-relaxed text-slate-600">
            Our coordinators and case managers come from allied health, mental health and community services
            backgrounds. We are not affiliated with any provider group, so every recommendation we make is shaped only
            by what is right for you.
          </p>
          <p className="mt-6 flex items-start gap-3 rounded-xl bg-teal-50 p-4 text-sm leading-relaxed text-slate-700">
            <Users className="mt-0.5 h-5 w-5 shrink-0 text-teal-600" aria-hidden="true" />
            Support for families, carers and guardians at every step.
          </p>
        </Reveal>
      </section>

      {/* HOW IT WORKS — a real sequence, so numbered */}
      <section aria-labelledby="process-heading" className="bg-white pb-16 sm:pb-24">
        <div className="container-page">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="eyebrow">How it works</p>
            <h2 id="process-heading" className="section-title mt-2">
              Getting started takes three steps
            </h2>
          </Reveal>
          <ol className="mt-12 grid gap-8 md:grid-cols-3">
            {STEPS.map((step, i) => (
              <Reveal as="li" key={step.title} delay={i * 130} className="relative text-center">
                <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-navy-800 text-xl font-bold text-white transition-colors duration-300 hover:bg-teal-600">
                  {i + 1}
                </span>
                <h3 className="mt-5 text-lg font-bold text-navy-800">{step.title}</h3>
                <p className="mx-auto mt-2 max-w-xs text-sm leading-relaxed text-slate-600">{step.description}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* FAQ — accordion */}
      <section aria-labelledby="faq-heading" className="bg-navy-50 py-16 sm:py-24">
        <div className="container-page max-w-3xl">
          <Reveal className="text-center">
            <p className="eyebrow">Questions</p>
            <h2 id="faq-heading" className="section-title mt-2">
              Common questions about working with us
            </h2>
          </Reveal>
          <Reveal delay={150} className="mt-10 rounded-2xl bg-white px-6 shadow-sm sm:px-8">
            {FAQS.map((item, i) => (
              <FaqItem
                key={item.q}
                id={`faq-${i}`}
                q={item.q}
                a={item.a}
                open={openFaq === i}
                onToggle={() => setOpenFaq(openFaq === i ? -1 : i)}
              />
            ))}
          </Reveal>
        </div>
      </section>

      {/* CTA BAND */}
      <section className="container-page py-16 sm:py-24">
        <Reveal className="rounded-2xl bg-navy-800 px-6 py-12 text-center text-white sm:px-12">
          <ShieldCheck className="mx-auto h-10 w-10 text-teal-400" aria-hidden="true" />
          <h2 className="mt-4 text-2xl font-bold sm:text-3xl">Ready to get the right supports in place?</h2>
          <p className="mx-auto mt-3 max-w-2xl leading-relaxed text-slate-200">
            A free, no-obligation conversation with one of our senior coordinators. We will listen first, then map out
            how we can help.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Link to="/contact" className="btn-primary transition-transform duration-200 hover:-translate-y-0.5">
              Contact us today <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <a href="tel:+61862443900" className="btn-secondary transition-transform duration-200 hover:-translate-y-0.5">
              <Phone className="h-4 w-4" aria-hidden="true" /> (08) 6244 3900
            </a>
          </div>
        </Reveal>
      </section>
    </>
  );
}