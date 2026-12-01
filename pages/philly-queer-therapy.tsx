import Link from 'next/link';
import { InteriorPage } from '../components/InteriorPage';

export default function PhillyQueerTherapyPage() {
  return (
    <InteriorPage
      title="LGBTQ+ Therapist in Philadelphia & Across Pennsylvania"
      description="Gay-affirming, LGBTQ+ telehealth therapy for preteens, teens, and adults in Philadelphia and anywhere in Pennsylvania. Individual and couples sessions with Joshua Jonassaint, LCSW. In-network with Aetna and Highmark BCBS."
      eyebrow="Pennsylvania • LCSW CW023073"
      introduction="Queer and gay-affirming telehealth for preteens, teens, and adults in Philadelphia, the surrounding counties, and across Pennsylvania navigating executive burnout, RSD, gender story integration, and relational complexity."
      sections={[
        { title: 'Philadelphia & Pennsylvania Scope', body: <p>Clinical services are available by encrypted telehealth to eligible clients physically located in Pennsylvania at the time of care, whether you are in Center City, the Gayborhood, South Philly, West Philly, Fishtown, the Main Line, Delaware, Bucks, or Montgomery County, or anywhere else in the state.</p> },
        { title: 'Specialist Pathways', body: <p>Care includes individual therapy for gay, bi, trans, and queer preteens, teens, and adults, couples and relationship therapy, intake assessment, and somatic scaffolding tailored to executive and sensory load. Gay, bi, or queer man? See <Link href="/gay-mens-therapy-philadelphia" className="font-semibold text-[#D3B127] hover:underline">therapy for gay, bi &amp; queer men in Philadelphia</Link>.</p> },
      ]}
      note="In-network with Aetna and Highmark Blue Cross Blue Shield in Pennsylvania; out-of-network plans are supported through Thrizer or superbills. Sliding scale available. Clinical availability depends on fit, licensure scope, and the Pennsylvania capacity limit."
    />
  );
}
