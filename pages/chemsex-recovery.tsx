import { existsSync } from 'node:fs';
import { join } from 'node:path';
import type { GetStaticProps } from 'next';
import Head from 'next/head';
import Link from 'next/link';
import { ClinicalShell } from '../components/ClinicalShell';
import { LgbtqCrisisLines } from '../components/LgbtqCrisisLines';

const siteUrl = 'https://queerpathways.org';
const pagePath = '/chemsex-recovery';
const pageTitle = 'Chemsex & Recovery Podcast for Gay and Queer Men | Philadelphia Therapy';
const pageDescription =
  'Unmapped Terrain, a free podcast series on chemsex and recovery for gay, bi, and queer men: why we use, the comedown, consent, sober sex, and harm reduction. Judgment-free telehealth therapy in Philadelphia and across Pennsylvania.';

// Episodes of the Unmapped Terrain chemsex series. Audio files live in public/podcast/.
// An episode's player only appears once its file is there, so the written summary can go
// live first and the audio can follow.
interface Episode {
  number: number;
  slug: string;
  title: string;
  tagline: string;
  summary: string[];
  topics: string[];
  contentNote?: string;
}

const episodes: Episode[] = [
  {
    number: 1,
    slug: 'chemsex-01-why-queer-men-turn-to-chemsex',
    title: 'Why Queer Men Turn to Chemsex',
    tagline: 'What job is the drug doing?',
    summary: [
      'We start with Gabe, a nurse sitting in a hospital parking garage after a long weekend, and with a question nobody usually asks: what is the drug doing for you? Not what is wrong with you. What job is it doing?',
      'For a lot of queer men, the answer is some mix of five things: more (more sex, more feeling, more time), confidence, quiet from a loud head, closeness that is hard to reach sober, and a break from the weight of stigma. Those are real needs. The episode takes them seriously, then looks honestly at the bill that comes due, and at how each of those jobs can find a new place to live.',
    ],
    topics: ['What chemsex is', 'The five jobs the drug does', 'The hidden cost', 'Harm reduction where you are'],
  },
  {
    number: 2,
    slug: 'chemsex-02-the-comedown-and-shame-loop',
    title: 'The Chemsex Comedown and Shame Loop',
    tagline: "The Monday after isn't a punishment.",
    summary: [
      "It's a body and a brain running on empty, and a shame loop that's easy to mistake for the truth about you. This episode explains what the crash actually is, why the low after a weekend can feel so dark, and why that feeling deserves to be taken seriously rather than toughed out alone.",
      'Then we map the loop itself: shame, use, quiet, crash, more shame. We talk about what happens in your head after a slip, and why the verdict your Internal Courtroom hands down is not the same as the facts. Change is a range, not a switch, and you get to decide what it looks like for you.',
    ],
    topics: ['What the crash is', 'Why the low can feel dangerous', 'The shame loop', 'Changing your use, your way', 'Where the help is'],
  },
  {
    number: 3,
    slug: 'chemsex-03-consent-and-the-freeze-response',
    title: 'Chemsex, Consent and the Freeze Response',
    tagline: "Consent isn't a box one person ticks.",
    contentNote:
      'This episode talks about consent and sexual assault in general terms. It does not describe any assault. If today is not the day for it, that is okay. It will be here when you are ready.',
    summary: [
      "It's something a room holds, or fails to hold. And when it fails, the person who was hurt is never the one to blame. We compare two rooms: a rope class where everything is said out loud before anything happens, and a party at 3 a.m. where nobody has said anything out loud for hours.",
      'We talk about what substances do to consent, why bodies sometimes freeze instead of fighting or running, and what survivors deserve: to be believed. Being high is not consent. Being there is not consent. Wanting sex earlier is not consent later. We close with what a room that holds people well looks like.',
    ],
    topics: ['Consent as a room’s job', 'What drugs do to consent', 'The freeze response', 'For survivors: being believed', 'Building rooms that hold'],
  },
  {
    number: 4,
    slug: 'chemsex-04-why-sober-sex-feels-flat',
    title: 'Why Sober Sex Feels Flat After Chemsex',
    tagline: 'Both can be relearned.',
    summary: [
      'When the party stops, two things are left to rebuild: how sex feels, and who you let close. This episode explains why sober sex can feel flat or frightening at first, using the accelerator-and-brakes idea of desire, and why that flatness is not a sign that something is broken in you.',
      'We look at letting touch be neutral before it has to be exciting, and then turn to partners, friends and family: how to love someone who uses without becoming the police, how to have the honest conversation, and what closeness needs to feel safe again.',
    ],
    topics: ['Why sober sex can feel flat', 'Desire as accelerator and brakes', 'Letting touch be neutral first', 'For the people who love someone who uses'],
  },
  {
    number: 5,
    slug: 'chemsex-05-risks-and-harm-reduction',
    title: 'Chemsex Risks and Harm Reduction',
    tagline: "You can't make good choices about something nobody will describe to you plainly.",
    summary: [
      'This is the plain description, with no lecture attached. We talk about the drugs most often involved in chemsex, why mixing them is where much of the danger lives, and the unwritten rules at a party that make it hard for anyone to speak up.',
      'We cover sexual health without the scare (PrEP, PEP and regular testing), why your body still needs sleep, food and water even when the drugs switch its warning lights off, and how to recognize an emergency and get help. Harm-reduction points come from public-health guidance, not from us, and none of this is medical advice. Nobody has to want to stop to deserve safety and respect.',
    ],
    topics: ['The drugs, plainly', 'Why mixing is risky', 'Sexual health without the scare', 'When someone won’t wake up'],
  },
];

