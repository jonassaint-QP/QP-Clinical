import Head from 'next/head';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/router';
import type { ReactNode } from 'react';
import NewsletterSignup from './NewsletterSignup';
import PsychologyTodaySeal from './PsychologyTodaySeal';

interface ClinicalShellProps {
  title?: string;
  description?: string;
  children: ReactNode;
}

const defaultTitle = 'Queer & Gay-Affirming Therapist in Pennsylvania | Telehealth | Queer Pathways';
const defaultDescription = 'Affirming online therapy for gay, bi, trans, and queer preteens, teens, and adults anywhere in Pennsylvania.';

// Practice details search engines can read (schema.org JSON-LD), on every page that uses this shell.
// Only facts already shown on the site go here. No street address: the practice is online only.
// Keep the plans in paymentAccepted in step with the in-network wording on the home page.
const siteUrl = 'https://queerpathways.org';
const practiceSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': ['MedicalBusiness', 'ProfessionalService'],
      '@id': `${siteUrl}/#practice`,
      name: 'Queer Pathways',
      url: `${siteUrl}/`,
      logo: `${siteUrl}/images/217059319_padded_logo.png`,
      image: `${siteUrl}/images/217059319_padded_logo.png`,
      description:
        'Online therapy for queer preteens, teens, adults, and couples anywhere in Pennsylvania, with Joshua Jonassaint, LCSW.',
      email: 'Joshua@QueerPathways.org',
      areaServed: { '@type': 'State', name: 'Pennsylvania' },
      medicalSpecialty: 'Psychiatric',
      availableService: [
        { '@type': 'MedicalTherapy', name: 'Individual therapy (telehealth)' },
        { '@type': 'MedicalTherapy', name: 'Couples therapy (telehealth)' },
      ],
      knowsAbout: [
        'queer-affirming therapy',
        'Couples therapy',
        'ADHD and autism',
        'Substance use',
        'Dialectical Behavior Therapy (DBT)',
        'Emotionally Focused Therapy (EFT)',
      ],
      paymentAccepted: 'Aetna, Highmark Blue Cross Blue Shield, Curative, out-of-network superbills, Thrizer',
      priceRange: '$150 to $250',
      founder: { '@id': `${siteUrl}/#joshua` },
      potentialAction: {
        '@type': 'ReserveAction',
        name: 'Book your first session',
        target: 'https://www.therapyportal.com/p/queercharts/',
      },
    },
    {
      '@type': 'Person',
      '@id': `${siteUrl}/#joshua`,
      name: 'Joshua Jonassaint',
      honorificSuffix: 'LCSW',
      jobTitle: 'Licensed Clinical Social Worker',
      url: `${siteUrl}/philosophy`,
      worksFor: { '@id': `${siteUrl}/#practice` },
      hasCredential: {
        '@type': 'EducationalOccupationalCredential',
        credentialCategory: 'license',
        name: 'Licensed Clinical Social Worker, Pennsylvania',
        identifier: 'CW023073',
      },
    },
  ],
};
const practiceSchemaJson = JSON.stringify(practiceSchema).replace(/</g, '\\u003c');

