import Link from 'next/link';
import { ClinicalShell } from '../components/ClinicalShell';
import { DoubleOutsiderNote } from '../components/DoubleOutsiderNote';

export default function ServicesPage() {
  const scrollToBookingWidget = () => {
    window.location.href = '/#therapy-notes-widget';
  };

  return (
    <ClinicalShell
      title="Individual & Couples Therapy for Queer Preteens, Teens & Adults in PA | Queer Pathways"
      description="Telehealth individual and couples therapy for gay, bi, trans, and queer preteens, teens, and adults anywhere in Pennsylvania. Trauma, shame, ADHD, burnout, relationships, kink, and gender care."
    >
      <div className="mx-auto max-w-5xl px-4 py-16">
        <div className="mb-12 text-center">
          <h1 className="text-3xl font-extrabold tracking-tight text-[#CBB26A] sm:text-5xl">THREE PATHWAYS. ONE RADICAL PREMISE.</h1>
          <p className="mt-4 text-lg text-[#CCDEE0]">Your identity is not a problem to be managed. We build clinical care around the architecture you already have.</p>
          <p className="mt-4 text-base text-[#C0BFBC]">Individual and couples therapy for gay, bi, trans, and queer preteens, teens, and adults anywhere in Pennsylvania, by secure telehealth. Common reasons people reach out: anxiety, depression, trauma, shame, coming out, relationship and couples issues, ADHD, and burnout.</p>
          <p className="mt-4 text-base text-[#C0BFBC]"><strong className="text-[#CBB26A]">Preteens and teens:</strong> Joshua has 10+ years of treatment experience, including work with teens. Parents and guardians can reach out to book for their child.</p>
          <DoubleOutsiderNote className="mt-4" />
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          <section className="flex flex-col justify-between border border-[#3E6830] bg-[#153009] p-6 shadow-xl">
            <h2 className="mb-3 text-xl font-bold text-[#CBB26A]">1. Specialist Scaffolding</h2>
            <p className="mb-4 text-xs font-semibold text-[#D3B127]">For the ADHD or Autistic Brain Running on Cognitive Friction</p>
            <p className="text-sm leading-relaxed text-[#C0BFBC]">You have the intelligence and drive. What you need is a system that fits how your brain processes. We map executive function at the point of performance, address RSD as a nervous-system pattern, and execute cognitive-load audits.</p>
          </section>
          <section className="flex flex-col justify-between border border-[#3E6830] bg-[#153009] p-6 shadow-xl">
            <h2 className="mb-3 text-xl font-bold text-[#CBB26A]">2. Relational Sovereignty</h2>
            <p className="mb-4 text-xs font-semibold text-[#D3B127]">Kink, Polyamory, Attachment Repair & Desire</p>
            <p className="text-sm leading-relaxed text-[#C0BFBC]">Non-monogamy and kink are not disclosures here; they are data. Kink-fluent care with zero Ambiguity Tax, polyamory and NRE management, attachment repair for the multiply relational brain, and sex therapy for queer bodies.</p>
            <Link href="/kink-affirming-therapy-pennsylvania" className="mt-4 inline-block text-sm font-semibold text-[#D3B127] hover:underline">Kink-fluent therapy</Link>
          </section>
          <section className="flex flex-col justify-between border border-[#3E6830] bg-[#153009] p-6 shadow-xl">
            <h2 className="mb-3 text-xl font-bold text-[#CBB26A]">3. Gender Story Prep</h2>
            <p className="mb-4 text-xs font-semibold text-[#D3B127]">Transition Support with Zero Gatekeeping</p>
            <p className="text-sm leading-relaxed text-[#C0BFBC]">No required regret waiting periods. No proving you are trans enough. We help you articulate your gender story, provide pre-transition exploration, offer readiness letters from an affirming stance, and support post-transition narrative integration.</p>
          </section>
        </div>

        <section className="my-16 border border-[#3E6830] bg-[#153009] p-8 shadow-2xl">
          <h2 className="mb-2 text-center text-3xl font-bold text-[#CBB26A]">DIGNITY INVESTMENT PRICING</h2>
          <p className="mb-8 text-center text-xs text-[#CCDEE0]">Locked through March 30, 2027</p>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[
              ['Individual Intake', '$225', '60 Minutes'],
              ['Individual Therapy', '$150', '55 Minutes'],
              ['Relationship Intake', '$250', '60 Minutes'],
              ['Relationship Therapy', '$200', '55 Minutes'],
              ['Coaching Intake', '$200', 'First Coaching Session'],
              ['Coaching Masterclass', '$150 / $200', '1 Hr / 2 Hr'],
            ].map(([name, price, duration]) => (
              <div key={name} className="border border-[#3E6830] bg-[#0A1D08] p-6 text-center">
                <h3 className="font-bold text-[#CBB26A]">{name}</h3>
                <span className="text-2xl font-extrabold text-[#D3B127]">{price}</span>
                <p className="mt-1 text-xs text-[#C0BFBC]">{duration}</p>
              </div>
            ))}
          </div>
          <div className="mt-8 space-y-2 border-t border-[#3E6830] pt-6 text-xs text-[#C0BFBC]">
            <p><strong className="text-[#CBB26A]">Sliding Scale:</strong> Available. Just ask when you reach out.</p>
            <p><strong className="text-[#CBB26A]">Letters, Records & Court:</strong> Letters and forms (ESA, surgery, FMLA, Workers&apos; Compensation) are $50 for the first page and $25 for each additional page. Records requests are $25. Court-related fees are listed in our <Link href="/gfe#additional-services" className="underline hover:text-[#D3B127]">Good Faith Estimate notice</Link>.</p>
            <p><strong className="text-[#CBB26A]">Insurance & Coverage:</strong> Superbills and invoices are generated directly, and Queer Pathways submits superbills to your insurance on your behalf. In Pennsylvania, active in-network care is maintained with <Link href="/aetna-therapist-pennsylvania" className="underline hover:text-[#D3B127]">Aetna</Link>, <Link href="/highmark-therapist-pennsylvania" className="underline hover:text-[#D3B127]">Highmark BCBS</Link>, and <Link href="/curative-therapist-pennsylvania" className="underline hover:text-[#D3B127]">Curative</Link> via TherapyNotes. For other PPO plans, Thrizer handles out-of-network reimbursement so you don&apos;t have to file claims yourself.</p>
          </div>
        </section>

        <div className="text-center">
          <button type="button" onClick={scrollToBookingWidget} className="btn-somatic-primary text-lg">
            Book Your First Session
          </button>
        </div>
      </div>
    </ClinicalShell>
  );
}