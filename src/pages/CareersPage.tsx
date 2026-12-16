import { useState } from 'react';
import { MapPin, Clock, Briefcase, ArrowRight } from 'lucide-react';
import { PageHeader } from '@/components/PageHeader';
import { EnquiryForm } from '@/components/EnquiryForm';
import { useSeo } from '@/hooks/useSeo';

interface Role {
  id: string;
  title: string;
  type: string;
  location: string;
  summary: string;
  responsibilities: string[];
  requirements: string[];
}

const ROLES: Role[] = [
  {
    id: 'specialist-support-coordinator',
    title: 'Specialist Support Coordinator',
    type: 'Full time · Permanent',
    location: 'Perth, WA (hybrid)',
    summary:
      'Manage a portfolio of participants with complex needs, designing support arrangements that hold together across health, housing and community systems.',
    responsibilities: [
      'Carry a complex-needs portfolio with specialist coordination funding',
      'Build and maintain strong relationships with clinical and community providers',
      'Draft clear, evidence-based reports for the NDIA and plan reviews',
      'Identify and respond early to risks of support breakdown',
      'Mentor coordination staff and contribute to practice development',
    ],
    requirements: [
      'Degree-level qualification in social work, psychology, allied health or equivalent',
      'Demonstrated experience with complex participants and multiple systems',
      'Sound knowledge of the NDIS Act, Rules and pricing arrangements',
      'Current WA driver’s licence and NDIS Worker Screening Check (or eligibility)',
    ],
  },
  {
    id: 'support-coordinator',
    title: 'Support Coordinator',
    type: 'Full time / Part time · Permanent',
    location: 'Perth, WA (hybrid)',
    summary:
      'Help participants understand and implement their plans, connect with the right providers, and build skills for greater independence.',
    responsibilities: [
      'Work with participants to clarify goals and priorities',
      'Research, recommend and connect appropriate supports',
      'Monitor plan utilisation and prepare for plan reviews',
      'Keep clear, accurate and timely records in our CRM',
      'Advocate for participants with providers and services',
    ],
    requirements: [
      'Certificate IV or Diploma in disability, community services or related field',
      'Experience in disability, mental health or community services',
      'Warm, professional communication and strong organisational skills',
      'Current WA driver’s licence and NDIS Worker Screening Check (or eligibility)',
    ],
  },
  {
    id: 'recovery-coach',
    title: 'Recovery Coach (Psychosocial)',
    type: 'Part time / Full time · Flexible',
    location: 'Perth, WA (community-based)',
    summary:
      'Support participants with psychosocial disability to own and drive their recovery, coordinating mental health and community supports around their goals.',
    responsibilities: [
      'Build genuine, long-term coaching relationships with participants',
      'Coordinate clinical, psychosocial and community supports',
      'Support participants through transitions, setbacks and hospital discharges',
      'Contribute lived or professional insight into practice development',
    ],
    requirements: [
      'Certificate IV in mental health or peer work, or equivalent lived-experience pathway',
      'Experience in psychosocial support or recovery-oriented practice',
      'Genuine respect for the expertise of lived experience',
      'Current WA driver’s licence and NDIS Worker Screening Check (or eligibility)',
    ],
  },
  {
    id: 'behaviour-support-practitioner',
    title: 'Behaviour Support Practitioner',
    type: 'Full time · Permanent',
    location: 'Perth, WA (hybrid)',
    summary:
      'Undertake functional behaviour assessments and develop evidence-based, person-centred positive behaviour support plans.',
    responsibilities: [
      'Conduct functional assessments in participant environments',
      'Develop and monitor positive behaviour support plans',
      'Train and coach families and support teams in plan implementation',
      'Work towards reduction and elimination of restrictive practices',
    ],
    requirements: [
      'Qualification in psychology, behaviour science, OT or speech pathology',
      'Experience in positive behaviour support within disability settings',
      'Eligibility for NDIS Commission behaviour support suitability (or willingness to obtain)',
      'Current WA driver’s licence and NDIS Worker Screening Check (or eligibility)',
    ],
  },
];

