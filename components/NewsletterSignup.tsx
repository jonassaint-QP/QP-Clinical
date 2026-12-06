// Newsletter signup for "Pathways to Connection", Joshua's Substack.
// Substack keeps the subscriber list and sends the emails. This form sends the
// visitor to Substack's own subscribe page (new tab) with their email filled in,
// so the site stores nothing and needs no new service or CSP change.
// Subscribers can be seen and exported in Substack under Dashboard > Subscribers.

export const substackHome = 'https://queerpathways.substack.com/';
const substackSubscribe = 'https://queerpathways.substack.com/subscribe';

interface NewsletterSignupProps {
  id?: string;
  heading?: string;
  blurb?: string;
  // "band" is the full-width strip above the footer; "card" sits inside a page.
  variant?: 'band' | 'card';
}

export default function NewsletterSignup({
  id = 'newsletter',
  heading = 'Get Pathways to Connection in your inbox',
  blurb = 'Free notes on queer life, trauma, ADHD, relationships and healing from Joshua. No spam, no therapy homework, unsubscribe anytime.',
  variant = 'card',
}: NewsletterSignupProps) {
  const inputId = `${id}-email`;
  const wrapper =
    variant === 'band'
      ? 'border-t border-[#3E6830] bg-[#153009] px-4 py-10'
      : 'border border-[#3E6830] bg-[#153009] p-6 sm:p-8';

  return (
    <section aria-labelledby={`${id}-heading`} className={wrapper}>
      <div className={variant === 'band' ? 'mx-auto max-w-3xl text-center' : ''}>
        <h2 id={`${id}-heading`} className="text-2xl font-bold text-[#CBB26A]">{heading}</h2>
        <p className="mt-3 text-sm leading-relaxed text-[#C0BFBC]">{blurb}</p>
        <form
          action={substackSubscribe}
          method="get"
          target="_blank"
          className={`mt-5 flex flex-col gap-3 sm:flex-row ${variant === 'band' ? 'sm:justify-center' : ''}`}
        >
          <label htmlFor={inputId} className="sr-only">Email address</label>
          <input
            id={inputId}
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="you@example.com"
            className="w-full rounded-none border border-[#3E6830] bg-[#020501] px-4 py-3 text-sm text-[#C0BFBC] placeholder:text-[#C0BFBC]/50 focus:border-[#CCDEE0] focus:outline-none sm:max-w-sm"
          />
          <button type="submit" className="btn-somatic-primary whitespace-nowrap">Subscribe free</button>
        </form>
        <p className="mt-3 text-xs text-[#C0BFBC]/70">
          Opens Substack to confirm. Please don&apos;t share clinical details by email; the newsletter isn&apos;t a way to reach your therapist. In crisis? Call or text 988.
        </p>
      </div>
    </section>
  );
}
