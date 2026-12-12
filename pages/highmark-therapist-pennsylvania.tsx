import Link from 'next/link';
import { InsurancePlanPage } from '../components/InsurancePlanPage';

const faqs = [
  {
    question: 'Do you take Highmark Blue Cross Blue Shield?',
    answer:
      'Yes. Queer Pathways is in-network with Highmark Blue Cross Blue Shield in Pennsylvania. Your Highmark plan can be used for your first session, individual therapy, and couples therapy when your plan covers it.',
  },
  {
    question: 'My card says Independence Blue Cross. Is that the same as Highmark?',
    answer:
      'No. Independence Blue Cross (IBX) is a different company, and most Blue Cross cards in Philadelphia and its suburbs are from IBX. We are not in-network with IBX right now. If your IBX plan has out-of-network benefits, you can still use Thrizer or a superbill.',
  },
  {
    question: 'Do I need to live near Pittsburgh or Philadelphia?',
    answer:
      'No. All sessions are online, so you can be anywhere in Pennsylvania. You need to be in Pennsylvania during each session.',
  },
  {
    question: 'Does Highmark cover couples therapy?',
    answer:
      'It depends on your plan. Many plans only cover couples sessions when the work is tied to one partner\'s diagnosis. Ask Highmark if family or couples therapy is covered, and we will go over it with you before you start.',
  },
  {
    question: 'What if my Blue Cross plan is from another state?',
    answer:
      'Call the member number on your card and ask if you can see a Highmark in-network provider in Pennsylvania by telehealth. You need to be in Pennsylvania during each session.',
  },
  {
    question: 'I have a Highmark plan through the ACA marketplace (Pennie). Can I use it?',
    answer:
      'Check with Highmark first. Marketplace plans often use a smaller network than employer plans. Call the member number on your card and ask if Joshua Jonassaint, LCSW, is in-network for your specific plan.',
  },
];

export default function HighmarkTherapistPage() {
  return (
    <InsurancePlanPage
      planName="Highmark"
      title="Queer-Affirming Therapist Who Takes Highmark BCBS in Pennsylvania | Telehealth"
      description="Online therapy with Joshua Jonassaint, LCSW, in-network with Highmark Blue Cross Blue Shield in Pennsylvania. Individual and couples therapy for queer preteens, teens, and adults anywhere in PA."
      heading="Queer Therapy That Takes Highmark Blue Cross Blue Shield, Anywhere in Pennsylvania"
      intro={
        <>
          <p>
            Queer Pathways is in-network with Highmark Blue Cross Blue Shield in Pennsylvania. You can use your Highmark
            plan for therapy with Joshua Jonassaint, LCSW, an affirming therapist for queer preteens, teens, adults, and couples.
          </p>
          <p>
            All sessions are online, so you can join from{' '}
            <Link href="/pittsburgh-queer-therapy" className="font-semibold text-[#D3B127] hover:underline">
              Pittsburgh
            </Link>
            , Erie, Harrisburg, Philadelphia, or anywhere in between.
          </p>
        </>
      }
      planNotes={[
        {
          title: 'Highmark or Independence Blue Cross?',
          body: (
            <>
              <p>
                Look at the front of your card. In Philadelphia and its suburbs, most Blue Cross cards are from{' '}
                <strong className="text-[#CBB26A]">Independence Blue Cross (IBX)</strong>, which is a different company.
              </p>
              <p>
                We are in-network with Highmark, not IBX. If you have IBX, you may still be able to use out-of-network
                benefits through Thrizer or a superbill (see below).
              </p>
            </>
          ),
        },
        {
          title: 'Checking Your Coverage',
          body: (
            <>
              <p>Have your Highmark member ID card ready when you book.</p>
              <p>If your Blue Cross plan is from another state, call the number on your card to ask how it works in Pennsylvania.</p>
            </>
          ),
        },
      ]}
      planSections={[
        {
          title: 'Highmark Across Pennsylvania',
          body: (
            <>
              <p>
                Highmark is based in Pittsburgh and is the main Blue Cross plan in western and central Pennsylvania. If
                you&apos;re in Pittsburgh, Erie, Altoona, State College, Harrisburg, or the Lehigh Valley, there&apos;s a
                good chance your card says Highmark.
              </p>
              <p>
                Because every session is online, you don&apos;t have to live near us. You can use your Highmark plan from
                anywhere in the state, as long as you&apos;re in Pennsylvania during each session. See{' '}
                <Link href="/pittsburgh-queer-therapy" className="font-semibold text-[#D3B127] hover:underline">
                  therapy in Pittsburgh
                </Link>{' '}
                or{' '}
                <Link href="/philly-queer-therapy" className="font-semibold text-[#D3B127] hover:underline">
                  therapy across Pennsylvania
                </Link>
                .
              </p>
            </>
          ),
        },
        {
          title: 'Blue Cross Plans From Other States',
          body: (
            <>
              <p>
                If you have a Blue Cross Blue Shield plan from another state, for example through a national employer, it
                may let you see Highmark providers in Pennsylvania at in-network rates. The three letters before your member
                ID tell your plan where you&apos;re covered.
              </p>
              <p>
                Call the member number on your card, say you want to see a Highmark in-network provider in Pennsylvania by
                telehealth, and ask how your plan covers it.
              </p>
            </>
          ),
        },
        {
          title: 'Gender-Affirming Care and Highmark',
          body: (
            <>
              <p>
                If you&apos;re planning gender-affirming surgery, Highmark, like most insurance companies, usually asks for a
                letter of support from a mental health professional before it will cover the procedure.
              </p>
              <p>
                Joshua writes these letters from an affirming stance: no waiting periods and no proving you&apos;re
                &ldquo;trans enough.&rdquo; Ask Highmark what its policy needs for your procedure, and bring that list to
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