const faqs = [
  {
    question: 'What is chemsex?',
    answer:
      'Chemsex usually means using drugs such as crystal meth, mephedrone, or GHB/GBL (G) to have sex, often over long sessions and sometimes with several partners. It is most often talked about among gay, bi, and queer men. The podcast starts with why people use, not with judgment.',
  },
  {
    question: 'Do I have to want to stop using to work with you?',
    answer:
      'No. You do not have to want to stop to deserve support. Some clients want to stop, some want to cut back, some want to use more safely, and some are not sure yet. We start where you are.',
  },
  {
    question: 'Can I get therapy for chemsex online in Pennsylvania?',
    answer:
      'Yes. Queer Pathways offers affirming, trauma-informed telehealth therapy for gay, bi, and queer men anywhere in Pennsylvania, including Philadelphia. Queer Pathways is in-network with Aetna, Curative, and Highmark Blue Cross Blue Shield.',
  },
  {
    question: 'Are the people in the episodes real clients?',
    answer:
      'No. The people in the stories are composite characters, not real clients. No client details are shared, ever.',
  },
];

interface ChemsexRecoveryProps {
  audioSlugs: string[];
}

export const getStaticProps: GetStaticProps<ChemsexRecoveryProps> = async () => ({
  props: {
    audioSlugs: episodes
      .filter((episode) => existsSync(join(process.cwd(), 'public', 'podcast', `${episode.slug}.mp3`)))
      .map((episode) => episode.slug),
  },
});

const audioUrl = (slug: string) => `/podcast/${slug}.mp3`;

