// Sign-up call for early (beta) readers of Pathways to Presence.
// The button opens a Google Form in the Queer Pathways account, so the site
// stores nothing and needs no CSP change. Sign-ups close January 15, 2027:
// after that, remove this component from pages/book/index.tsx and [slug].tsx.

const formUrl =
  'https://docs.google.com/forms/d/e/1FAIpQLSeEvaJefGX7OUyo7he22sUI72zpzf0doL0N5JgRFWWoxI7u0Q/viewform';

export default function EarlyReaderCall() {
  return (
    <section
      id="early-readers"
      aria-labelledby="early-readers-heading"
      className="mt-12 scroll-mt-24 border border-[#D3B127] bg-[#153009] p-6 sm:p-8"
    >
      <h2 id="early-readers-heading" className="text-2xl font-bold text-[#CBB26A]">Come Read My Book Early</h2>
      <p className="mt-3 leading-relaxed text-[#C0BFBC]">
        I&apos;m looking for about 10 honest readers. I&apos;d love queer and neurodivergent adults, and a few therapists too.
        You don&apos;t need to be a writer. You just need to tell me the truth, even when it stings a little.
      </p>
      <p className="mt-3 leading-relaxed text-[#C0BFBC]">
        Sign up by January 15. You&apos;ll get the first three chapters on January 22, and feedback is due March 5.
        The book talks about trauma, so take care of yourself and stop any time you need to.
      </p>
      <a href={formUrl} target="_blank" rel="noopener noreferrer" className="btn-somatic-primary mt-6">
        Sign up to read early
      </a>
      <p className="mt-4 text-xs text-[#C0BFBC]/70">
        Opens a Google Form in a new tab. If you&apos;re a current or past client of mine, I can&apos;t have you as an early reader.
        That&apos;s to protect you and our work together.
      </p>
    </section>
  );
}
