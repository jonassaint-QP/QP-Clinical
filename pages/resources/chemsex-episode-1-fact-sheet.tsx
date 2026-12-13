import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import type { GetStaticProps } from 'next';
import Head from 'next/head';
import Link from 'next/link';
import { marked } from 'marked';
import { ClinicalShell } from '../../components/ClinicalShell';
import { parseFrontMatter } from '../../lib/blog';
import { formatPostDate } from '../../lib/blog-types';

// The words live in content/fact-sheets/chemsex-01-what-job-is-the-drug-doing.md,
// copied from Joshua's Google Doc "Fact sheet: ChemSex 1, What Job Is the Drug Doing?"
// (2026-12-13). Edit the words there, not here.
const factSheetFile = 'chemsex-01-what-job-is-the-drug-doing.md';
const pageUrl = 'https://queerpathways.org/resources/chemsex-episode-1-fact-sheet';

interface FactSheet {
  title: string;
  series: string;
  byline: string;
  date: string;
  description: string;
  listenUrl: string;
  listenLabel: string;
  html: string;
}

export const getStaticProps: GetStaticProps<{ sheet: FactSheet }> = async () => {
  const source = readFileSync(join(process.cwd(), 'content/fact-sheets', factSheetFile), 'utf8');
  const { fields, body } = parseFrontMatter(source);
  for (const required of ['title', 'series', 'byline', 'date', 'description', 'listenUrl', 'listenLabel']) {
    if (!fields[required]) throw new Error(`content/fact-sheets/${factSheetFile}: missing "${required}" in front matter.`);
  }

  return {
    props: {
      sheet: {
        title: fields.title,
        series: fields.series,
        byline: fields.byline,
        date: fields.date,
        description: fields.description,
        listenUrl: fields.listenUrl,
        listenLabel: fields.listenLabel,
        html: marked.parse(body, { async: false }) as string,
      },
    },
  };
};

export default function ChemsexEpisodeOneFactSheetPage({ sheet }: { sheet: FactSheet }) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: sheet.title,
    description: sheet.description,
    url: pageUrl,
    datePublished: sheet.date,
    author: { '@type': 'Person', name: 'Joshua', url: 'https://queerpathways.org/' },
  };

  return (
    <ClinicalShell title={sheet.title} description={sheet.description}>
      <Head>
        <meta name="robots" content="index, follow" />
        <meta property="og:type" content="article" />
        <meta property="og:title" content={sheet.title} />
        <meta property="og:description" content={sheet.description} />
        <meta property="og:url" content={pageUrl} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }} />
      </Head>

      <article className="mx-auto max-w-3xl px-4 py-16 sm:py-20">
        <p className="mb-6 text-sm">
          <Link href="/resources/library" className="text-[#CCDEE0] hover:text-[#CBB26A]">&larr; Back to the Resource Library</Link>
        </p>
        <header className="mb-10 border-l-4 border-[#D3B127] bg-[#0A1D08] p-6 sm:p-8">
          <p className="mb-3 text-xs font-bold uppercase text-[#D3B127]">{sheet.series}</p>
          <h1 className="mb-4 text-3xl font-extrabold tracking-normal text-[#CBB26A] sm:text-4xl">{sheet.title}</h1>
          <p className="text-sm text-[#C0BFBC]">{sheet.byline}. {formatPostDate(sheet.date)}.</p>
          <p className="mt-5">
            <a href={sheet.listenUrl} target="_blank" rel="noopener noreferrer" className="font-bold text-[#D3B127] underline">
              {sheet.listenLabel}
            </a>
          </p>
        </header>

        <div className="blog-prose" dangerouslySetInnerHTML={{ __html: sheet.html }} />

        <aside className="mt-12 border-t border-[#3E6830] pt-10 text-center">
          <p className="mb-6 text-lg font-bold text-[#CBB26A]">Adjourn the courtroom. Book your intake assessment.</p>
          <a href="/#therapy-notes-widget" className="btn-somatic-primary">Book your intake assessment</a>
        </aside>
      </article>
    </ClinicalShell>
  );
}