export default function ChemsexRecoveryPage({ audioSlugs }: ChemsexRecoveryProps) {
  const withAudio = new Set(audioSlugs);

  const structuredData = JSON.stringify({
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'PodcastSeries',
        '@id': `${siteUrl}${pagePath}#series`,
        name: 'Unmapped Terrain: Chemsex and Recovery',
        url: `${siteUrl}${pagePath}`,
        description: pageDescription,
        inLanguage: 'en-US',
        publisher: { '@id': `${siteUrl}/#practice` },
      },
      ...episodes
        .filter((episode) => withAudio.has(episode.slug))
        .map((episode) => ({
          '@type': 'PodcastEpisode',
          '@id': `${siteUrl}${pagePath}#${episode.slug}`,
          name: episode.title,
          episodeNumber: episode.number,
          url: `${siteUrl}${pagePath}#${episode.slug}`,
          description: episode.summary.join(' '),
          partOfSeries: { '@id': `${siteUrl}${pagePath}#series` },
          associatedMedia: {
            '@type': 'AudioObject',
            contentUrl: `${siteUrl}${audioUrl(episode.slug)}`,
            encodingFormat: 'audio/mpeg',
          },
        })),
      {
        '@type': 'FAQPage',
        mainEntity: faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: { '@type': 'Answer', text: faq.answer },
        })),
      },
    ],
  }).replace(/</g, '\\u003c');

  return (
    <ClinicalShell title={pageTitle} description={pageDescription}>
      <Head>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: structuredData }} />
      </Head>
      <div className="mx-auto max-w-5xl px-4 py-16 sm:py-20">
        <header className="mb-12 border-l-4 border-[#D3B127] bg-[#0A1D08] p-6 sm:p-8">
          <p className="mb-3 text-xs font-bold uppercase text-[#D3B127]">Unmapped Terrain • A free podcast series</p>
          <h1 className="mb-5 text-3xl font-extrabold tracking-normal text-[#CBB26A] sm:text-4xl">
            Chemsex and Recovery: A Podcast for Gay, Bi &amp; Queer Men
          </h1>
          <p className="max-w-3xl text-lg leading-relaxed text-[#C0BFBC]">
            First we take the job the drug is doing seriously. Then we look at the body, the room, the crash, and what&apos;s left when the party stops: sex, and the people who stay.
          </p>
          <p className="mt-4 max-w-3xl text-sm leading-relaxed text-[#C0BFBC]">
            Whether you&apos;re using right now, stopped a while ago, never have, or were hurt in these rooms, this series is for you. No lectures, no good-user/bad-user split, and nobody has to want to stop to deserve safety, information, or respect.
          </p>
        </header>

        <section aria-labelledby="before-you-listen" className="mb-12 border border-[#3E6830] bg-[#153009] p-6">
          <h2 id="before-you-listen" className="mb-3 text-xl font-bold text-[#CBB26A]">Before you listen</h2>
          <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed text-[#C0BFBC]">
            <li>The people in the stories are composite characters, not real clients.</li>
            <li>This is education, not medical advice. Harm-reduction points come from public-health guidance. Talk with a clinician about your own health.</li>
            <li>
              If you&apos;re in crisis, call or text <strong>988</strong> (US and Canada), any time. If someone is in danger or won&apos;t wake up, call <strong>911</strong>.
            </li>
          </ul>
        </section>

        <h2 className="mb-6 text-2xl font-bold text-[#CBB26A]">The Episodes</h2>
        <ol className="space-y-8">
          {episodes.map((episode) => (
            <li key={episode.slug} id={episode.slug} className="somatic-card scroll-mt-24">
              <p className="mb-2 text-xs font-bold uppercase text-[#D3B127]">Episode {episode.number}</p>
              <h3 className="mb-2 text-xl font-bold text-[#CBB26A]">{episode.title}</h3>
              <p className="mb-4 italic text-[#CCDEE0]">{episode.tagline}</p>
              {episode.contentNote ? (
                <p className="mb-4 border-l-4 border-[#D3B127] bg-[#0A1D08] px-4 py-3 text-sm leading-relaxed text-[#C0BFBC]">
                  <strong className="text-[#CBB26A]">Heads-up: </strong>
                  {episode.contentNote}
                </p>
              ) : null}
              {withAudio.has(episode.slug) ? (
                <audio controls preload="metadata" src={audioUrl(episode.slug)} className="mb-4 block w-full">
                  Your browser can&apos;t play this audio. <a href={audioUrl(episode.slug)}>Download the episode</a>.
                </audio>
              ) : (
                <p className="mb-4 text-sm font-semibold text-[#D3B127]">Audio coming soon.</p>
              )}
              {episode.summary.map((paragraph) => (
                <p key={paragraph.slice(0, 32)} className="mb-3 text-sm leading-relaxed text-[#C0BFBC]">
                  {paragraph}
                </p>
              ))}
              <p className="mt-4 text-xs font-bold uppercase text-[#CBB26A]">In this episode</p>
              <ul className="mt-2 flex flex-wrap gap-2">
                {episode.topics.map((topic) => (
                  <li key={topic} className="border border-[#3E6830] px-2 py-1 text-xs text-[#C0BFBC]">
                    {topic}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>

        <section className="mt-12 border border-[#3E6830] bg-[#153009] p-6 sm:p-8">
          <h2 className="mb-4 text-2xl font-bold text-[#CBB26A]">Chemsex Therapy in Philadelphia and Across Pennsylvania</h2>
          <p className="mb-4 text-sm leading-relaxed text-[#C0BFBC]">
            If the podcast hit close to home, you don&apos;t have to sort it out alone. Joshua Jonassaint, LCSW, offers judgment-free, trauma-informed therapy for gay, bi, and queer men whose sex life and substance use have become tangled together, including what happens to desire and intimacy when you change the pattern. All sessions are by secure telehealth anywhere in Pennsylvania.
          </p>
          <p className="text-sm leading-relaxed text-[#C0BFBC]">
            Keep reading:{' '}
            <Link href="/blog/what-happens-to-desire-after-chemsex" className="font-semibold text-[#D3B127] hover:underline">
              What Happens to Desire After Chemsex
            </Link>
            ,{' '}
            <Link href="/gay-mens-therapy-philadelphia" className="font-semibold text-[#D3B127] hover:underline">
              therapy for gay, bi &amp; queer men in Philadelphia
            </Link>
            , or the free{' '}
            <Link href="/resources/safety-plan" className="font-semibold text-[#D3B127] hover:underline">
              My Safety Plan
            </Link>{' '}
            worksheet.
          </p>
        </section>

        <section className="mt-12">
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

        <section className="mt-12 border border-[#3E6830] bg-[#0A1D08] p-6">
          <h2 className="mb-3 text-xl font-bold text-[#CBB26A]">If you need help right now</h2>
          <p className="text-sm leading-relaxed text-[#C0BFBC]">
            Call <strong>911</strong>, or call or text <strong>988</strong> for the Suicide &amp; Crisis Lifeline (US and Canada), any time, day or night. Queer Pathways does not provide 24/7 crisis support.
          </p>
          <LgbtqCrisisLines />
        </section>

        <aside className="mt-12 border-t border-[#3E6830] pt-10 text-center">
          <p className="mb-6 text-sm text-[#C0BFBC]">
            Hard cap of 7 specialist slots across Pennsylvania. You will hear back within 7 business days of reaching out.
          </p>
          <a href="/#therapy-notes-widget" className="btn-somatic-primary">
            Book Your Intake Assessment
          </a>
        </aside>
      </div>
    </ClinicalShell>
  );
}
