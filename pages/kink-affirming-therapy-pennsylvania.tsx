import Head from 'next/head';
import Link from 'next/link';
import { ClinicalShell } from '../components/ClinicalShell';
import { DoubleOutsiderNote } from '../components/DoubleOutsiderNote';

const pageTitle = 'Kink-Affirming Therapy for Queer People in Pennsylvania | Telehealth';
const pageDescription =
  'Kink-fluent, BDSM-affirming online therapy for gay, bi, trans, and queer people anywhere in Pennsylvania. Shame, desire, negotiation, relationships, and kink after trauma with Joshua Jonassaint, LCSW, a queer therapist. In-network with Aetna, Highmark BCBS, and Curative.';

const meanings: { term: string; body: string }[] = [
  {
    term: 'Kink',
    body: 'A big, friendly umbrella for any consensual erotic interest that lives outside the script you were handed. Leather, gear, pup play, rope, role play, fetishes, power exchange. If it lights you up and everyone involved said yes, it counts.',
  },
  {
    term: 'BDSM',
    body: 'Bondage and discipline, dominance and submission, sadism and masochism. Six words that mostly come down to one idea: playing with power, sensation, and control on purpose, with agreements in place.',
  },
  {
    term: 'Leather',
    body: 'Part aesthetic, part community, part lineage. Queer leather culture has kept people connected, cared for, and alive for decades, and it carries its own codes of respect and mentorship.',
  },
];

const benefits: { title: string; body: string }[] = [
  {
    title: 'You Get Really Good at Asking',
    body: 'Kink runs on negotiation. Naming what you want, what you do not want, and what might be a maybe is a skill most people never practice. It tends to spill over into the rest of life, in the best way.',
  },
  {
    title: 'Consent Becomes Something You Do',
    body: 'Safewords, check-ins, and limits turn consent from a vague idea into an ongoing conversation. For a lot of queer folks, that is the first time sex has felt truly chosen.',
  },
  {
    title: 'Your Body Gets a Say',
    body: 'Sensation, restraint, and intensity can pull you out of your head and into your body. For people who spend all day monitoring how they come across, that presence can be a relief.',
  },
  {
    title: 'Power on Your Terms',
    body: 'Many queer people grew up with very little control over how they were seen or treated. Playing with power deliberately, and being able to stop it, can feel reparative.',
  },
  {
    title: 'Chosen Family',
    body: 'Munches, leather bars, and play communities are some of the oldest queer spaces we have. Belonging somewhere you do not have to hide is good for your nervous system.',
  },
  {
    title: 'Play Is Allowed to Be Fun',
    body: 'Not everything has to be deep. Kink can just be joyful, silly, and hot. That is a perfectly good reason on its own.',
  },
];

const reasons: { title: string; body: string; link?: { href: string; label: string } }[] = [
  {
    title: 'Shame About What You Want',
    body: 'You came out once and now it feels like there is a second closet. We untangle the messages that told you your desire is too much, too weird, or proof that something is wrong with you.',
  },
  {
    title: 'Telling a Partner',
    body: 'How to bring kink into a relationship, how to hear a partner\'s kink without panicking, and what to do when your interests do not line up. Couples and relationship sessions are available.',
  },
  {
    title: 'Open, Poly & Play Relationships',
    body: 'Play partners, Dom and sub dynamics, polycules, and the jealousy, scheduling, and attachment stuff that comes with them. Your relationship structure is yours to design.',
  },
  {
    title: 'Kink After Trauma',
    body: 'Some survivors find that kink helps them reclaim their bodies. Others notice play stirring up old pain. Both are real. We go at your pace and never assume your kink is a symptom.',
  },
  {
    title: 'Chemsex, Party Play & Substances',
    body: 'When play and substances have become hard to pull apart, we look at what the drug is doing for you without lectures, and at what sober play might feel like.',
    link: { href: '/chemsex-recovery', label: 'Listen to the chemsex and recovery series' },
  },
  {
    title: 'When It Stops Feeling Good',
    body: 'Drop after a scene, a boundary that got crossed, play that has started to feel compulsive, or a community that turned unsafe. You can talk about it here without anyone telling you to just quit kink.',
  },
];

