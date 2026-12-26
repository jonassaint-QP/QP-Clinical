import Link from 'next/link';
import type { ReactNode } from 'react';
import { ClinicalShell } from '../components/ClinicalShell';

const linkClass = 'font-semibold text-[#D3B127] hover:underline';

// Only list articles that are already published, so no link leads to a missing page.
const articles: { href: string; title: string; body: string }[] = [
  {
    href: '/blog/nothing-here-is-broken-only-unmapped',
    title: 'Nothing Here Is Broken, Only Unmapped',
    body: 'What we believe, who we work with and how therapy here works.',
  },
  {
    href: '/blog/nobody-gets-to-assign-who-you-are',
    title: 'Nobody Gets to Assign Who You Are',
    body: 'Gender, masculinity and what hiding does to you.',
  },
  {
    href: '/blog/the-6-levels-of-validation',
    title: 'The 6 Levels of Validation',
    body: 'Why feeling understood matters so much when you rarely are.',
  },
  {
    href: '/blog/consent-before-contact',
    title: 'Consent Before Contact',
    body: 'Dating apps, asking first and being too much for some and too careful for others.',
  },
];

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="border border-[#3E6830] bg-[#153009] p-6 sm:p-8">
      <h2 className="mb-4 text-2xl font-bold text-[#CBB26A]">{title}</h2>
      <div className="space-y-4 leading-relaxed text-[#C0BFBC]">{children}</div>
    </section>
  );
}

export default function DoubleOutsiderPage() {
  return (
    <ClinicalShell
      title="What Is a Double Outsider? | Queer Pathways"
      description="Queer and neurodivergent, in a world built for neither. What a Double Outsider is, what hiding both costs, and what therapy can do. Telehealth in Pennsylvania."
    >
      <div className="mx-auto max-w-4xl px-4 py-16 sm:py-20">
        <header className="mb-10 border-l-4 border-[#D3B127] bg-[#0A1D08] p-6 sm:p-8">
          <h1 className="mb-5 text-3xl font-extrabold tracking-normal text-[#CBB26A] sm:text-4xl">
            What Is a Double Outsider?
          </h1>
          <p className="text-lg leading-relaxed text-[#C0BFBC]">
            A Double Outsider is someone who is queer and neurodivergent, in a world built for neither. You&apos;re too
            loud for the boardroom, but too buttoned up for the protest.
          </p>
        </header>

        <div className="space-y-8">
          <Section title="What It Feels Like">
            <p>
              You walk into a room and start reading it. Who is safe here? How much of me can I show? At work, you might
              hide who you love and how your brain works. In queer spaces, you might feel at home until the music, the
              lights and the small talk get to be too much.
            </p>
            <p>So you change a little for each room. Most rooms only ever get to see part of you.</p>
            <p>
              Both parts of you can be hidden, and being found out can change your relationships or be costly. Hiding can
              keep you safe in the moment. But doing it all day, for two reasons at once, wears you out.
            </p>
            <p>
              It isn&apos;t only a weight, though. All that time reading rooms can sharpen your eye for people. It can
              build a quick, flexible mind too.
            </p>
          </Section>

          <Section title="How It Fits Under Minority Stress">
            <p>
              The Double Outsider sits under a bigger umbrella called minority stress. That&apos;s the extra stress that
              comes from being treated as different, again and again. The idea comes from the work of researcher Ilan
              Meyer.
            </p>
            <p>
              Some of that stress comes from outside, like a slur or being turned away. Some of it you carry inside, like
              waiting to be rejected or hiding who you are. A Double Outsider can carry both kinds for being queer, and
              then again for being neurodivergent.
            </p>
            <p>
              Other people have used the words &ldquo;double outsider&rdquo; before, in different ways. At Queer Pathways, it
              means someone who is queer and neurodivergent.
            </p>
            <p>
              You can read more in our{' '}
              <Link href="/resources/glossary#double-outsider" className={linkClass}>
                glossary
              </Link>
              .
            </p>
          </Section>

          <Section title="Why Joshua Does This Work">
            <blockquote className="space-y-4 border-l-4 border-[#D3B127] pl-5 text-[#CCDEE0]">
              <p>
                I know what it&apos;s like to be on the outside. And I know what it&apos;s like to be on the outside in
                more than one way at once.
              </p>
              <p>I&apos;m not writing about it from far away. I live it.</p>
            </blockquote>
            <p>
              That&apos;s Joshua Jonassaint, LCSW, the founder of Queer Pathways. Read{' '}
              <Link href="/philosophy#about" className={linkClass}>
                more of Joshua&apos;s story
              </Link>
              .
            </p>
          </Section>

          <Section title="What Therapy Can Do">
            <p>
              Therapy won&apos;t make you less queer or less neurodivergent. That isn&apos;t the goal. Nothing here is
              broken, only unmapped.
            </p>
            <p>
              You don&apos;t have to explain either part of yourself first. From there, we can look at what hiding has
              cost you, and where you might want to stop. We use skills from Dialectical Behavior Therapy (DBT) for the
              moments when feelings get big. With couples, we use Emotionally Focused Therapy (EFT) to look at the needs
              under the fights.
            </p>
            <p>You choose who gets to see all of you, and when.</p>
          </Section>

          <Section title="Keep Reading">
            <ul className="space-y-4">
              {articles.map((article) => (
                <li key={article.href}>
                  <Link href={article.href} className={linkClass}>
                    {article.title}
                  </Link>
                  <p className="text-sm">{article.body}</p>
                </li>
              ))}
            </ul>
          </Section>
        </div>

        <aside className="mt-12 border-t border-[#3E6830] pt-10 text-center">
          <h2 className="mb-4 text-2xl font-bold text-[#CBB26A]">Start With an Intake Assessment</h2>
          <p className="mx-auto mb-6 max-w-2xl text-[#C0BFBC]">
            Your first session is a 60-minute intake assessment, online, from anywhere in Pennsylvania. We&apos;ll talk
            about what brings you here and what you want to change. You will hear back within 7 business days of reaching
            out.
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
