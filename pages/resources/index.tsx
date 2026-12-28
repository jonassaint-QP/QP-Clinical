import { InteriorPage } from '../../components/InteriorPage';
import Link from 'next/link';
import type { GetStaticProps } from 'next';
import { isLive } from '../../lib/blog';
import { kinkFormsDate } from '../../lib/kink-forms';

const kinkForms = { title: 'Kink Assessment and Sample Contract', description: 'Two forms for adults. Tap your answers, then print them or email them before you sit down to talk.', href: '/resources/kink-assessment', label: 'Fill-in forms' };

const resources = [
{ title: 'My Safety Plan', description: 'A free, fillable worksheet for mapping your warning signs, coping steps, people, and crisis lines. In danger right now? Call 911, or call or text 988.', href: '/resources/safety-plan', label: 'Fillable worksheet' },
{ title: 'Queer Pathways DBT Workbook: the free TL;DR edition', description: 'DBT skills for queer and trans people with ADHD, autism, or both, five pages or less per chapter, with a worksheet for each one.', href: '/resources/dbt-workbook', label: 'Free workbook (PDF)' },
{ title: 'DBT Workbook worksheets, by chapter', description: 'Free fill-in worksheets for every chapter of the Queer Pathways DBT Workbook, one PDF each.', href: '/resources/dbt-workbook-worksheets', label: 'Free worksheets (PDF)' },
{ title: 'Loving Them Out Loud: for parents of trans and non-binary kids', description: 'A free podcast episode, starter guide and live workshop for Pennsylvania parents and caregivers: the language, your own feelings, and scripts for the hard moments.', href: '/resources/loving-them-out-loud', label: 'Parent resource' },
{ title: 'Unmapped Terrain: chemsex and recovery podcast', description: 'A free podcast series for gay, bi, and queer men on why we use, the comedown, consent, sober sex, and harm reduction. No lectures, and no one has to want to stop.', href: '/chemsex-recovery', label: 'Podcast series' },
{ title: 'Fact sheet: ChemSex 1, What Job Is the Drug Doing?', description: 'The fact sheet for ChemSex Series, Episode 1: what job the drug is doing, key facts, the ideas we lean on, and where to get help.', href: '/resources/chemsex-episode-1-fact-sheet', label: 'Episode fact sheet' },
{ title: 'Radical acceptance, a first look: this is my brain', description: 'A short DBT read from Pathways to Presence on making peace with your ADHD, autistic, or AuDHD brain, with a one-breath practice to try right now.', href: '/resources/radical-acceptance', label: 'DBT reading' },
{ title: 'The ADHD Survival Card', description: 'A scannable reference for the neurodivergent, kink-affirming, and chronically overstimulated.', href: '/resources/adhd-survival-card', label: 'Downloadable reference' },
{ title: 'The Thriving Ten', description: 'Practical systems for Double Outsider lives beyond moral effort.', href: '/resources/thriving-ten-rules', label: 'Practice framework' },
{ title: 'Good Faith Estimate', description: 'The current fee schedule, reimbursement architecture, and Good Faith Estimate notice.', href: '/gfe', label: 'Clinical and billing notice' },
{ title: 'Terms of Service', description: 'The practice telehealth scope, emergency limitations, and clinical boundaries.', href: '/terms', label: 'Practice terms' },
{ title: 'Notice of Privacy Practices', description: 'How clinical information and website data are handled across the practice care systems.', href: '/privacy', label: 'Privacy notice' },
];

export default function ResourcesIndexPage({ showKinkForms }: { showKinkForms: boolean }) {
  const shown = showKinkForms ? [kinkForms, ...resources] : resources;
  return (
    <InteriorPage
      title="Useful things to keep close."
      description="A practical library of Queer Pathways resources, clinical notices, and somatic scaffolding tools."
      eyebrow="Queer Pathways resource library"
      introduction="A small library for the work of making life more legible: practical scaffolding, clear practice notices, and language that respects your existing architecture."
      sections={shown.map((resource) => ({
        title: resource.title,
        body: (
          <div>
            <p>{resource.description}</p>
            <Link href={resource.href} className="mt-3 inline-block font-bold text-[#D3B127] hover:underline">Open resource</Link>
          </div>
        ),
      }))}
    />
  );
}

export const getStaticProps: GetStaticProps = async () => ({ props: { showKinkForms: isLive(kinkFormsDate) } });
