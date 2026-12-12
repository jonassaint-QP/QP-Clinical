import Link from 'next/link';
import { CityTherapyPage, linkClass } from '../components/CityTherapyPage';

export default function PittsburghQueerTherapyPage() {
  return (
    <CityTherapyPage
      title="Queer-Affirming Therapist in Pittsburgh, PA | Telehealth | Takes Highmark"
      description="Affirming online therapy for queer preteens, teens, adults, and couples in Pittsburgh and western Pennsylvania with Joshua Jonassaint, LCSW. In-network with Highmark Blue Cross Blue Shield, Aetna, and Curative."
      eyebrow="Pittsburgh • Western PA • LCSW CW023073 • Telehealth"
      heading="Queer Therapy in Pittsburgh and Western Pennsylvania"
      intro={
        <>
          <p>
            Queer Pathways offers affirming therapy for queer preteens, teens, adults, and couples. Sessions are with
            Joshua Jonassaint, LCSW, and they all happen online, so you can join from anywhere in Pittsburgh.
          </p>
          <p>
            We are in-network with <strong className="text-[#CBB26A]">Highmark Blue Cross Blue Shield</strong>, the plan
            many people in western Pennsylvania have, and with Aetna and Curative.
          </p>
        </>
      }
      areaHeading="Online, Anywhere in the Area"
      areaText={
        <p>
          Whether you are in Lawrenceville, Shadyside, Squirrel Hill, Bloomfield, Oakland, the South Side, or out in
          Allegheny, Butler, Beaver, Washington, or Westmoreland County, you can meet by video from a private space. No
          commute and no waiting room. You just need to be in Pennsylvania during each session. Elsewhere in the state? See{' '}
          <Link href="/philly-queer-therapy" className={linkClass}>
            therapy across Pennsylvania
          </Link>
          .
        </p>
      }
      insuranceText={
        <p>
          See what to ask your plan on the{' '}
          <Link href="/highmark-therapist-pennsylvania" className={linkClass}>
            Highmark page
          </Link>
          , the{' '}
          <Link href="/aetna-therapist-pennsylvania" className={linkClass}>
            Aetna page
          </Link>
          , or the{' '}
          <Link href="/curative-therapist-pennsylvania" className={linkClass}>
            Curative page
          </Link>
          . Out-of-network? Thrizer can handle it, or we send a superbill to your insurance for you.
        </p>
      }
      faqs={[
        {
          question: 'Do you have an office in Pittsburgh?',
          answer:
            'No. All sessions are online by secure video, so you can join from home, work, or anywhere private in Pittsburgh or the rest of Pennsylvania. You need to be in Pennsylvania during each session.',
        },
        {
          question: 'Do you take Highmark?',
          answer:
            'Yes. Queer Pathways is in-network with Highmark Blue Cross Blue Shield, Aetna, and Curative in Pennsylvania. Out-of-network? Thrizer can handle it, or we send a superbill to your insurance for you.',
        },
      ]}
    />
  );
}
