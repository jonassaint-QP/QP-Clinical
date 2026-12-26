import Head from 'next/head';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { ClinicalShell } from './ClinicalShell';
import { DoubleOutsiderNote } from './DoubleOutsiderNote';

// One page per in-network plan (Aetna, Highmark, Curative). Each page answers the search
// "LGBTQ+ therapist that takes <plan> in Pennsylvania" with what that plan's members
// need to know. Only add a plan here once the practice is actually in-network with it.

export interface InsuranceFaq {
  question: string;
  answer: string;
}

interface InsurancePlanPageProps {
  planName: string;
  title: string;
  description: string;
  heading: string;
  intro: ReactNode;
  planNotes: { title: string; body: ReactNode }[];
  // Longer sections that only apply to this plan, so each plan page says something the other doesn't.
  planSections?: { title: string; body: ReactNode }[];
  faqs: InsuranceFaq[];
}

const sessions = [
  { name: 'First session (individual intake)', length: '60 minutes', selfPay: '$225' },
  { name: 'First session (couples or relationship intake)', length: '60 minutes', selfPay: '$250' },
  { name: 'Individual therapy', length: '55 minutes', selfPay: '$150' },
  { name: 'Couples or relationship therapy', length: '55 minutes', selfPay: '$200' },
];

const linkClass = 'font-semibold text-[#D3B127] hover:underline';

// Shared answers that apply to every plan page; they also go into the page's FAQ data.
const sharedFaqs: InsuranceFaq[] = [
  {
    question: 'What is Thrizer?',
    answer:
      'Thrizer is a payment service for therapy with out-of-network benefits. It sends the claim to your insurance for you. You pay your share at the session instead of the full rate, and Thrizer collects the rest from your insurance.',
  },
];