const tips: string[] = [
  'Talk before you play, not during. Share wants, hard limits, maybes, and anything about your body or health your partner should know.',
  'Pick a safeword and a nonverbal signal, and agree that either one stops everything, no questions, no sulking.',
  'Start smaller than you think you need to. You can always turn it up next time.',
  'Plan aftercare. Water, snacks, a blanket, a cuddle, or quiet time. Ask what each person needs before the scene ends.',
  'Check in the next day too. Drop can show up hours or days later as sadness, irritability, or feeling raw. That is normal and worth naming.',
  'Be honest about substances. Alcohol and drugs blur consent and pain signals, so agree on what is and is not part of the plan.',
  'Find your people. A munch (a casual, clothes-on meetup) is a low-pressure way to meet kinky folks and learn from people with more experience.',
  'You can change your mind. A yes last week, or five minutes ago, is not a yes forever.',
];

const faqs = [
  {
    question: 'Does being kinky mean something is wrong with me?',
    answer:
      'No. Consensual kink is not a mental health problem, and current diagnostic manuals do not treat an unusual interest as a disorder on its own. What matters is whether your sex life feels safe, chosen, and good to you. If it does, there is nothing to fix.',
  },
  {
    question: 'Do I have to talk about kink in therapy?',
    answer:
      'Only if you want to. Plenty of clients come for ADHD, burnout, grief, or relationships and mention kink in passing. The point is that you never have to hide it or explain it to be understood.',
  },
  {
    question: 'Who is this page for?',
    answer:
      'Queer people. That means gay, bi, lesbian, trans, non-binary, and queer folks of every gender, plus their partners. You do not need a label, a title, or any experience to start.',
  },
  {
    question: 'Who will I be working with?',
    answer:
      'Joshua Jonassaint, LCSW (Pennsylvania license CW023073), a queer therapist who is kink-fluent and poly-affirming. Sessions are by secure telehealth anywhere in Pennsylvania.',
  },
  {
    question: 'Will insurance cover it?',
    answer:
      'Yes, in the same way it covers any other therapy here. Queer Pathways is in-network with Aetna, Highmark Blue Cross Blue Shield, and Curative in Pennsylvania. For other plans, Thrizer handles out-of-network reimbursement, or we send a superbill to your insurance for you.',
  },
];

const faqJsonLd = JSON.stringify({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: { '@type': 'Answer', text: faq.answer },
  })),
}).replace(/</g, '\\u003c');

const linkClass = 'font-semibold text-[#D3B127] hover:underline';

