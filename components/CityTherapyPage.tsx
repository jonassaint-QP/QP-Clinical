import Head from 'next/head';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { ClinicalShell } from './ClinicalShell';

// Layout for the statewide location page (/queer-therapy-pennsylvania). The practice is
// online only, so this page is about reaching people anywhere in PA, never a local office.
// No street address anywhere (the compliance audit checks for one).

export interface CityFaq {
  question: string;
  answer: string;
  link?: { href: string; label: string };
}

interface CityTherapyPageProps {
  title: string;
  description: string;
  eyebrow: string;
  heading: string;
  intro: ReactNode;
  areaHeading: string;
  areaText: ReactNode;
  insuranceText: ReactNode;
  extraReasons?: { title: string; body: ReactNode }[];
  faqs: CityFaq[];
}

export const linkClass = 'font-semibold text-[#D3B127] hover:underline';

const sharedReasons: { title: string; body: ReactNode }[] = [
  {
    title: 'Being Queer Takes a Lot of Energy',
    body: 'Coming out, not coming out, deciding who is safe at work or at home. That kind of watching wears you down. You can put it down here.',
  },
  {
    title: 'ADHD, Autism & Burnout',
    body: 'If your brain works differently and you are tired of acting fine, we build support that fits how you actually think, instead of trying to fix you.',
  },
  {
    title: 'Couples & Relationships',
    body: 'For queer couples and polyamorous relationships, especially when one partner has ADHD or autism. We slow things down and find what is under the fights.',
  },
  {
    title: 'Substance Use, at Any Stage',
    body: 'Still using, thinking about quitting, or in recovery. Chemsex too. You do not have to be sober to work with me. I just ask that you come to session sober.',
  },
  {
    title: 'Gender',
    body: 'Room to explore your gender at your own pace, plus letters and support for transition, with no proving yourself.',
  },
  {
    title: 'Preteens & Teens',
    body: 'Joshua has 10+ years of treatment experience, including work with teens. Parents and guardians can reach out to book for their child.',
  },
];

// Answers that are the same in every city; each page adds its own questions first.
const sharedFaqs: CityFaq[] = [
  {
    question: 'How much does it cost without insurance?',
    answer:
      'The first session is a 60-minute intake: $225 for individual therapy or $250 for couples and relationship therapy. Individual sessions are $150 and couples sessions are $200, each 55 minutes. A sliding scale is available. Just ask when you reach out.',
  },
  {
    question: 'Who do you see?',
    answer:
      'Queer preteens, teens, and adults, and couples, including polyamorous relationships. Many clients are neurodivergent, and many are working on substance use.',
  },
  {
    question: 'How soon will I hear back?',
    answer: 'You will hear back within 7 business days of reaching out.',
  },
];

export function CityTherapyPage({
  title,
  description,
  eyebrow,
  heading,
  intro,
  areaHeading,
  areaText,
  insuranceText,
  extraReasons = [],
  faqs: cityFaqs,
}: CityTherapyPageProps) {
  const faqs = [...cityFaqs, ...sharedFaqs];
  const reasons = [...sharedReasons, ...extraReasons];
  const faqJsonLd = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: { '@type': 'Answer', text: faq.answer },
    })),
  }).replace(/</g, '\\u003c');

  return (
    <ClinicalShell title={title} description={description}>
      <Head>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqJsonLd }} />
      </Head>
      <div className="mx-auto max-w-5xl px-4 py-16 sm:py-20">
        <header className="mb-12 border-l-4 border-[#D3B127] bg-[#0A1D08] p-6 sm:p-8">
          <p className="mb-3 text-xs font-bold uppercase text-[#D3B127]">{eyebrow}</p>
          <h1 className="mb-5 text-3xl font-extrabold tracking-normal text-[#CBB26A] sm:text-4xl">{heading}</h1>
          <div className="max-w-3xl space-y-4 text-lg leading-relaxed text-[#C0BFBC]">{intro}</div>
        </header>

        <h2 className="mb-6 text-2xl font-bold text-[#CBB26A]">What Brings People Here</h2>
        <div className="grid gap-6 md:grid-cols-2">
          {reasons.map((reason) => (
            <section key={reason.title} className="somatic-card">
              <h3 className="mb-3 text-xl font-bold text-[#CBB26A]">{reason.title}</h3>
              <div className="text-sm leading-relaxed text-[#C0BFBC]">{reason.body}</div>
            </section>
          ))}
        </div>

        <section className="mt-12 border border-[#3E6830] bg-[#153009] p-6 sm:p-8">
          <h2 className="mb-4 text-2xl font-bold text-[#CBB26A]">{areaHeading}</h2>
          <div className="text-sm leading-relaxed text-[#C0BFBC]">{areaText}</div>
        </section>

        <section className="mt-12 grid gap-6 md:grid-cols-2">
          <div className="border border-[#3E6830] bg-[#0A1D08] p-6">
            <h2 className="mb-3 text-xl font-bold text-[#CBB26A]">Using Your Insurance</h2>
            <div className="space-y-3 text-sm leading-relaxed text-[#C0BFBC]">{insuranceText}</div>
          </div>
          <div className="border border-[#3E6830] bg-[#0A1D08] p-6">
            <h2 className="mb-3 text-xl font-bold text-[#CBB26A]">Who You&apos;ll Work With</h2>
            <p className="text-sm leading-relaxed text-[#C0BFBC]">
              Joshua Jonassaint, LCSW, has 10+ years of treatment experience in a wide array of settings. Read more on
              the{' '}
              <Link href="/philosophy" className={linkClass}>
                About page
              </Link>{' '}
              or see{' '}
              <Link href="/services" className={linkClass}>
                all services and rates
              </Link>
              .
            </p>
          </div>
        </section>

        <section className="mt-12">
          <h2 className="mb-6 text-2xl font-bold text-[#CBB26A]">Common Questions</h2>
          <div className="space-y-4">
            {faqs.map((faq) => (
              <div key={faq.question} className="border border-[#3E6830] bg-[#0A1D08] p-5">
                <h3 className="mb-2 font-bold text-[#CBB26A]">{faq.question}</h3>
                <p className="text-sm leading-relaxed text-[#C0BFBC]">{faq.answer}</p>
                {faq.link ? (
                  <Link href={faq.link.href} className={`mt-3 inline-block text-sm ${linkClass}`}>
                    {faq.link.label}
                  </Link>
                ) : null}
              </div>
            ))}
          </div>
        </section>

        <aside className="mt-12 border-t border-[#3E6830] pt-10 text-center">
          <p className="mb-6 text-sm text-[#C0BFBC]">
            Hard cap of 7 specialist slots across Pennsylvania. You will hear back within 7 business days of reaching out.
          </p>
          <a href="/#therapy-notes-widget" className="btn-somatic-primary">
            Book Your First Session
          </a>
        </aside>
      </div>
    </ClinicalShell>
  );
}
