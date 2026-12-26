import Link from 'next/link';
import { CityTherapyPage, linkClass } from '../components/CityTherapyPage';
import { doubleOutsiderFaq } from '../lib/faqs';

// The one location page. It replaced the Philadelphia and Pittsburgh pages on 2026-12-14
// (both now redirect here). Clients can be anywhere in Pennsylvania, so no city leads.
export default function PennsylvaniaQueerTherapyPage() {
  return (
    <CityTherapyPage
      title="Queer-Affirming Therapist in Pennsylvania | Statewide Telehealth | Queer Pathways"
      description="Affirming online therapy for queer preteens, teens, adults, and couples anywhere in Pennsylvania with Joshua Jonassaint, LCSW. In-network with Aetna, Highmark, and Curative."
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
              <Link href="/gay-mens-therapy-pennsylvania" className={linkClass}>
                therapy for gay, bi &amp; queer men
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
            Big city, small town, or somewhere in between: east, west, or central Pennsylvania, it doesn&apos;t matter
            where you live.
          </p>
          <p>
            You meet by video from a private space. No commute and no waiting room. You just need to be in Pennsylvania
            during each session.
          </p>
        </>
      }
      insuranceText={
        <>
          <p>
            <strong className="text-[#CBB26A]">Have Blue Cross?</strong> Check the front of your card. Highmark is the main
            Blue Cross plan in western and central Pennsylvania. Most cards in the southeast are from Independence Blue
            Cross (IBX). We are in-network with Highmark, not IBX, right now.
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
        doubleOutsiderFaq,
        {
          question: 'Do you have an office?',
          answer:
            'No. All sessions are online by secure video, so you can join from home, work, or anywhere private in Pennsylvania. You need to be in Pennsylvania during each session.',
        },
        {
          question: 'Do I need to live in a certain city?',
          answer: 'No. You can live anywhere in Pennsylvania. You just need to be in the state during each session.',
        },
        {
          question: 'Do you take Highmark?',
          answer:
            'Yes. Queer Pathways is in-network with Highmark Blue Cross Blue Shield, Aetna, and Curative in Pennsylvania.',
        },
        {
          question: 'Do you take Independence Blue Cross (IBX)?',
          answer:
            'Not right now. If your IBX plan has out-of-network benefits, Thrizer can handle it, or we send a superbill to your insurance for you.',
        },
      ]}
    />
  );
}
