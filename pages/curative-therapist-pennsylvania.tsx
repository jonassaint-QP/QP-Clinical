import Link from 'next/link';
import { InsurancePlanPage } from '../components/InsurancePlanPage';

const faqs = [
  {
    question: 'Do you take Curative?',
    answer:
      'Yes. Queer Pathways is in-network with Curative. Your Curative plan can be used for your first session, individual therapy, and couples therapy when your plan covers it, for sessions held while you are in Pennsylvania.',
  },
  {
    question: 'Is therapy free with Curative?',
    answer:
      'It might be. Many Curative plans have $0 copays and $0 deductibles for in-network care once you complete your Baseline visit. Plans differ, so check your plan or ask Curative, and we will confirm what you owe before you start.',
  },
  {
    question: 'What is the Curative Baseline visit?',
    answer:
      'It is a free check-in that Curative asks adult members to finish within 120 days of their plan starting. If you skip it, your in-network costs can go up a lot. It is done with Curative, not with us, so finish it before or soon after you start therapy.',
  },
  {
    question: 'Does Curative cover couples therapy?',
    answer:
      'It depends on your plan. Many plans only cover couples sessions when the work is tied to one partner\'s diagnosis. Ask Curative if family or couples therapy is covered, and we will go over it with you before you start.',
  },
  {
    question: 'I live outside Pennsylvania. Can I use my Curative plan here?',
    answer:
      'Joshua is licensed in Pennsylvania, so you need to be in Pennsylvania during each session. If you live in Pennsylvania, or are here for school or work, you can use your Curative plan by telehealth.',
  },
];

export default function CurativeTherapistPage() {
  return (
    <InsurancePlanPage
      planName="Curative"
      title="Queer-Affirming Therapist Who Takes Curative in Pennsylvania | Telehealth"
      description="Online therapy with Joshua Jonassaint, LCSW, in-network with Curative. Individual and couples therapy for queer preteens, teens, and adults in Philadelphia and anywhere in PA."
      heading="Queer Therapy That Takes Curative, in Philadelphia and Across Pennsylvania"
      intro={
        <>
          <p>
            Queer Pathways is in-network with Curative. You can use your Curative plan for therapy with Joshua
            Jonassaint, LCSW, an affirming therapist for queer preteens, teens, adults, and couples.
          </p>
          <p>
            All sessions are online, so you can join from{' '}
            <Link href="/philly-queer-therapy" className="font-semibold text-[#D3B127] hover:underline">
              Philadelphia
            </Link>
            ,{' '}
            <Link href="/pittsburgh-queer-therapy" className="font-semibold text-[#D3B127] hover:underline">
              Pittsburgh
            </Link>
            , or anywhere in Pennsylvania.
          </p>
        </>
      }
      planNotes={[
        {
          title: 'Do Your Baseline Visit',
          body: (
            <>
              <p>
                Curative asks adult members to finish a free <strong className="text-[#CBB26A]">Baseline visit</strong>{' '}
                within 120 days of their plan starting.
              </p>
              <p>
                It&apos;s done with Curative, not with us. Finishing it is what keeps in-network care at Curative&apos;s
                lowest cost, so check it off early.
              </p>
            </>
          ),
        },
        {
          title: 'Checking Your Coverage',
          body: (
            <>
              <p>Have your Curative member ID card ready when you book.</p>
              <p>
                You can confirm we&apos;re in-network with the provider search in your Curative member portal or app, or
                by asking your Curative Care Navigator.
              </p>
            </>
          ),
        },
      ]}
      planSections={[
        {
          title: 'What Therapy Might Cost With Curative',
          body: (
            <>
              <p>
                Curative is known for plans with <strong className="text-[#CBB26A]">$0 copays and $0 deductibles</strong>{' '}
                for in-network care, as long as you&apos;ve completed your Baseline visit. For a lot of members, that
                means therapy with an in-network provider like Queer Pathways costs nothing out of pocket.
              </p>
              <p>
                Plans aren&apos;t all the same, though, so we&apos;ll check your benefits with you before your first
                session. No surprise bills, ever.
              </p>
            </>
          ),
        },
        {
          title: 'Gender-Affirming Care and Curative',
          body: (
            <>
              <p>
                If you&apos;re planning gender-affirming surgery, Curative, like most insurance companies, usually asks
                for a letter of support from a mental health professional before it will cover the procedure.
              </p>
              <p>
                Joshua writes these letters from an affirming stance: no waiting periods and no proving you&apos;re
                &ldquo;trans enough.&rdquo; Ask Curative what its policy needs for your procedure, and bring that list to
                your session. Letter fees are on the{' '}
                <Link href="/gfe#additional-services" className="font-semibold text-[#D3B127] hover:underline">
                  Good Faith Estimate
                </Link>
                .
              </p>
            </>
          ),
        },
      ]}
      faqs={faqs}
    />
  );
}