export function InsurancePlanPage({
  planName,
  title,
  description,
  heading,
  intro,
  planNotes,
  planSections = [],
  faqs: planFaqs,
}: InsurancePlanPageProps) {
  const faqs = [...planFaqs, ...sharedFaqs];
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
          <p className="mb-3 text-xs font-bold uppercase text-[#D3B127]">In-network with {planName} • Pennsylvania • Telehealth</p>
          <h1 className="mb-5 text-3xl font-extrabold tracking-normal text-[#CBB26A] sm:text-4xl">{heading}</h1>
          <div className="max-w-3xl space-y-4 text-lg leading-relaxed text-[#C0BFBC]">{intro}</div>
          <DoubleOutsiderNote className="mt-4 max-w-3xl" />
        </header>

        <section className="mb-12">
          <h2 className="mb-6 text-2xl font-bold text-[#CBB26A]">What You Can Use Your {planName} Plan For</h2>
          <div className="grid gap-6 sm:grid-cols-2">
            {sessions.map((session) => (
              <div key={session.name} className="somatic-card">
                <h3 className="mb-2 text-lg font-bold text-[#CBB26A]">{session.name}</h3>
                <p className="text-sm text-[#C0BFBC]">{session.length}, online</p>
              </div>
            ))}
          </div>
          <p className="mt-6 text-sm leading-relaxed text-[#C0BFBC]">
            What you pay depends on your plan. It might be a copay, a share of the cost, or the full rate until you meet your
            deductible. Many plans only cover couples sessions when the work is tied to one partner&apos;s diagnosis. We&apos;ll
            talk this through with you before you start, so there are no surprise bills.
          </p>
        </section>

        <section className="mb-12 grid gap-6 md:grid-cols-2">
          {planNotes.map((note) => (
            <div key={note.title} className="border border-[#3E6830] bg-[#153009] p-6">
              <h2 className="mb-3 text-xl font-bold text-[#CBB26A]">{note.title}</h2>
              <div className="space-y-3 text-sm leading-relaxed text-[#C0BFBC]">{note.body}</div>
            </div>
          ))}
        </section>

        {planSections.map((section) => (
          <section key={section.title} className="mb-12 border border-[#3E6830] bg-[#153009] p-6 sm:p-8">
            <h2 className="mb-4 text-2xl font-bold text-[#CBB26A]">{section.title}</h2>
            <div className="space-y-4 text-sm leading-relaxed text-[#C0BFBC]">{section.body}</div>
          </section>
        ))}

        <section className="mb-12 border border-[#3E6830] bg-[#0A1D08] p-6 sm:p-8">
          <h2 className="mb-4 text-2xl font-bold text-[#CBB26A]">How Starting Therapy With {planName} Works</h2>
          <ol className="list-decimal space-y-2 pl-6 text-sm leading-relaxed text-[#C0BFBC]">
            <li>Request your first session through the secure booking portal and add your {planName} member ID.</li>
            <li>You&apos;ll hear back within 7 business days. We check that you&apos;re in Pennsylvania and that we&apos;re a good fit.</li>
            <li>We go over what your plan covers and what you&apos;ll owe, so there are no surprise bills.</li>
            <li>Your first session is a 60-minute intake by video. After that, sessions are 55 minutes.</li>
          </ol>
        </section>

        <section className="mb-12 border border-[#3E6830] bg-[#153009] p-6 sm:p-8">
          <h2 className="mb-4 text-2xl font-bold text-[#CBB26A]">Insurance Needs a Diagnosis. Being Queer Isn&apos;t One.</h2>
          <div className="space-y-4 text-sm leading-relaxed text-[#C0BFBC]">
            <p>
              To pay for therapy, {planName} (like every insurance company) needs a mental health diagnosis on each claim,
              such as anxiety, depression, ADHD, or trauma. Your sexual orientation and gender identity are never the
              diagnosis.
            </p>
            <p>
              We talk about the diagnosis with you openly, so you know exactly what goes on your claims. If you&apos;d
              rather nothing goes to your insurance at all, you can pay yourself instead (see below).
            </p>
          </div>
        </section>

        <section className="mb-12 border border-[#3E6830] bg-[#0A1D08] p-6 sm:p-8">
          <h2 className="mb-4 text-2xl font-bold text-[#CBB26A]">Questions to Ask {planName} Before You Start</h2>
          <p className="mb-4 text-sm text-[#C0BFBC]">Call the member number on the back of your card and ask:</p>
          <ul className="list-disc space-y-2 pl-6 text-sm leading-relaxed text-[#C0BFBC]">
            <li>Is Joshua Jonassaint, LCSW, in-network for my plan?</li>
            <li>What is my copay or share of the cost for outpatient mental health visits?</li>
            <li>Do I have a deductible, and how much of it have I met this year?</li>
            <li>Are telehealth (video) sessions covered the same way as in-person ones?</li>
            <li>If you want couples sessions: is family or couples therapy covered?</li>
          </ul>
        </section>

        <section className="mb-12 border border-[#3E6830] bg-[#153009] p-6 sm:p-8">
          <h2 className="mb-4 text-2xl font-bold text-[#CBB26A]">Paying Yourself or Using Out-of-Network Benefits</h2>
          <p className="mb-4 text-sm leading-relaxed text-[#C0BFBC]">
            If you&apos;d rather not use insurance, or your plan isn&apos;t one we take, these are the self-pay rates. A
            sliding scale is available. Just ask when you reach out.
          </p>
          <ul className="mb-4 space-y-1 text-sm text-[#C0BFBC]">
            {sessions.map((session) => (
              <li key={session.name}>
                {session.name}: <strong className="text-[#CBB26A]">{session.selfPay}</strong> ({session.length})
              </li>
            ))}
          </ul>
          <p className="text-sm leading-relaxed text-[#C0BFBC]">
            If your plan has out-of-network benefits (often a PPO plan), you have two ways to get money back: Thrizer, or a
            superbill. See the{' '}
            <Link href="/gfe" className={linkClass}>
              Good Faith Estimate
            </Link>{' '}
            for more on costs.
          </p>
        </section>

        <section className="mb-12 grid gap-6 md:grid-cols-2">
          <div className="border border-[#3E6830] bg-[#0A1D08] p-6">
            <h2 className="mb-3 text-xl font-bold text-[#CBB26A]">What Is Thrizer?</h2>
            <div className="space-y-3 text-sm leading-relaxed text-[#C0BFBC]">
              <p>
                Thrizer is a payment service for therapy with out-of-network benefits. It sends the claim to your insurance
                for you, so you don&apos;t fill out any forms.
              </p>
              <p>
                You pay your share when you have your session, instead of paying the full rate and waiting weeks to be paid
                back. Thrizer then collects the rest from your insurance.
              </p>
              <p>Just tell us you want to use Thrizer when you book.</p>
            </div>
          </div>
          <div className="border border-[#3E6830] bg-[#0A1D08] p-6">
            <h2 className="mb-3 text-xl font-bold text-[#CBB26A]">What Is a Superbill?</h2>
            <div className="space-y-3 text-sm leading-relaxed text-[#C0BFBC]">
              <p>
                A superbill is a detailed receipt with the codes your insurance needs. You pay the full rate, then Queer
                Pathways sends the superbill to your insurance for you.
              </p>
              <p>If your plan has out-of-network benefits, your insurance pays you back its share.</p>
            </div>
          </div>
        </section>

        <section className="mb-12 border border-[#3E6830] bg-[#0A1D08] p-6 sm:p-8">
          <h2 className="mb-4 text-2xl font-bold text-[#CBB26A]">Who You&apos;ll Work With</h2>
          <p className="text-sm leading-relaxed text-[#C0BFBC]">
            Joshua Jonassaint, LCSW (Pennsylvania license CW023073), works with queer preteens, teens, adults, and couples, including people
            with ADHD or autism, people working on substance use, and people in kink, leather, or open relationships. Read
            more on the{' '}
            <Link href="/philosophy" className={linkClass}>
              About page
            </Link>
            , see{' '}
            <Link href="/services" className={linkClass}>
              all services
            </Link>
            , or read{' '}
            <Link href="/gay-mens-therapy-pennsylvania" className={linkClass}>
              therapy for gay, bi and queer men
            </Link>
            .
          </p>
        </section>

        <section className="mb-12">
          <h2 className="mb-6 text-2xl font-bold text-[#CBB26A]">Common Questions</h2>
          <div className="space-y-4">
            {faqs.map((faq) => (
              <div key={faq.question} className="border border-[#3E6830] bg-[#0A1D08] p-5">
                <h3 className="mb-2 font-bold text-[#CBB26A]">{faq.question}</h3>
                <p className="text-sm leading-relaxed text-[#C0BFBC]">{faq.answer}</p>
              </div>
            ))}
          </div>
        </section>

        <aside className="border-t border-[#3E6830] pt-10 text-center">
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
