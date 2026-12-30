// pages/index.tsx
import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import type { GetStaticProps } from 'next';
import { ClinicalShell } from '../components/ClinicalShell';
import { contactLinks, contactNote, homeFaqs } from '../lib/faqs';
import { isLive } from '../lib/blog';
import { kinkFormsDate } from '../lib/kink-forms';

export default function LandingPage({ showKinkForms }: { showKinkForms: boolean }) {
  const scrollToBookingWidget = () => {
    const widgetElement = document.getElementById('therapy-notes-widget');
    if (widgetElement) {
      widgetElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <ClinicalShell
      title="Queer & Gay-Affirming Therapist in Pennsylvania | Telehealth | Queer Pathways"
      description="Affirming online therapy for gay, bi, trans, and queer preteens, teens, and adults anywhere in Pennsylvania. Individual and couples therapy with Joshua Jonassaint, LCSW."
    >
        <div className="mx-auto max-w-5xl px-4 py-16 text-center">
          <div className="mb-6 flex justify-center">
            <Image
              src="/images/217059319_padded_logo.png"
              alt="Queer Pathways Gold Centaur Archer Logo"
              width={160}
              height={160}
              className="h-32 w-auto object-contain"
              priority
            />
          </div>
          <p className="mb-3 text-xs font-bold uppercase tracking-wide text-[#D3B127]">
            Therapy for Double Outsiders
          </p>
          <h1 className="mb-6 text-4xl font-extrabold tracking-tight text-[#CBB26A] sm:text-5xl">
            Queer &amp; Gay-Affirming Therapy Across Pennsylvania
          </h1>
          <p className="mb-8 text-xl leading-relaxed text-[#CCDEE0]">
            Being a Double Outsider means being queer and neurodivergent in a world built for neither. You&apos;re too loud for the boardroom, but too buttoned up for the protest.{' '}
            <Link href="/double-outsider" className="text-[#D3B127] underline hover:text-[#CBB26A]">
              More about Double Outsiders
            </Link>
          </p>

          <div className="mb-5 flex justify-center">
            <Link href="/philosophy#about" aria-label="About Joshua Jonassaint, LCSW">
              <Image
                src="/images/joshua-jonassaint-headshot.jpg"
                alt="Joshua Jonassaint, LCSW, smiling in a tan suit on a balcony above a crowded Pride march with rainbow flags"
                width={703}
                height={812}
                sizes="176px"
                className="h-auto w-44 border-2 border-[#CBB26A]"
              />
            </Link>
          </div>

          <div className="mb-8 inline-block border border-[#3E6830] bg-[#0A1D08] px-4 py-2.5 text-xs tracking-wide text-[#CBB26A]">
            Joshua Jonassaint, LCSW • Pennsylvania License CW023073
          </div>

          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <button
              onClick={scrollToBookingWidget}
              className="inline-block border-0 bg-[#D3B127] px-8 py-4 text-lg font-bold text-[#020501] shadow-lg transition-all duration-200 hover:bg-[#CBB26A] hover:shadow-[0_0_16px_rgba(203,178,106,0.4)]"
            >
              Book Your First Session
            </button>
            <Link
              href="/blog/nothing-here-is-broken-only-unmapped"
              className="inline-block border-2 border-[#D3B127] bg-transparent px-8 py-4 text-lg font-bold text-[#D3B127] shadow-lg transition-all duration-200 hover:bg-[#153009] hover:shadow-[0_0_16px_rgba(203,178,106,0.4)]"
            >
              Get to Know Queer Pathways
            </Link>
          </div>

          {/* Bespoke Standards of Care Cards */}
          <section className="my-16 grid gap-6 text-left md:grid-cols-3">
            <div className="border border-[#3E6830] bg-[#153009] p-6 shadow-xl">
              <h2 className="mb-3 text-xl font-bold text-[#CBB26A]">Executive Burnout & RSD</h2>
              <p className="text-sm leading-relaxed text-[#C0BFBC]">
                Somatic scaffolding engineered to regulate executive dysfunction and dismantle the Internal Auditor without forcing neuronormative masking.
              </p>
            </div>
            <div className="border border-[#3E6830] bg-[#153009] p-6 shadow-xl">
              <h2 className="mb-3 text-xl font-bold text-[#CBB26A]">Relational Sovereignty</h2>
              <p className="text-sm leading-relaxed text-[#C0BFBC]">
                Kink-fluent, poly-affirming, and attachment-focused therapy that eliminates the "Ambiguity Tax" for non-traditional relational architectures.
              </p>
              {showKinkForms ? (
                <Link href="/resources/kink-assessment" className="mt-3 inline-block text-sm font-bold text-[#D3B127] hover:underline">
                  Kink Assessment and Sample Contract →
                </Link>
              ) : null}
            </div>
            <div className="border border-[#3E6830] bg-[#153009] p-6 shadow-xl">
              <h2 className="mb-3 text-xl font-bold text-[#CBB26A]">Gender Story Prep</h2>
              <p className="text-sm leading-relaxed text-[#C0BFBC]">
                Zero-gatekeeping medical navigation and narrative integration for trans, non-binary, and gender-expansive visionaries.
              </p>
            </div>
          </section>

          {/* Dignity Investment Pricing Section */}
          <section className="my-16 border border-[#3E6830] bg-[#153009] p-8 shadow-2xl">
            <h2 className="mb-4 text-center text-3xl font-bold text-[#CBB26A]">
              DIGNITY INVESTMENT PRICING
            </h2>
            <p className="mb-2 text-center text-xs text-[#CCDEE0]">Rates locked through March 30, 2027</p>
            <p className="mb-6 text-center text-sm font-semibold text-[#CBB26A]">In-network with <Link href="/aetna-therapist-pennsylvania" className="underline hover:text-[#D3B127]">Aetna</Link>, <Link href="/highmark-therapist-pennsylvania" className="underline hover:text-[#D3B127]">Highmark Blue Cross Blue Shield</Link>, and <Link href="/curative-therapist-pennsylvania" className="underline hover:text-[#D3B127]">Curative</Link> in Pennsylvania. Out-of-network? Thrizer handles your reimbursement, or we provide superbills.</p>
            <p className="mb-6 -mt-4 text-center text-xs text-[#CCDEE0]">Sliding scale available. Just ask when you reach out.</p>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="border border-[#3E6830] bg-[#0A1D08] p-6 text-center">
                <h3 className="font-bold text-[#CBB26A]">Individual Intake</h3>
                <span className="text-2xl font-extrabold text-[#D3B127]">$225</span>
                <p className="mt-1 text-xs text-[#C0BFBC]">60 Minutes</p>
              </div>
              <div className="border border-[#3E6830] bg-[#0A1D08] p-6 text-center">
                <h3 className="font-bold text-[#CBB26A]">Individual Therapy</h3>
                <span className="text-2xl font-extrabold text-[#D3B127]">$150</span>
                <p className="mt-1 text-xs text-[#C0BFBC]">55 Minutes</p>
              </div>
              <div className="border border-[#3E6830] bg-[#0A1D08] p-6 text-center">
                <h3 className="font-bold text-[#CBB26A]">Relationship Intake</h3>
                <span className="text-2xl font-extrabold text-[#D3B127]">$250</span>
                <p className="mt-1 text-xs text-[#C0BFBC]">60 Minutes</p>
              </div>
              <div className="border border-[#3E6830] bg-[#0A1D08] p-6 text-center">
                <h3 className="font-bold text-[#CBB26A]">Relationship Therapy</h3>
                <span className="text-2xl font-extrabold text-[#D3B127]">$200</span>
                <p className="mt-1 text-xs text-[#C0BFBC]">55 Minutes</p>
              </div>
              <div className="border border-[#3E6830] bg-[#0A1D08] p-6 text-center">
                <h3 className="font-bold text-[#CBB26A]">Coaching Intake</h3>
                <span className="text-2xl font-extrabold text-[#D3B127]">$200</span>
                <p className="mt-1 text-xs text-[#C0BFBC]">First Coaching Session</p>
              </div>
              <div className="border border-[#3E6830] bg-[#0A1D08] p-6 text-center">
                <h3 className="font-bold text-[#CBB26A]">Coaching Masterclass</h3>
                <span className="text-2xl font-extrabold text-[#D3B127]">$150 / $200</span>
                <p className="mt-1 text-xs text-[#C0BFBC]">1 Hr / 2 Hr</p>
              </div>
            </div>
          </section>

          {/* Quick answers: plain-language facts for searchers and AI answers. Full list on /faq. */}
          <section className="my-16 text-left" aria-labelledby="quick-answers">
            <h2 id="quick-answers" className="mb-6 text-center text-3xl font-bold text-[#CBB26A]">
              Quick Answers
            </h2>
            <div className="grid gap-4 md:grid-cols-2">
              {homeFaqs.map((faq) => (
                <div key={faq.question} className="border border-[#3E6830] bg-[#0A1D08] p-5">
                  <h3 className="mb-2 font-bold text-[#CBB26A]">{faq.question}</h3>
                  <p className="text-sm leading-relaxed text-[#C0BFBC]">{faq.answer}</p>
                </div>
              ))}
            </div>
            <p className="mt-6 text-center text-sm">
              <Link href="/faq" className="font-semibold text-[#D3B127] hover:underline">
                More questions about insurance, couples therapy, and how it works →
              </Link>
            </p>
          </section>

          {/* Capacity and Safety Net */}
          <section className="my-16 border border-[#3E6830] bg-[#153009] p-8 shadow-2xl">
            <h2 className="mb-4 text-center text-3xl font-bold text-[#CBB26A]">
              Specialist Capacity
            </h2>
            <p className="mb-6 text-center text-lg leading-relaxed text-[#C0BFBC]">
              Hard cap of 7 specialist slots across Pennsylvania.
            </p>
            <p className="text-center text-sm text-[#CCDEE0]">
              You will hear back within 7 business days of reaching out. We check that you are in Pennsylvania and that we are a good fit for you.
            </p>
          </section>

          {/* Base Booking Anchor Component */}
          <section id="therapy-notes-widget" className="mt-16 scroll-mt-24 border-t border-[#3E6830] pt-12">
            <div className="text-center">
              <h2 className="mb-4 text-3xl font-bold text-[#CBB26A]">
                Ready to Get Started?
              </h2>
              <p className="mb-8 text-[#C0BFBC]">
                Book your first session below. All sessions are online, and you need to be in Pennsylvania during each one. You will hear back within 7 business days.
              </p>
              <div className="border border-[#3E6830] bg-[#153009] px-6 py-10 shadow-2xl">
                <p className="mb-6 text-sm leading-relaxed text-[#CCDEE0]">
                  Our secure client portal, TherapyPortal, opens in a new tab. Request your first session there.
                </p>
                <a
                  href="https://www.therapyportal.com/p/queercharts/"
                  className="btn-somatic-primary"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Open Secure Booking Portal
                </a>
              </div>
              <div className="mt-8 border border-[#3E6830] bg-[#0A1D08] p-6 text-left">
                <h3 className="mb-2 font-bold text-[#CBB26A]">You&apos;ll Be Talking to Joshua</h3>
                <p className="text-sm leading-relaxed text-[#C0BFBC]">{contactNote}</p>
                <p className="mt-3 flex flex-wrap gap-x-6 gap-y-2 text-sm">
                  {contactLinks.map((contact) => (
                    <a key={contact.href} href={contact.href} className="font-semibold text-[#D3B127] hover:underline">
                      {contact.label} →
                    </a>
                  ))}
                </p>
              </div>
            </div>
          </section>
        </div>
    </ClinicalShell>
  );
}

// The link in the Relational Sovereignty box shows up the same day its page goes live.
export const getStaticProps: GetStaticProps = async () => ({ props: { showKinkForms: isLive(kinkFormsDate) } });
