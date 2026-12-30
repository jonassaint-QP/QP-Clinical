import Head from 'next/head';
import Link from 'next/link';
import { ClinicalShell } from '../components/ClinicalShell';
import { faqs, faqPageJsonLd } from '../lib/faqs';

const pageTitle = 'FAQ: Queer Therapy in Pennsylvania | Insurance, Cost, Telehealth | Queer Pathways';
const pageDescription =
  'Straight answers about Queer Pathways: insurance (Aetna, Highmark BCBS, Curative), fees, online therapy across Pennsylvania, couples therapy, and therapy for gay, bi, and queer men.';

export default function FaqPage() {
  return (
    <ClinicalShell title={pageTitle} description={pageDescription}>
      <Head>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqPageJsonLd(faqs) }} />
      </Head>
      <div className="mx-auto max-w-4xl px-4 py-16 sm:py-20">
        <header className="mb-12 border-l-4 border-[#D3B127] bg-[#0A1D08] p-6 sm:p-8">
          <p className="mb-3 text-xs font-bold uppercase text-[#D3B127]">Pennsylvania • LCSW CW023073 • Telehealth</p>
          <h1 className="mb-5 text-3xl font-extrabold tracking-normal text-[#CBB26A] sm:text-4xl">
            Frequently Asked Questions About Queer Therapy at Queer Pathways
          </h1>
          <p className="max-w-3xl text-lg leading-relaxed text-[#C0BFBC]">
            Insurance, cost, how online therapy works, and who we work with. The short, honest answers, no fine print
            scavenger hunt required.
          </p>
        </header>

        <div className="space-y-4">
          {faqs.map((faq) => (
            <section key={faq.question} id={faq.id} className="scroll-mt-44 border border-[#3E6830] bg-[#0A1D08] p-5 sm:p-6 lg:scroll-mt-28">
              <h2 className="mb-2 text-lg font-bold text-[#CBB26A]">{faq.question}</h2>
              <p className="text-sm leading-relaxed text-[#C0BFBC]">{faq.answer}</p>
              {faq.link ? (
                <p className="mt-3 text-sm">
                  <Link href={faq.link.href} className="font-semibold text-[#D3B127] hover:underline">
                    {faq.link.label} →
                  </Link>
                </p>
              ) : null}
              {faq.contactLinks ? (
                <p className="mt-3 flex flex-wrap gap-x-6 gap-y-2 text-sm">
                  {faq.contactLinks.map((contact) => (
                    <a key={contact.href} href={contact.href} className="font-semibold text-[#D3B127] hover:underline">
                      {contact.label} →
                    </a>
                  ))}
                </p>
              ) : null}
            </section>
          ))}
        </div>

        <aside className="mt-12 border-t border-[#3E6830] pt-10 text-center">
          <p className="mb-6 text-sm text-[#C0BFBC]">
            Still have a question? Ask it when you request your first session. You will hear back within 7 business days.
          </p>
          <a
            href="https://www.therapyportal.com/p/queercharts/"
            className="btn-somatic-primary"
            target="_blank"
            rel="noopener noreferrer"
          >
            Book Your First Session
          </a>
        </aside>
      </div>
    </ClinicalShell>
  );
}
