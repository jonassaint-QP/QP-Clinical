import { existsSync } from 'node:fs';
import { join } from 'node:path';
import type { GetStaticProps } from 'next';
import Head from 'next/head';
import { ClinicalShell } from '../../components/ClinicalShell';
import { LgbtqCrisisLines } from '../../components/LgbtqCrisisLines';

// Loving Them Out Loud: a resource page for Pennsylvania parents of trans and
// non-binary kids. Copy is Joshua's, from the "Loving Them Out Loud: Page Copy" doc
// (2026-12-05).
//
// The free guide's download button only appears once its PDF is at
// public/downloads/loving-them-out-loud-guide.pdf, so the page can go live first.

const siteUrl = 'https://queerpathways.org';
const pagePath = '/resources/loving-them-out-loud';
const pageTitle = 'Loving Them Out Loud: Free Guide for Parents of Trans Kids | Queer Pathways';
const pageDescription =
  'A free guide, podcast and workshop for Pennsylvania parents of trans and non-binary kids. Learn the language, process your feelings and find affirming support.';

const audioUrl = '/podcast/loving-them-out-loud.mp3';
const guideUrl = '/downloads/loving-them-out-loud-guide.pdf';
const contactEmail = 'joshua@queerpathways.org';
const workshopMailto = `mailto:${contactEmail}?subject=${encodeURIComponent('Loving Them Out Loud workshop interest list')}`;

interface LovingThemOutLoudProps {
  hasGuide: boolean;
}

export const getStaticProps: GetStaticProps<LovingThemOutLoudProps> = async () => ({
  props: {
    hasGuide: existsSync(join(process.cwd(), 'public', 'downloads', 'loving-them-out-loud-guide.pdf')),
  },
});

const strong = 'font-bold text-[#CBB26A]';
const sectionHeading = 'mb-4 text-2xl font-bold text-[#CBB26A]';
const body = 'mb-4 leading-relaxed text-[#C0BFBC]';