export function ClinicalShell({
  title = defaultTitle,
  description = defaultDescription,
  children,
}: ClinicalShellProps) {
  const router = useRouter();

  const documentTitle = title.includes('Queer Pathways') ? title : `${title} | Queer Pathways`;
  const navigationClass = (pathname: string) =>
    `transition-colors hover:text-[#CBB26A] ${
      router.pathname === pathname ? 'font-bold text-[#CBB26A]' : 'text-[#CCDEE0]'
    }`;

  return (
    <div className="min-h-screen bg-[#020501] font-sans text-[#C0BFBC] antialiased selection:bg-[#3E6830] selection:text-[#CCDEE0]">
      <Head>
        <title>{documentTitle}</title>
        <meta name="description" content={description} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <script key="practice-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: practiceSchemaJson }} />
      </Head>

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:bg-[#D3B127] focus:p-4 focus:font-bold focus:text-[#020501]"
      >
        Skip to main content
      </a>

      <header className="sticky top-0 z-40 border-b border-[#3E6830] bg-[#153009]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 p-4">
          <Link href="/" className="flex items-center gap-3 no-underline">
            <Image
              src="/images/217059319_padded_logo.png"
              alt="Queer Pathways Gold Centaur Archer Emblem"
              width={44}
              height={44}
              className="h-11 w-auto object-contain"
              priority
            />
            <span className="text-xl font-bold tracking-wider text-[#CBB26A]">QUEER PATHWAYS</span>
          </Link>
          <nav aria-label="Primary navigation" className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm font-medium">
            <Link href="/services" className={navigationClass('/services')} aria-current={router.pathname === '/services' ? 'page' : undefined}>Services</Link>
            <Link href="/queer-therapy-pennsylvania" className={navigationClass('/queer-therapy-pennsylvania')} aria-current={router.pathname === '/queer-therapy-pennsylvania' ? 'page' : undefined}>Pennsylvania</Link>
            <Link href="/philosophy" className={navigationClass('/philosophy')} aria-current={router.pathname === '/philosophy' ? 'page' : undefined}>Philosophy</Link>
            <Link href="/coaching" className={navigationClass('/coaching')} aria-current={router.pathname === '/coaching' ? 'page' : undefined}>Coaching</Link>
            <Link href="/consultation" className={navigationClass('/consultation')} aria-current={router.pathname === '/consultation' ? 'page' : undefined}>Supervision</Link>
            <Link href="/resources/library" className={navigationClass('/resources/library')} aria-current={router.pathname === '/resources/library' ? 'page' : undefined}>Library</Link>
            <Link href="/blog" className={navigationClass('/blog')} aria-current={router.pathname === '/blog' ? 'page' : undefined}>Blog</Link>
            <a
              href="https://www.therapyportal.com/p/queercharts/"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-none border border-[#CBB26A] bg-[#0A1D08] px-4 py-2 text-xs font-bold text-[#CBB26A] transition-all hover:bg-[#D3B127] hover:text-[#020501]"
            >
              Client Portal
            </a>
          </nav>
        </div>
      </header>

      <main id="main-content">{children}</main>

      {/* Site-wide newsletter signup (Substack), just above the footer. */}
      <NewsletterSignup id="newsletter" variant="band" />

      <footer className="border-t border-[#3E6830] bg-[#0A1D08] py-8 text-center text-xs text-[#C0BFBC]">
        <div className="mx-auto max-w-7xl space-y-3 px-4">
          <p>
            <Link href="/queer-therapy-pennsylvania" className="text-[#CCDEE0] hover:text-[#CBB26A]">
              Queer Pathways Telehealth • Pennsylvania (CW023073)
            </Link>
          </p>
          <nav aria-label="Therapy by location and insurance" className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-[#CCDEE0]">
            <Link href="/queer-therapy-pennsylvania" className="hover:underline">Pennsylvania</Link>
            <Link href="/aetna-therapist-pennsylvania" className="hover:underline">Aetna</Link>
            <Link href="/highmark-therapist-pennsylvania" className="hover:underline">Highmark</Link>
            <Link href="/curative-therapist-pennsylvania" className="hover:underline">Curative</Link>
            <Link href="/kink-affirming-therapy-pennsylvania" className="hover:underline">Kink-affirming</Link>
            <Link href="/faq" className="hover:underline">FAQ</Link>
          </nav>
          {/* Verification badges: Psychology.com Verified Therapist (dark version: its dark chip and gold accents match the footer) and the Psychology Today verified seal. Both link to Joshua's profiles. */}
          <p className="flex flex-wrap items-center justify-center gap-4 pt-1">
            <a
              href="https://psychology.com/therapist/profile/joshua-jonassaint"
              target="_blank"
              rel="noopener"
              className="inline-block rounded-[13px] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#CBB26A]"
            >
              <img
                src="https://psychology.com/assets/badges/verified-dark.svg"
                alt="Verified Therapist on Psychology.com"
                width={220}
                height={56}
                loading="lazy"
                decoding="async"
              />
            </a>
            <PsychologyTodaySeal />
          </p>
          <nav aria-label="Legal"className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-[#CBB26A]">
            <Link href="/terms" className="hover:underline">Terms of Service</Link>
            <Link href="/privacy" className="hover:underline">Notice of Privacy Practices</Link>
            <Link href="/gfe" className="hover:underline">Good Faith Estimate</Link>
            <Link href="/memoir-disclaimer" className="hover:underline">Memoir Disclaimer</Link>
          </nav>
          <p className="text-[10px] text-[#C0BFBC]/70">Operational Sovereignty Notice: Practice operates strictly via encrypted telehealth. Zero public physical practice addresses are maintained.</p>
        </div>
      </footer>
    </div>
  );
}