export default function KinkAffirmingTherapyPage() {
  return (
    <ClinicalShell title={pageTitle} description={pageDescription}>
      <Head>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqJsonLd }} />
      </Head>
      <div className="mx-auto max-w-5xl px-4 py-16 sm:py-20">
        <header className="mb-12 border-l-4 border-[#D3B127] bg-[#0A1D08] p-6 sm:p-8">
          <p className="mb-3 text-xs font-bold uppercase text-[#D3B127]">Pennsylvania • LCSW CW023073 • Telehealth</p>
          <h1 className="mb-5 text-3xl font-extrabold tracking-normal text-[#CBB26A] sm:text-4xl">
            Kink-Fluent Therapy for Queer People in Pennsylvania
          </h1>
          <p className="max-w-3xl text-lg leading-relaxed text-[#C0BFBC]">
            Your harness is not a red flag. Neither is your collar, your rope, or the thing you have never said out loud. Queer Pathways offers kink-fluent therapy for gay, bi, trans, and queer people anywhere in Pennsylvania, all by secure telehealth. No raised eyebrows, no explaining what a Dom is, and no Ambiguity Tax.
          </p>
          <DoubleOutsiderNote className="mt-4 max-w-3xl" />
        </header>

        <section className="mb-12">
          <h2 className="mb-4 text-2xl font-bold text-[#CBB26A]">What Kink-Fluent Means</h2>
          <p className="text-sm leading-relaxed text-[#C0BFBC]">
            You may have been looking for a kink-affirming therapist. To me, affirming says, &ldquo;I understand a little bit about what you&rsquo;re doing.&rdquo; Kink-fluent says, &ldquo;I speak that language. I know what you&rsquo;re talking about.&rdquo; That&rsquo;s the kind of care you get here.
          </p>
        </section>

        <section>
          <h2 className="mb-6 text-2xl font-bold text-[#CBB26A]">Kink and BDSM, in Plain Words</h2>
          <div className="grid gap-6 md:grid-cols-3">
            {meanings.map((meaning) => (
              <div key={meaning.term} className="somatic-card">
                <h3 className="mb-3 text-xl font-bold text-[#CBB26A]">{meaning.term}</h3>
                <p className="text-sm leading-relaxed text-[#C0BFBC]">{meaning.body}</p>
              </div>
            ))}
          </div>
          <p className="mt-6 text-sm leading-relaxed text-[#C0BFBC]">
            The thread running through all of it is consent. Kink is something people do together, on purpose, with agreements. Abuse is not kink, and kink is not abuse.
          </p>
        </section>

        <section className="mt-12">
          <h2 className="mb-6 text-2xl font-bold text-[#CBB26A]">What Kink Can Give You</h2>
          <div className="grid gap-6 md:grid-cols-2">
            {benefits.map((benefit) => (
              <div key={benefit.title} className="somatic-card">
                <h3 className="mb-3 text-lg font-bold text-[#CBB26A]">{benefit.title}</h3>
                <p className="text-sm leading-relaxed text-[#C0BFBC]">{benefit.body}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-12">
          <h2 className="mb-6 text-2xl font-bold text-[#CBB26A]">What Brings Kinky Queer Folks to Therapy</h2>
          <div className="grid gap-6 md:grid-cols-2">
            {reasons.map((reason) => (
              <div key={reason.title} className="somatic-card">
                <h3 className="mb-3 text-lg font-bold text-[#CBB26A]">{reason.title}</h3>
                <p className="text-sm leading-relaxed text-[#C0BFBC]">{reason.body}</p>
                {reason.link ? (
                  <Link href={reason.link.href} className={`mt-3 inline-block text-sm ${linkClass}`}>
                    {reason.link.label}
                  </Link>
                ) : null}
              </div>
            ))}
          </div>
        </section>

        <section className="mt-12 border border-[#3E6830] bg-[#153009] p-6 sm:p-8">
          <h2 className="mb-4 text-2xl font-bold text-[#CBB26A]">Tips for Exploring Kink With Care</h2>
          <p className="mb-4 text-sm leading-relaxed text-[#C0BFBC]">
            New to it, or coming back after a rough patch? A few things experienced players swear by:
          </p>
          <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed text-[#C0BFBC]">
            {tips.map((tip) => (
              <li key={tip}>{tip}</li>
            ))}
          </ul>
        </section>

        <section className="mt-12">
          <h2 className="mb-4 text-2xl font-bold text-[#CBB26A]">How We Work Together</h2>
          <p className="mb-4 text-sm leading-relaxed text-[#C0BFBC]">
            Sessions are with Joshua Jonassaint, LCSW, a queer therapist who draws on DBT skills and trauma-informed, somatic work. Kink is treated as part of your life, not a problem to solve, so we can get to what you actually came for. Individual sessions are 55 minutes, and couples and relationship sessions are available for partners and polycules.
          </p>
          <p className="text-sm leading-relaxed text-[#C0BFBC]">
            Keep exploring:{' '}
            <Link href="/gay-mens-therapy-pennsylvania" className={linkClass}>
              therapy for gay, bi, and queer men
            </Link>
            ,{' '}
            <Link href="/resources/glossary" className={linkClass}>
              the Queer Pathways glossary
            </Link>
            , or{' '}
            <Link href="/services" className={linkClass}>
              all services and rates
            </Link>
            .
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
