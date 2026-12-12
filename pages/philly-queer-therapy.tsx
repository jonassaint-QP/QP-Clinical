import Link from 'next/link';
import { CityTherapyPage, linkClass } from '../components/CityTherapyPage';

export default function PhillyQueerTherapyPage() {
  return (
    <CityTherapyPage
      title="Queer-Affirming Therapist in Pennsylvania | Philadelphia & Statewide Telehealth"
      description="Affirming online therapy for queer preteens, teens, adults, and couples anywhere in Pennsylvania, from Philadelphia to Pittsburgh, with Joshua Jonassaint, LCSW. In-network with Aetna, Curative, and Highmark Blue Cross Blue Shield."
      eyebrow="Statewide • Pennsylvania • LCSW CW023073 • Telehealth"
      heading="Queer Therapy Anywhere in Pennsylvania"
      intro={
        <>
          <p>
            Queer Pathways offers affirming therapy for queer preteens, teens, adults, and couples. Sessions are with
            Joshua Jonassaint, LCSW, and they all happen online, so you can join from anywhere in the state.
          </p>
          <p>
            We are in-network with <strong className="text-[#CBB26A]">Aetna</strong>,{' '}
            <strong className="text-[#CBB26A]">Highmark Blue Cross Blue Shield</strong>, and{' '}
            <strong className="text-[#CBB26A]">Curative</strong>.
          </p>
        </>
      }
      extraReasons={[
        {
          title: 'Gay, Bi & Queer Men',
          body: (
            <>
              Shame, dating apps, chemsex, kink, and open relationships, with no explaining. See{' '}
              <Link href="/gay-mens-therapy-philadelphia" className={linkClass}>
                therapy for gay, bi &amp; queer men in Philadelphia
              </Link>
              .
            </>
          ),
        },
      ]}
      areaHeading="Online, Anywhere in Pennsylvania"
      areaText={
        <>
          <p className="mb-3">
            Philadelphia and the suburbs, including Center City, the Gayborhood, South Philly, West Philly, Fishtown, the
            Main Line, and Delaware, Bucks, and Montgomery County. Pittsburgh and western PA. Harrisburg, Lancaster, York,
            Reading, Allentown and the Lehigh Valley, Scranton and Wilkes-Barre, State College, and Erie.
          </p>
          <p>
            Wherever you are, you meet by video from a private space. No commute and no waiting room. You just need to be in
            Pennsylvania during each session. In western PA? See{' '}
            <Link href="/pittsburgh-queer-therapy" className={linkClass}>
              therapy in Pittsburgh
            </Link>
            .
          </p>
        </>
      }
      insuranceText={
        <>
          <p>
            <strong className="text-[#CBB26A]">Have Blue Cross?</strong> Check the front of your card. Most Blue Cross cards
            in the Philadelphia area are from Independence Blue Cross (IBX). We are in-network with Highmark, not IBX, right now.
          </p>
          <p>
            See what to ask your plan on the{' '}
            <Link href="/aetna-therapist-pennsylvania" className={linkClass}>
              Aetna page
            </Link>
            , the{' '}
            <Link href="/highmark-therapist-pennsylvania" className={linkClass}>
              Highmark page
            </Link>
            , or the{' '}
            <Link href="/curative-therapist-pennsylvania" className={linkClass}>
              Curative page
            </Link>
            . Out-of-network, including IBX? Thrizer can handle it, or we send a superbill to your insurance for you.
          </p>
        </>
      }
      faqs={[
        {
          question: 'Do you have an office?',
          answer:
            'No. All sessions are online by secure video, so you can join from home, work, or anywhere private in Pennsylvania. You need to be in Pennsylvania during each session.',
        },
        {
          question: 'Do you take Independence Blue Cross (IBX)?',
          answer:
            'Not right now. We are in-network with Aetna, Highmark Blue Cross Blue Shield, and Curative. If your IBX plan has out-of-network benefits, Thrizer can handle it, or we send a superbill to your insurance for you.',
        },
      ]}
    />
  );
}