export function CareersPage() {
  useSeo({
    title: 'Careers',
    description:
      'Join BrightWest Case Management. Current openings for support coordinators, recovery coaches and behaviour support practitioners in Western Australia.',
  });

  const [openRoleId, setOpenRoleId] = useState<string>(ROLES[0].id);

  return (
    <>
      <PageHeader
        eyebrow="Careers at BrightWest"
        title="Do work that matters, with people who care"
        lead="We are always looking for skilled, values-driven practitioners. Alongside current openings, we welcome expressions of interest at any time."
        image="https://images.pexels.com/photos/18429308/pexels-photo-18429308.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
        imageAlt="A team of support staff talking together around a table"
        darkText
      />

      <section aria-labelledby="positions-heading" className="container-page py-14 sm:py-16">
        <h2 id="positions-heading" className="text-2xl font-bold text-navy-800">Current opportunities</h2>
        <p className="mt-2 max-w-3xl text-slate-600">
          Click a position to read the full description. When you’re ready, apply below — attach your résumé and a short
          cover letter telling us why this work matters to you.
        </p>

        <div className="mt-8 space-y-4">
          {ROLES.map((role) => {
            const open = openRoleId === role.id;
            return (
              <article key={role.id} className="card overflow-hidden">
                <button
                  type="button"
                  aria-expanded={open}
                  aria-controls={`role-${role.id}`}
                  onClick={() => setOpenRoleId(open ? '' : role.id)}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left transition-colors duration-200 hover:bg-navy-50"
                >
                  <div>
                    <h3 className="text-lg font-bold text-navy-800">{role.title}</h3>
                    <p className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-slate-600">
                      <span className="inline-flex items-center gap-1">
                        <Briefcase className="h-4 w-4 text-teal-600" /> {role.type}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="h-4 w-4 text-teal-600" /> {role.location}
                      </span>
                    </p>
                  </div>
                  <span className="text-sm font-bold text-teal-700">{open ? 'Close −' : 'View +'}</span>
                </button>
                {open && (
                  <div id={`role-${role.id}`} className="border-t border-slate-100 bg-white px-6 py-6">
                    <p className="leading-relaxed text-slate-600">{role.summary}</p>
                    <div className="mt-6 grid gap-8 md:grid-cols-2">
                      <div>
                        <h4 className="text-sm font-bold uppercase tracking-wide text-navy-800">What you’ll do</h4>
                        <ul className="mt-3 space-y-2 text-sm text-slate-700">
                          {role.responsibilities.map((item) => (
                            <li key={item} className="flex items-start gap-2">
                              <span aria-hidden="true" className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-600" />
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <h4 className="text-sm font-bold uppercase tracking-wide text-navy-800">What you’ll bring</h4>
                        <ul className="mt-3 space-y-2 text-sm text-slate-700">
                          {role.requirements.map((item) => (
                            <li key={item} className="flex items-start gap-2">
                              <span aria-hidden="true" className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-600" />
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                    <a href="#apply" className="btn-primary mt-8">
                      Apply for this role <ArrowRight className="h-4 w-4" />
                    </a>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </section>

      <section id="apply" aria-labelledby="apply-heading" className="scroll-mt-32 bg-navy-50 py-14 sm:py-16">
        <div className="container-page grid items-start gap-12 lg:grid-cols-2">
          <div>
            <p className="eyebrow">How to apply</p>
            <h2 id="apply-heading" className="section-title mt-2">Submit your application</h2>
            <p className="mt-4 leading-relaxed text-slate-600">
              Applications are reviewed by our practice leads, not a recruitment middleman. Shortlisted candidates are
              contacted within two weeks, and every applicant receives a response.
            </p>
            <ul className="mt-6 space-y-3 text-sm text-slate-700">
              {[
                'Attach your résumé and a brief cover letter',
                'Tell us which role you’re applying for',
                'We value lived experience — tell us your story',
                'Questions first? Call +61 420 340 127 for a confidential chat',
              ].map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-teal-600" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="card p-6 sm:p-8">
            <h3 className="text-xl font-bold text-navy-800">Application form</h3>
            <p className="mt-1 mb-6 text-sm text-slate-600">Fields marked * are required.</p>
            <EnquiryForm
              subjectOptions={ROLES.map((r) => r.title).concat('General expression of interest')}
              submitLabel="Submit application"
              sentMessage="Your application has been received. Our practice team will be in touch within two weeks — and sooner if the fit is right."
              attachFile
              fileLabel="Résumé / cover letter (optional)"
            />
          </div>
        </div>
      </section>
    </>
  );
}
