import { Mail, Phone, MapPin, Clock } from 'lucide-react';
import { PageHeader } from '@/components/PageHeader';
import { EnquiryForm } from '@/components/EnquiryForm';
import { useSeo } from '@/hooks/useSeo';

interface ContactLine {
  label: string;
  href?: string;
}

const DETAILS: { icon: typeof Phone; title: string; lines: ContactLine[] }[] = [
  {
    icon: Phone,
    title: 'Phone',
    lines: [
      { label: '(08) 6244 3900', href: 'tel:+61862443900' },
      { label: '1300 794 220 (free call, regional WA)', href: 'tel:1300794220' },
    ],
  },
  {
    icon: Mail,
    title: 'Email',
    lines: [
      { label: 'admin@brightwest.com.au', href: 'mailto:admin@brightwest.com.au' },
      { label: 'referrals@brightwest.com.au', href: 'mailto:referrals@brightwest.com.au' },
    ],
  },
  {
    icon: MapPin,
    title: 'Office',
    lines: [
      { label: 'Level 2, 229 Commonwealth Avenue' },
      { label: 'West Leederville WA 6007' },
    ],
  },
  {
    icon: Clock,
    title: 'Opening hours',
    lines: [
      { label: 'Monday – Friday, 8:30am – 4:30pm (AWST)' },
      { label: 'After-hours for urgent participant matters' },
    ],
  },
];

export function ContactPage() {
  useSeo({
    title: 'Contact Us',
    description:
      'Contact BrightWest Case Management in West Leederville WA. Phone, email, enquiry form and location map for NDIS support coordination enquiries.',
  });

  return (
    <>
      <PageHeader
        eyebrow="Contact us"
        title="Let’s start the conversation"
        lead="Call, email or send the form below. A real person from our Perth team will get back to you — usually within one business day."
        image="https://images.pexels.com/photos/7345463/pexels-photo-7345463.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
        imageAlt="A BrightWest coordinator listening to a person during a conversation"
      />

      <section className="container-page grid items-start gap-12 py-14 sm:py-16 lg:grid-cols-[1fr_1.2fr]">
        <div>
          <h2 className="text-2xl font-bold text-navy-800">Get in touch</h2>
          <p className="mt-3 leading-relaxed text-slate-600">
            Whether you are a participant, family member, carer, support coordinator or health professional, we are
            happy to talk through your situation — free and without obligation.
          </p>
          <dl className="mt-8 grid gap-6 sm:grid-cols-2">
            {DETAILS.map(({ icon: Icon, title, lines }) => (
              <div key={title} className="card p-5">
                <dt className="flex items-center gap-2 text-sm font-bold uppercase tracking-wide text-navy-800">
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-teal-50 text-teal-600">
                    <Icon className="h-5 w-5" />
                  </span>
                  {title}
                </dt>
                <dd className="mt-3 space-y-1 text-sm text-slate-600">
                  {lines.map((line) =>
                    line.href ? (
                      <a
                        key={line.label}
                        href={line.href}
                        className="block font-semibold text-navy-700 underline-offset-4 hover:underline"
                      >
                        {line.label}
                      </a>
                    ) : (
                      <p key={line.label}>{line.label}</p>
                    )
                  )}
                </dd>
              </div>
            ))}
          </dl>

          <div className="mt-8 overflow-hidden rounded-xl border border-slate-200">
            <iframe
              title="Map showing the BrightWest Case Management office in West Leederville, Western Australia"
              src="https://www.google.com/maps?q=West+Leederville+WA+6007&output=embed"
              width="100%"
              height="320"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
              className="block w-full border-0"
            />
            <div className="flex items-center justify-between gap-4 bg-white px-4 py-3 text-sm">
              <p className="text-slate-600">Level 2, 229 Commonwealth Avenue, West Leederville WA 6007</p>
              <a
                href="https://www.google.com/maps/search/?api=1&query=West+Leederville+WA+6007"
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 font-bold text-navy-700 underline-offset-4 hover:underline"
              >
                Directions
              </a>
            </div>
          </div>
        </div>

        <div className="card p-6 sm:p-8">
          <h2 className="text-2xl font-bold text-navy-800">Send us a message</h2>
          <p className="mt-1 mb-6 text-sm text-slate-600">Fields marked * are required.</p>
          <EnquiryForm
            subjectOptions={[
              'General enquiry',
              'Make a referral',
              'Support Coordination',
              'Specialist Support Coordination',
              'Recovery Coaching',
              'Case Management',
              'Behaviour Support',
              'Feedback or complaint',
            ]}
            sentMessage="Your message has been received. A member of our Perth team will reply within one business day. If your matter is urgent, please call (08) 6244 3900."
          />
        </div>
      </section>
    </>
  );
}
