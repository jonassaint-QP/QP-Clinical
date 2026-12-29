import { Fragment, useEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { flushSync } from 'react-dom';
import type { GetStaticProps } from 'next';
import { ClinicalShell } from '../../components/ClinicalShell';
import { isLive } from '../../lib/blog';
import {
  blankLabels, chokingText, closingQuestions, contractSections, groups, intensities, kinkFormsDate, limits, ownershipAnswers, ownershipNote, sampleComments, topQuestions, years,
} from '../../lib/kink-forms';
import type { Kink, Limit } from '../../lib/kink-forms';

// Nothing typed here is ever sent to Queer Pathways. It stays in the tab unless the visitor turns on
// saving, which keeps it in this browser only (localStorage). Don't add tracking or a form post
// without changing the privacy note on the page.
const saveKey = 'qp-kink-forms';
// Saved answers last two weeks from the last change (Joshua, December 29, 2026).
const saveFor = 14 * 24 * 60 * 60 * 1000;

const description =
  'A kink assessment you can fill out online, print or email, plus a sample power exchange contract. For adults only.';

interface Answer {
  limit?: Limit;
  give?: boolean;
  receive?: boolean;
  years?: number;
  intensity?: string;
  time?: string;
  hands?: string;
  punishment?: boolean;
  preferences?: string[];
  ownership?: string;
  comment?: string;
}
type Answers = Record<string, Answer>;
type Fields = Record<string, string>;
type Tab = 'assessment' | 'contract';

const allKinks = groups.flatMap((g) => g.kinks);
const hasAnswer = (a?: Answer) => Boolean(a && (a.limit || a.give || a.receive || a.years !== undefined || a.intensity || a.time || a.hands || a.punishment || a.preferences?.length || a.ownership || a.comment?.trim()));

const yearsText = (n: number) => (n === 0 ? 'no experience' : n === 1 ? '1 year of experience' : `${n === 5 ? '5 or more' : n} years of experience`);

function describe(a: Answer, kink: Kink) {
  if (kink.preferences) return [...(a.preferences ?? []), a.comment?.trim()].filter(Boolean).join(', ');
  const direction = [a.give && 'give', a.receive && 'receive'].filter(Boolean).join(' and ');
  return [
    a.limit ?? 'Limits not marked, so it is a no until we talk',
    direction,
    a.punishment && 'punishment only',
    a.ownership ? `giving up ownership: ${a.ownership.toLowerCase()}` : '',
    a.hands ? (a.hands === 'Fingers only' ? 'fingers only' : `up to ${a.hands}`) : '',
    a.time ? (a.time === 'Longer' ? 'longer time, so ask me' : `up to ${a.time}`) : '',
    a.intensity ? `intensity up to ${a.intensity.toLowerCase()}` : '',
    a.years === undefined ? '' : yearsText(a.years),
    a.comment?.trim(),
  ].filter(Boolean).join(', ');
}

function assessmentText(answers: Answers, fields: Fields) {
  const lines = ['KINK ASSESSMENT'];
  if (fields.name?.trim()) lines.push(`Name: ${fields.name.trim()}`);
  for (const q of topQuestions) if (fields[q.id]?.trim()) lines.push('', q.label.toUpperCase(), fields[q.id].trim());
  lines.push('', 'MY RULES', fields.rules?.trim() || 'None written yet');
  for (const g of groups) {
    const done = g.kinks.filter((k) => hasAnswer(answers[k.id]));
    if (done.length) lines.push('', g.title.toUpperCase(), ...done.map((k) => `${k.name}: ${describe(answers[k.id], k)}`));
  }
  const blank = allKinks.filter((k) => !hasAnswer(answers[k.id]));
  if (blank.length) lines.push('', 'LEFT BLANK (blank means no until we talk)', blank.map((k) => k.name).join('; '));
  for (const q of closingQuestions) if (fields[q.id]?.trim()) lines.push('', q.label.toUpperCase(), fields[q.id].trim());
  lines.push('', 'My answers can change. I can turn a yes into a no at any time, even in the middle.', '', copyrightText);
  return lines.join('\n');
}

function contractText(blanks: Fields) {
  const body = contractSections.map((s) => `${s.title} ${s.text.replace(/\{(\w+)\+?\}/g, (_, key: string) => blanks[key]?.trim() || '________')}`);
  return ['POWER EXCHANGE CONTRACT', ...body, 'Name: ____________________ Date: __________', 'Name: ____________________ Date: __________', copyrightText].join('\n\n');
}

// The address holds no answers, because browsers keep web addresses in their history. People paste instead.
const webMail = [
  { name: 'Gmail', href: 'https://mail.google.com/mail/?view=cm&fs=1&su=My%20answers' },
  { name: 'Outlook', href: 'https://outlook.live.com/mail/0/deeplink/compose?subject=My%20answers' },
  { name: 'Yahoo Mail', href: 'https://compose.mail.yahoo.com/?subject=My%20answers' },
];
const contactEmail = 'Joshua@QueerPathways.org';
const commentSubject = encodeURIComponent('Comment on the Kink Assessment');
const commentMail = [
  { name: 'Gmail', href: `https://mail.google.com/mail/?view=cm&fs=1&to=${contactEmail}&su=${commentSubject}` },
  { name: 'Outlook', href: `https://outlook.live.com/mail/0/deeplink/compose?to=${contactEmail}&subject=${commentSubject}` },
  { name: 'Yahoo Mail', href: `https://compose.mail.yahoo.com/?to=${contactEmail}&subject=${commentSubject}` },
  { name: 'My Email App', href: `mailto:${contactEmail}?subject=${commentSubject}` },
];
const copiedText = 'Your answers are copied. Paste them into the email, add the address and send it. To paste, press Control and V, or Command and V on a Mac. On a phone, press and hold, then tap Paste.';
const copyFailedText = "Your browser wouldn't copy the answers. Use Print or Save as PDF, then attach the PDF to your email.";

const inputClass = 'border border-[#3E6830] bg-[#020501] px-3 py-2 text-base text-[#CCDEE0] focus:border-[#D3B127] focus:outline-none';

function Choice({ on, onClick, children, label }: { on: boolean; onClick: () => void; children: ReactNode; label?: string }) {
  return (
    <button
      type="button"
      aria-pressed={on}
      aria-label={label}
      onClick={onClick}
      className={`min-h-[44px] min-w-[44px] border px-3 py-2 text-sm font-semibold ${
        on ? 'border-[#D3B127] bg-[#D3B127] text-[#020501]' : 'border-[#3E6830] bg-[#0A1D08] text-[#CCDEE0] hover:border-[#CBB26A]'
      }`}
    >
      {children}
    </button>
  );
}

function KinkRow({ kink, answer, update }: { kink: Kink; answer: Answer; update: (change: Answer) => void }) {
  const addSample = (sample: string) => {
    const comment = answer.comment?.trim() ?? '';
    if (sample && !comment.split(', ').includes(sample)) update({ comment: comment ? `${comment}, ${sample}` : sample });
  };

  return (
    <fieldset className="border-t border-[#3E6830] py-5">
      <legend className="float-left mb-3 w-full font-bold text-[#CCDEE0]">{kink.name}</legend>
      {kink.note ? <p className="clear-both mb-3 text-[#C0BFBC]">{kink.note}</p> : null}
      {kink.preferences ? (
        <div className="clear-both">
          <p className="mb-3 text-[#C0BFBC]">Pick all that fit. Side means you don&rsquo;t top or bottom. Anything you don&rsquo;t pick is a no until you talk.</p>
          <div className="flex flex-wrap gap-2">
            {kink.preferences.map((name) => {
              const picked = answer.preferences ?? [];
              const on = picked.includes(name);
              return <Choice key={name} on={on} onClick={() => update({ preferences: on ? picked.filter((p) => p !== name) : [...picked, name] })}>{name}</Choice>;
            })}
          </div>
        </div>
      ) : (
        <>
      <div className="clear-both flex flex-wrap gap-2">
        {limits.map((limit) => (
          <Choice key={limit} on={answer.limit === limit} onClick={() => update({ limit: answer.limit === limit ? undefined : limit })}>{limit}</Choice>
        ))}
      </div>
      <div className="mt-3 flex flex-wrap items-center gap-x-6 gap-y-3">
        {kink.direction ? (
        <div className="flex gap-2">
          <Choice on={Boolean(answer.give)} onClick={() => update({ give: !answer.give })}>Give</Choice>
          <Choice on={Boolean(answer.receive)} onClick={() => update({ receive: !answer.receive })}>Receive</Choice>
        </div>
        ) : null}
        {kink.punishment ? <Choice on={Boolean(answer.punishment)} onClick={() => update({ punishment: !answer.punishment })}>Punishment only</Choice> : null}
        <div className="flex flex-wrap items-center gap-2">
          <span className="w-full text-xs text-[#C0BFBC] sm:w-auto">Years of experience</span>
          {years.map((name, i) => (
            <Choice key={name} label={yearsText(i)} on={answer.years === i} onClick={() => update({ years: answer.years === i ? undefined : i })}>{name}</Choice>
          ))}
        </div>
      </div>
        </>
      )}
      {kink.ownership ? (
        <div className="mt-4">
          <p className="mb-2 text-[#CCDEE0]">{kink.ownership}</p>
          <div className="flex flex-wrap gap-2">
            {ownershipAnswers.map((name) => (
              <Choice key={name} label={`${kink.ownership} ${name}`} on={answer.ownership === name} onClick={() => update({ ownership: answer.ownership === name ? undefined : name })}>{name}</Choice>
            ))}
          </div>
          <p className="mt-2 text-sm text-[#C0BFBC]">{ownershipNote}</p>
        </div>
      ) : null}
      {kink.hands ? (
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <span className="w-full text-xs text-[#C0BFBC] sm:w-auto">Most hands</span>
          {kink.hands.map((name) => (
            <Choice key={name} label={name === 'Fingers only' ? name : `Up to ${name}`} on={answer.hands === name} onClick={() => update({ hands: answer.hands === name ? undefined : name })}>{name}</Choice>
          ))}
        </div>
      ) : null}
      {kink.times ? (
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <span className="w-full text-xs text-[#C0BFBC] sm:w-auto">Most time</span>
          {kink.times.map((name) => (
            <Choice key={name} label={name === 'Longer' ? 'Longer than that' : `Up to ${name}`} on={answer.time === name} onClick={() => update({ time: answer.time === name ? undefined : name })}>{name}</Choice>
          ))}
        </div>
      ) : null}
      {kink.intensity ? (
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <span className="w-full text-xs text-[#C0BFBC] sm:w-auto">Most intensity</span>
          {intensities.map((name) => (
            <Choice key={name} label={`Intensity up to ${name.toLowerCase()}`} on={answer.intensity === name} onClick={() => update({ intensity: answer.intensity === name ? undefined : name })}>{name}</Choice>
          ))}
        </div>
      ) : null}
      <select
        value=""
        onChange={(e) => addSample(e.target.value)}
        aria-label={`Sample comments for ${kink.name}`}
        className={`mt-3 min-h-[44px] w-full ${inputClass}`}
      >
        <option value="">Pick a sample comment</option>
        {(sampleComments[kink.name] ?? []).map((sample) => <option key={sample} value={sample}>{sample}</option>)}
      </select>
      <input
        type="text"
        value={answer.comment ?? ''}
        onChange={(e) => update({ comment: e.target.value })}
        aria-label={`Comment about ${kink.name}`}
        placeholder="Comment, in your own words"
        autoComplete="off"
        className={`mt-3 w-full ${inputClass}`}
      />
    </fieldset>
  );
}

function ContractBody({ render }: { render: (key: string, long: boolean) => ReactNode }) {
  return (
    <>
      {contractSections.map((s) => (
        <div key={s.title} className="contract-section">
          <strong>{s.title}</strong>{' '}
          {s.text.split(/(\{\w+\+?\})/).map((part, i) => {
            const blank = part.match(/^\{(\w+)(\+?)\}$/);
            return <Fragment key={i}>{blank ? render(blank[1], blank[2] === '+') : part}</Fragment>;
          })}
        </div>
      ))}
    </>
  );
}

const line = (n: number) => '_'.repeat(n);

const copyrightText = `© ${kinkFormsDate.slice(0, 4)} Queer Pathways LLC. All rights reserved. queerpathways.org`;

// A table's head and foot repeat on every printed page.
function PrintPage({ title, children }: { title: string; children: ReactNode }) {
  return (
    <table className="print-sheet">
      <thead>
        <tr>
          <td>
            <div className="print-brand">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/queer-pathways-logo-green.png" alt="" />
              <div><strong>QUEER PATHWAYS</strong><br />queerpathways.org</div>
              <span>{title}</span>
            </div>
          </td>
        </tr>
      </thead>
      <tbody><tr><td>{children}</td></tr></tbody>
      <tfoot>
        <tr>
          <td>
            <div className="print-foot">{copyrightText}<br />Free for your own use. Please don&rsquo;t sell it or share it as your own work.</div>
          </td>
        </tr>
      </tfoot>
    </table>
  );
}

function PrintSheet({ tab, blank, answers, fields, blanks }: { tab: Tab; blank: boolean; answers: Answers; fields: Fields; blanks: Fields }) {
  if (tab === 'contract') {
    return (
      <PrintPage title="Power Exchange Contract">
        <h1>Power Exchange Contract</h1>
        <ContractBody render={(key, long) => ((!blank && blanks[key]?.trim()) ? <u>{blanks[key].trim()}</u> : line(long ? 40 : 18))} />
        <p className="signatures">Name: {line(28)} Date: {line(12)}</p>
        <p className="signatures">Name: {line(28)} Date: {line(12)}</p>
        <p className="fine">A sample from Queer Pathways, queerpathways.org. It is not legal advice, and it is not therapy. Adults only.</p>
      </PrintPage>
    );
  }
  const left = allKinks.filter((k) => !hasAnswer(answers[k.id]));
  return (
    <PrintPage title="Kink Assessment">
      <h1>Kink Assessment</h1>
      <p>Name: {(!blank && fields.name?.trim()) || line(30)}</p>
      <div className="print-top">
        {topQuestions.map((q) => <p key={q.id} className="keep-lines"><strong>{q.label}:</strong> {(!blank && fields[q.id]?.trim()) || line(40)}</p>)}
      </div>
      <h2>My Rules</h2>
      <p className="keep-lines">{(!blank && fields.rules?.trim()) || `${line(80)}\n${line(80)}\n${line(80)}`}</p>
      {blank ? (
        <p className="fine">Circle one limit on each line. G means give and R means receive. The numbers are years of experience, and 0 means none. Blank means no until you talk.</p>
      ) : null}
      {groups.map((g) => {
        const shown = blank ? g.kinks : g.kinks.filter((k) => hasAnswer(answers[k.id]));
        if (!shown.length) return null;
        return (
          <section key={g.title}>
            <h2>{g.title}</h2>
            {shown.map((k) => (
              <p key={k.id} className="kink-line">
                <strong>{k.name}:</strong>{' '}
                {blank && k.preferences ? <>{k.preferences.join(' / ')}<br />Comment: {line(66)}</> : blank ? <>{limits.join(' | ')} &nbsp; {k.direction ? <>G / R &nbsp;</> : null} {years.join(' ')}{k.punishment ? <> &nbsp; Punishment only</> : null}{k.ownership ? <><br />{k.ownership} {ownershipAnswers.join(' / ')}</> : null}{k.hands ? <><br />Most hands: {k.hands.join(' / ')}</> : null}{k.times ? <><br />Most time: {k.times.join(' / ')}</> : null}{k.intensity ? <><br />Most intensity: {intensities.join(' / ')}</> : null}<br />Comment: {line(66)}</> : describe(answers[k.id], k)}
              </p>
            ))}
          </section>
        );
      })}
      {!blank && left.length ? (
        <section>
          <h2>Left Blank</h2>
          <p>Blank means no until we talk. {left.map((k) => k.name).join('; ')}.</p>
        </section>
      ) : null}
      <h2>Choking</h2>
      <p>Choking means pressing on the neck. There is no safe way to choke somebody.</p>
      {closingQuestions.map((q) => (blank || fields[q.id]?.trim() ? (
        <section key={q.id}>
          <h2>{q.label}</h2>
          <p className="keep-lines">{blank ? `${line(80)}\n${line(80)}` : fields[q.id].trim()}</p>
        </section>
      ) : null))}
      <p>Your answers can change. You can turn a yes into a no at any time, even in the middle.</p>
      <p className="fine">From Queer Pathways, queerpathways.org. A way to start talking, not a promise to do anything. Adults only.</p>
    </PrintPage>
  );
}

export default function KinkAssessmentPage() {
  const [adult, setAdult] = useState(false);
  const [tab, setTab] = useState<Tab>('assessment');
  const [answers, setAnswers] = useState<Answers>({});
  const [fields, setFields] = useState<Fields>({});
  const [blanks, setBlanks] = useState<Fields>({});
  const [printBlank, setPrintBlank] = useState(false);
  const [canShare, setCanShare] = useState(false);
  const [message, setMessage] = useState('');
  const [showEmail, setShowEmail] = useState(false);
  const [showComment, setShowComment] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saveNote, setSaveNote] = useState('');
  const openingEmail = useRef(false);

  const dirty = Object.values(answers).some(hasAnswer) || [...Object.values(fields), ...Object.values(blanks)].some((v) => v.trim());

  useEffect(() => setCanShare(typeof navigator.share === 'function'), []);
  useEffect(() => {
    if (!dirty || saving) return undefined;
    const warn = (event: BeforeUnloadEvent) => {
      if (!openingEmail.current) event.preventDefault();
    };
    window.addEventListener('beforeunload', warn);
    return () => window.removeEventListener('beforeunload', warn);
  }, [dirty, saving]);
  useEffect(() => {
    if (!saving) return;
    try {
      localStorage.setItem(saveKey, JSON.stringify({ at: Date.now(), answers, fields, blanks }));
    } catch {
      setSaving(false);
      setSaveNote("This browser won't save your answers. Print them or email them before you leave.");
    }
  }, [saving, answers, fields, blanks]);

  // Saved answers come back only after the age check, so they don't show on their own.
  const enter = () => {
    setAdult(true);
    try {
      const saved = JSON.parse(localStorage.getItem(saveKey) ?? 'null');
      if (!saved) return;
      if (!(Date.now() - saved.at < saveFor)) {
        localStorage.removeItem(saveKey);
        setSaveNote('Your saved answers were more than two weeks old, so we deleted them from this device.');
        return;
      }
      setAnswers(saved.answers ?? {});
      setFields(saved.fields ?? {});
      setBlanks(saved.blanks ?? {});
      setSaving(true);
      setSaveNote('Welcome back. Your saved answers are here.');
    } catch {
      // Storage can be blocked or damaged. The form still works without it.
    }
  };

  const startSaving = () => {
    setSaving(true);
    setSaveNote('Saving is on. You can close this page and come back to it here.');
  };

  const forget = () => {
    try {
      localStorage.removeItem(saveKey);
    } catch {
      // Nothing was saved.
    }
    setSaving(false);
  };

  const stopSaving = () => {
    forget();
    setSaveNote('Saving is off, and the saved copy is gone from this device. Your answers are still on this page until you close it.');
  };

  const title = tab === 'assessment' ? 'Kink Assessment' : 'Power Exchange Contract';
  const text = () => (tab === 'assessment' ? assessmentText(answers, fields) : contractText(blanks));
  const setField = (id: string, value: string) => setFields((old) => ({ ...old, [id]: value }));
  const setBlank = (id: string, value: string) => setBlanks((old) => ({ ...old, [id]: value }));

  const print = (blank: boolean) => {
    flushSync(() => setPrintBlank(blank));
    window.print();
    setPrintBlank(false);
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text());
      return true;
    } catch {
      return false;
    }
  };

  // Opening a mail link can look like leaving the page, so skip the warning for a moment.
  const openMail = (link: string) => {
    openingEmail.current = true;
    window.location.href = link;
    window.setTimeout(() => { openingEmail.current = false; }, 1000);
  };

  const email = async () => {
    const direct = `mailto:?subject=${encodeURIComponent(title)}&body=${encodeURIComponent(text())}`;
    // Many mail apps cut off a long link, so a long form is copied for pasting instead.
    if (direct.length <= 1900) {
      setMessage('Your email app should open with your answers in it. Add the address and send it. If nothing opens, pick Gmail, Outlook, Yahoo Mail or Copy My Answers.');
      openMail(direct);
      return;
    }
    if (await copy()) {
      setMessage('Your answers are copied. Your email app should open. Paste them into the email, add the address and send it. If nothing opens, pick Gmail, Outlook or Yahoo Mail and paste them there.');
      openMail(`mailto:?subject=${encodeURIComponent(title)}`);
    } else {
      setMessage(copyFailedText);
    }
  };

  const copyAnswers = async () => setMessage((await copy()) ? copiedText : copyFailedText);

  const share = async () => {
    try {
      await navigator.share({ title, text: text() });
    } catch {
      // Closing the share sheet lands here too. There is nothing to fix.
    }
  };

  const bringAnswers = () => {
    const list = (limit: Limit) => allKinks
      .filter((k) => answers[k.id]?.limit === limit)
      .map((k) => (answers[k.id].comment?.trim() ? `${k.name} (${answers[k.id].comment?.trim()})` : k.name)).join('; ');
    setBlanks((old) => ({
      ...old,
      stop: fields.stop?.trim() || old.stop || '',
      signal: fields.signal?.trim() || old.signal || '',
      myRules: fields.rules?.trim() || old.myRules || '',
      myHard: [list('Hard limit'), list('Fantasy only') && `Fantasy only, so a no: ${list('Fantasy only')}`].filter(Boolean).join('; ') || old.myHard || '',
      mySoft: list('Soft limit') || old.mySoft || '',
      lasting: fields.lasting?.trim() || old.lasting || '',
    }));
    setMessage('Your stop word, signal, rules, hard limits and soft limits are in the contract now.');
  };

  const clearAll = () => {
    if (!window.confirm('Clear everything you filled in?')) return;
    forget();
    setSaveNote('');
    setAnswers({});
    setFields({});
    setBlanks({});
    setMessage('Everything is cleared, and nothing is saved on this device.');
  };

  const saveBox = (
    <section aria-label="Save and finish later" className="border border-[#3E6830] bg-[#0A1D08] p-5 leading-relaxed text-[#C0BFBC]">
      <h2 className="mb-2 text-lg font-bold text-[#CBB26A]">Save It and Finish Later</h2>
      {saving ? (
        <p>Your answers save by themselves on this device as you go. Come back to this page in this same browser to finish.</p>
      ) : (
        <p>This is a long form, so you don&rsquo;t have to finish it in one sitting. Turn on saving, and your answers stay on this device. We never see them.</p>
      )}
      <p className="mt-2 text-sm">Anybody who uses this device and browser could open them, so don&rsquo;t save on a shared one. You have two weeks from your last change to come back. After that, this page won&rsquo;t open them and deletes them the next time you visit. Some phones clear them sooner, after about a week. A private window won&rsquo;t keep them.</p>
      <button type="button" className="btn-somatic-secondary mt-4" onClick={saving ? stopSaving : startSaving}>{saving ? 'Stop Saving and Delete the Saved Copy' : 'Save on This Device'}</button>
      <p role="status" className="mt-3 text-[#CCDEE0]">{saveNote}</p>
    </section>
  );

  const actions = (
    <section aria-labelledby="send-heading" className="mt-10 border border-[#3E6830] bg-[#020501] p-6">
      <h2 id="send-heading" className="mb-3 text-xl font-bold text-[#CBB26A]">Print It or Send It</h2>
      <p className="mb-5 text-[#C0BFBC]">Send it before you sit down to talk, so there is time to plan. Email isn&rsquo;t fully private, so only send it to somebody you trust.</p>
      <div className="flex flex-wrap gap-3">
        <button type="button" className="btn-somatic-primary" onClick={() => print(false)}>Print or Save as PDF</button>
        <button type="button" className="btn-somatic-secondary" aria-expanded={showEmail} aria-controls="email-choices" onClick={() => { setShowEmail(!showEmail); setMessage(''); }}>Email It</button>
        {canShare ? <button type="button" className="btn-somatic-secondary" onClick={share}>Share It</button> : null}
        <button type="button" className="btn-somatic-secondary" onClick={() => print(true)}>Print a Blank One</button>
      </div>
      <div id="email-choices" hidden={!showEmail} className="mt-5 border-t border-[#3E6830] pt-5">
        <p className="mb-4 text-[#C0BFBC]">Where do you read your email? We copy your answers and open a new email. Then you paste them in.</p>
        <div className="flex flex-wrap gap-3">
          {webMail.map((mail) => (
            <a key={mail.name} className="btn-somatic-secondary" href={mail.href} target="_blank" rel="noopener noreferrer" onClick={copyAnswers}>{mail.name}</a>
          ))}
          <button type="button" className="btn-somatic-secondary" onClick={email}>My Email App</button>
          <button type="button" className="btn-somatic-secondary" onClick={copyAnswers}>Copy My Answers</button>
        </div>
      </div>
      <p role="status" className="mt-4 text-[#CCDEE0]">{message}</p>
      <button type="button" className="mt-2 min-h-[44px] text-sm text-[#C0BFBC] underline" onClick={clearAll}>Clear everything</button>
    </section>
  );

  return (
    <ClinicalShell title="Kink Assessment and Sample Power Exchange Contract" description={description}>
      <style jsx global>{`
        .print-sheet { display: none; }
        @media print {
          @page { margin: 0.5in 0.6in; @bottom-right { content: 'Page ' counter(page) ' of ' counter(pages); font-size: 8pt; } }
          :root { color-scheme: light !important; }
          body, body * { background: transparent !important; color: #020501 !important; }
          header, footer, main ~ *, .screen-only { display: none !important; }
          .print-sheet { display: table; width: 100%; font-size: 10.5pt; line-height: 1.4; }
          .print-sheet td { padding: 0; }
          .print-brand { display: flex; align-items: center; gap: 8pt; border-bottom: 1.5pt solid #153009; padding-bottom: 5pt; margin-bottom: 9pt; font-size: 9pt; line-height: 1.25; }
          .print-brand img { height: 50pt; width: 50pt; }
          .print-brand strong { font-size: 12pt; letter-spacing: 1pt; color: #153009 !important; }
          .print-brand span { margin-left: auto; font-weight: 700; }
          .print-foot { border-top: 0.75pt solid #153009; padding-top: 4pt; margin-top: 8pt; font-size: 8pt; line-height: 1.3; }
          .print-sheet h1 { font-size: 18pt; font-weight: 700; margin-bottom: 6pt; }
          .print-sheet h2 { font-size: 12pt; font-weight: 700; margin: 9pt 0 3pt; break-after: avoid; }
          .print-sheet p, .contract-section { margin-bottom: 4pt; overflow-wrap: anywhere; }
          .print-sheet .kink-line { break-inside: avoid; }
          .print-sheet .keep-lines, .print-sheet u { white-space: pre-line; }
          .print-sheet .contract-section { line-height: 1.28; margin-bottom: 3pt; }
          .print-sheet .signatures { margin-top: 12pt; }
          .print-sheet .print-top { border: 1.5pt solid #153009; padding: 6pt 8pt 2pt; margin: 6pt 0; font-size: 12pt; }
          .print-sheet .fine { font-size: 9pt; }
        }
      `}</style>

      <div className="screen-only mx-auto max-w-3xl px-4 py-16 sm:py-20">
        <p className="mb-3 text-xs font-bold uppercase text-[#D3B127]">Free forms, adults only</p>
        <h1 className="mb-5 text-3xl font-extrabold leading-tight text-[#CBB26A] sm:text-4xl">Kink Assessment and Sample Contract</h1>
        <p className="text-lg leading-relaxed text-[#C0BFBC]">
          Tap your answers, then print them or email them. Fill this out by yourself first. Then sit down as equals and trade. It is a way to start talking. It is not a promise to do anything.
        </p>
        <p className="outlaw-callout text-[#CCDEE0]">
          None of what you fill in is sent to Queer Pathways. It&rsquo;s gone when you close this page, unless you choose to save it on your own device.
        </p>

        {!adult ? (
          <section className="somatic-card">
            <h2 className="mb-3 text-xl font-bold text-[#CBB26A]">This Page Is for Adults</h2>
            <p className="mb-5 text-[#C0BFBC]">These forms talk plainly about sex and kink. You need to be 18 or older to use them.</p>
            <button type="button" className="btn-somatic-primary" onClick={enter}>I&rsquo;m 18 or Older</button>
          </section>
        ) : (
          <>
            <div className="mb-8 flex flex-wrap gap-2" role="group" aria-label="Pick a form">
              <Choice on={tab === 'assessment'} onClick={() => { setTab('assessment'); setMessage(''); }}>Kink Assessment</Choice>
              <Choice on={tab === 'contract'} onClick={() => { setTab('contract'); setMessage(''); }}>Sample Contract</Choice>
            </div>
            <div className="mb-8">{saveBox}</div>

            {tab === 'assessment' ? (
              <div className="space-y-8 leading-relaxed text-[#C0BFBC]">
                <label className="block font-bold text-[#CCDEE0]">
                  Name, or what you like to be called
                  <input type="text" autoComplete="off" value={fields.name ?? ''} onChange={(e) => setField('name', e.target.value)} className={`mt-2 block w-full font-normal ${inputClass}`} />
                </label>

                {topQuestions.map((q) => (
                  <label key={q.id} className="block font-bold text-[#CCDEE0]">
                    {q.label}
                    {q.hint ? <span className="mt-1 block text-sm font-normal text-[#C0BFBC]">{q.hint}</span> : null}
                    <textarea rows={2} value={fields[q.id] ?? ''} onChange={(e) => setField(q.id, e.target.value)} className={`mt-2 block w-full font-normal ${inputClass}`} />
                  </label>
                ))}

                <section>
                  <h2 className="mb-3 text-2xl font-bold text-[#CBB26A]">Start With Your Rules</h2>
                  <p>A rule is just that: this is my rule, and we don&rsquo;t do this. It is not up for discussion. An example is, You don&rsquo;t treat me like trash.</p>
                  <textarea aria-label="My rules" rows={4} value={fields.rules ?? ''} onChange={(e) => setField('rules', e.target.value)} className={`mt-3 w-full ${inputClass}`} />
                </section>

                <section className="space-y-4">
                  <h2 className="text-2xl font-bold text-[#CBB26A]">What the Words Mean</h2>
                  <p><strong className="text-[#CCDEE0]">Hard limit</strong> means no. Nobody asks about it.</p>
                  <p><strong className="text-[#CCDEE0]">Soft limit</strong> means not right now. Leave it alone on day one. Later on, you can say, Hey, can we try this? You always ask first.</p>
                  <p><strong className="text-[#CCDEE0]">No limit</strong> means I&rsquo;m good with all of it. If you pick it for needle play, he can do whatever he wants with needle play, and only needle play. If you pick it on every line, that&rsquo;s blanket no limits: you&rsquo;re good with all the kinks, and he can do whatever he wants. You never have to offer that to anybody. Your rules still count, and the stop word still works every time.</p>
                  <p><strong className="text-[#CCDEE0]">Fantasy only</strong> means I like to think about it or talk about it, but I don&rsquo;t want to do it. Treat it like a no.</p>
                </section>

                <section className="space-y-4">
                  <h2 className="text-2xl font-bold text-[#CBB26A]">How to Mark It</h2>
                  <p>Pick one limit for each kink. If you like something, but only up to a point, pick a sample comment or write your own to say where it stops. You can pick more than one, and you can change the words. Pick give, receive, or both. For sniffing, give means you do the sniffing, and receive means you get sniffed. If you don&rsquo;t know what something is, leave it blank and ask. Blank means no until you talk. Tap an answer again to take it back.</p>
                  <p>Then pick how many years you&rsquo;ve been doing it. 0 means I have no experience. If it&rsquo;s been less than a year, pick 1. 5+ means five years or more.</p>
                  <p>Some kinks are about how long. Pick the most time you want. If you pick longer, write how long in the comment. Other kinks are about how hard. Pick the most intensity you can handle: soft, medium, intense or super intense. A few kinks ask about both. Your partner can always do less than that, but never more. If you leave it blank, start short and soft, and talk.</p>
                  <p>Some people only want a kink, like paddling, as punishment. If that&rsquo;s you, pick Punishment only. Agree on any punishment ahead of time. It is never for using the stop word.</p>
                  <p>Your experience is not the same as your limits. You can want something and still be new to it. A 0 is nothing to be ashamed of. It tells your partner to go slow and talk more. If your partner picks no limit and a 0, he doesn&rsquo;t know where his limit is yet. One way to handle it is to go slow and find it together. Tell him what you&rsquo;re going to do before you do it, early enough that he can still say no. Start small, and keep checking in. If you both pick a 0, learn about it together before you try it.</p>
                </section>

                {groups.map((g) => (
                  <section key={g.title}>
                    <h2 className="mb-3 text-2xl font-bold text-[#CBB26A]">{g.title}</h2>
                    {g.intro ? <p className="mb-4">{g.intro}</p> : null}
                    {g.kinks.map((k) => (
                      <KinkRow key={k.id} kink={k} answer={answers[k.id] ?? {}} update={(change) => setAnswers((old) => ({ ...old, [k.id]: { ...old[k.id], ...change } }))} />
                    ))}
                  </section>
                ))}

                <section>
                  <h2 className="mb-3 text-2xl font-bold text-[#CBB26A]">Choking</h2>
                  <p>{chokingText}</p>
                </section>

                <section className="space-y-5">
                  <h2 className="text-2xl font-bold text-[#CBB26A]">What My Partner Needs to Know</h2>
                  {closingQuestions.map((q) => (
                    <label key={q.id} className="block font-bold text-[#CCDEE0]">
                      {q.label}
                      {q.hint ? <span className="mt-1 block text-sm font-normal text-[#C0BFBC]">{q.hint}</span> : null}
                      <textarea rows={3} value={fields[q.id] ?? ''} onChange={(e) => setField(q.id, e.target.value)} className={`mt-2 block w-full font-normal ${inputClass}`} />
                    </label>
                  ))}
                </section>

                <section>
                  <h2 className="mb-3 text-2xl font-bold text-[#CBB26A]">Before You Play</h2>
                  <p>Your answers can change. You can turn a yes into a no at any time, even in the middle. Go over this again when something changes, and once in a while even if nothing does.</p>
                </section>
              </div>
            ) : (
              <div className="space-y-6 leading-loose text-[#C0BFBC]">
                <p>This is an example to learn from. It is not legal advice, and it is not therapy. Every pair should write their own.</p>
                <button type="button" className="btn-somatic-secondary" onClick={bringAnswers}>Bring In My Assessment Answers</button>
                <p role="status" className="text-[#CCDEE0]">{message}</p>
                <ContractBody
                  render={(key, long) => (long ? (
                    <textarea aria-label={blankLabels[key]} rows={2} value={blanks[key] ?? ''} onChange={(e) => setBlank(key, e.target.value)} className={`my-2 block w-full leading-normal ${inputClass}`} />
                  ) : (
                    <input type="text" autoComplete="off" aria-label={blankLabels[key]} value={blanks[key] ?? ''} onChange={(e) => setBlank(key, e.target.value)} className={`mx-1 w-48 max-w-full leading-normal ${inputClass}`} />
                  ))}
                />
                <p>There is room for both names and dates at the bottom when you print it.</p>
              </div>
            )}

            {actions}

            <section className="mt-10 border-t border-[#3E6830] pt-8 leading-relaxed text-[#C0BFBC]">
              <h2 className="mb-3 text-xl font-bold text-[#CBB26A]">Help Us Make It Better</h2>
              <p>Do you know needle play well? Tell us what somebody should talk about before they try it. We&rsquo;d also like to know what else is missing from the list. Please don&rsquo;t send us your filled-out form.</p>
              <button type="button" className="btn-somatic-secondary mt-5" aria-expanded={showComment} aria-controls="comment-choices" onClick={() => setShowComment(!showComment)}>Send a Comment</button>
              <div id="comment-choices" hidden={!showComment} className="mt-5 border-t border-[#3E6830] pt-5">
                <p className="mb-4">Where do you read your email? We open a new email to us. You can also write to <strong className="text-[#CCDEE0]">{contactEmail}</strong>.</p>
                <div className="flex flex-wrap gap-3">
                  {commentMail.map((mail) => (
                    <a key={mail.name} className="btn-somatic-secondary" href={mail.href} {...(mail.href.startsWith('mailto:') ? { onClick: (event) => { event.preventDefault(); openMail(mail.href); } } : { target: '_blank', rel: 'noopener noreferrer' })}>{mail.name}</a>
                  ))}
                </div>
              </div>
            </section>
          </>
        )}
      </div>

      {adult ? <PrintSheet tab={tab} blank={printBlank} answers={answers} fields={fields} blanks={blanks} /> : null}
    </ClinicalShell>
  );
}

// Hidden (404) until its date. The morning build that publishes the article turns it on.
export const getStaticProps: GetStaticProps = async () => (isLive(kinkFormsDate) ? { props: {} } : { notFound: true });