export default function LovingThemOutLoudPage({ hasGuide }: LovingThemOutLoudProps) {
  const structuredData = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'PodcastEpisode',
    '@id': `${siteUrl}${pagePath}#episode`,
    name: 'Loving Them Out Loud',
    url: `${siteUrl}${pagePath}#episode`,
    description:
      'A 20-minute episode for parents of trans and non-binary kids, from the morning-after feelings to the scripts you can use this week.',
    inLanguage: 'en-US',
    timeRequired: 'PT20M',
    publisher: { '@id': `${siteUrl}/#practice` },
    associatedMedia: {
      '@type': 'AudioObject',
      contentUrl: `${siteUrl}${audioUrl}`,
      encodingFormat: 'audio/mpeg',
    },
  }).replace(/</g, '\\u003c');

  return (
    <ClinicalShell title={pageTitle} description={pageDescription}>
      <Head>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: structuredData }} />
      </Head>
      <div className="mx-auto max-w-4xl px-4 py-16 sm:py-20">
        <header className="border-l-4 border-[#D3B127] bg-[#0A1D08] p-6 sm:p-8">
          <p className="mb-3 text-xs font-bold uppercase text-[#D3B127]">For parents and caregivers</p>
          <h1 className="mb-5 text-3xl font-extrabold tracking-normal text-[#CBB26A] sm:text-4xl">Loving Them Out Loud</h1>
          <p className="mb-4 max-w-3xl text-lg leading-relaxed text-[#C0BFBC]">
            Your kid just told you who they are. You don&apos;t need to be a perfect parent. You need to be an affirming one, and we&apos;ll show you how.
          </p>
          <p className="max-w-3xl text-sm leading-relaxed text-[#C0BFBC]">
            A free guide, a podcast episode and a parent workshop for Pennsylvania families of trans and non-binary kids, from the affirming clinicians at Queer Pathways.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href="#guide" className="btn-somatic-primary">Get the free guide</a>
            <a href="#episode" className="border border-[#CBB26A] px-5 py-3 font-bold text-[#CBB26A] hover:bg-[#153009]">
              Listen to the episode
            </a>
          </div>
        </header>

        <section aria-label="Crisis support" className="mt-4 border border-[#D3B127] bg-[#153009] p-4 text-sm leading-relaxed text-[#C0BFBC]">
          <strong className={strong}>If your child is in crisis right now,</strong> call or text{' '}
          <a href="tel:988" className="font-bold text-[#D3B127] underline">988</a>, call The Trevor Project at{' '}
          <a href="tel:+18664887386" className="whitespace-nowrap font-bold text-[#D3B127] underline">1-866-488-7386</a>, or call Trans Lifeline at{' '}
          <a href="tel:+18775658860" className="whitespace-nowrap font-bold text-[#D3B127] underline">1-877-565-8860</a>. If someone is in immediate danger, call 911.
        </section>

        <section className="mt-12">
          <h2 className={sectionHeading}>For the parent at the kitchen table</h2>
          <p className={body}>
            Maybe your kid came out last night. Maybe it was months ago, and you&apos;re still finding your footing. You love them fiercely, and you might also feel scared, confused, guilty or heartbroken, sometimes all before breakfast. All of that belongs here.
          </p>
          <p className={body}>
            Loving Them Out Loud meets you where you are and walks you forward. It&apos;s built on the gender affirmative model and the WPATH Standards of Care, shaped by years of sitting with Pennsylvania families in exactly this moment, and written in plain language with no judgment.
          </p>
          <h2 className={`${sectionHeading} mt-10`}>What you&apos;ll walk away with</h2>
          <p className={body}>
            You&apos;ll learn the difference between sex assigned at birth, gender identity and gender expression, so the new vocabulary finally makes sense. You&apos;ll get room to name your own grief and fear without handing them to your child. You&apos;ll see what the research shows about how much family acceptance matters. And you&apos;ll leave with word-for-word scripts for the hard moments: the pronoun slip at dinner, the question from a neighbor, the conversation with Grandma, the first meeting at school.
          </p>
        </section>

        <section id="guide" className="mt-12 scroll-mt-24 border border-[#3E6830] bg-[#153009] p-6 sm:p-8">
          <h2 className={sectionHeading}>The free starter guide</h2>
          <p className={body}>
            <em>Loving Them Out Loud: A Starter Guide for Parents of Trans and Non-Binary Kids</em> is a short, warm read you can keep on your phone and come back to a page at a time. Inside, you&apos;ll find a new lens for understanding your child, a plain-language guide to the words you&apos;re hearing, a section on grief and fear, the research on why acceptance matters, scripts for names, pronouns, family and neighbors, the &ldquo;Is it a phase?&rdquo; question answered honestly, and what to know about school and healthcare in Pennsylvania right now.
          </p>
          {hasGuide ? (
            <a href={guideUrl} className="btn-somatic-primary" download>
              Download the free guide (PDF)
            </a>
          ) : (
            <p className="text-sm font-semibold text-[#D3B127]">
              The guide is almost ready. Want it the day it&apos;s out? Email{' '}
              <a href={`mailto:${contactEmail}?subject=${encodeURIComponent('Send me the Loving Them Out Loud guide')}`} className="underline">
                {contactEmail}
              </a>
              .
            </p>
          )}
          <p className="mt-4 text-sm leading-relaxed text-[#C0BFBC]">
            Please don&apos;t share details about your child by email. If you&apos;d like to talk about your family&apos;s situation, reach out through the button at the bottom of this page.
          </p>
        </section>

        <section id="episode" className="mt-12 scroll-mt-24 somatic-card">
          <p className="mb-2 text-xs font-bold uppercase text-[#D3B127]">Podcast episode • 20 minutes</p>
          <h2 className={sectionHeading}>Rather listen?</h2>
          <p className={body}>
            In this 20-minute episode, two hosts walk through the Loving Them Out Loud workshop, from the morning-after feelings to the scripts you can use this week. It&apos;s made for the car, the dog walk or the quiet after bedtime.
          </p>
          <audio controls preload="metadata" src={audioUrl} className="block w-full" aria-label="Play the episode: Loving Them Out Loud">
            Your browser can&apos;t play this audio. <a href={audioUrl}>Download the episode</a>.
          </audio>
        </section>

        <section className="mt-12 border border-[#3E6830] bg-[#0A1D08] p-6 sm:p-8">
          <h2 className={sectionHeading}>Join a live parent workshop</h2>
          <p className={body}>
            Sometimes you need a real person in the room. Our Loving Them Out Loud workshop is a live, virtual hour for Pennsylvania parents and caregivers, led by Joshua Jonassaint, LCSW. You&apos;ll get the full workshop, the research in context, and time for your questions, all in a shame-free space with other parents who get it.
          </p>
          <a href={workshopMailto} className="btn-somatic-primary">Join interest list</a>
        </section>

        <section className="mt-12 border border-[#3E6830] bg-[#153009] p-6 sm:p-8">
          <h2 className={sectionHeading}>You don&apos;t have to carry this alone</h2>
          <p className={body}>
            At Queer Pathways, we offer affirming telehealth therapy for trans and non-binary kids, for parents and for whole families anywhere in Pennsylvania. Bring us your grief, your fear and your hardest questions, so your child doesn&apos;t have to hold them for you. We&apos;ll help you become the steady, safe harbor your kid needs, and we&apos;ll be in your corner while you do it.
          </p>
          <p className={body}>Reaching out is a strong first step, not a sign that something&apos;s wrong.</p>
          <a href="/#therapy-notes-widget" className="btn-somatic-primary">Start care</a>
          <p className="mt-4 text-sm text-[#C0BFBC]">
            Prefer email? Write to Joshua at{' '}
            <a href={`mailto:${contactEmail}`} className="font-semibold text-[#D3B127] underline">{contactEmail}</a>.
          </p>
        </section>

        <section className="mt-12 border border-[#3E6830] bg-[#0A1D08] p-6">
          <h2 className="mb-3 text-xl font-bold text-[#CBB26A]">More LGBTQ+ crisis and support lines</h2>
          <p className="text-sm leading-relaxed text-[#C0BFBC]">
            Call <strong>911</strong>, or call or text <strong>988</strong>, any time, day or night. Queer Pathways does not provide 24/7 crisis support.
          </p>
          <LgbtqCrisisLines />
        </section>

        <aside className="mt-12 border-t border-[#3E6830] pt-6 text-sm leading-relaxed text-[#C0BFBC]/75">
          Loving Them Out Loud is for general education and isn&apos;t a substitute for individual medical or mental health care. Information about healthcare access is current as of December 2026. Queer Pathways provides telehealth services to clients located in Pennsylvania.
        </aside>
      </div>
    </ClinicalShell>
  );
}
