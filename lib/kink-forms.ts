// Wording for /resources/kink-assessment. It follows Joshua's two Google Docs, "Kink Assessment"
// and "Sample Power Exchange Contract", in the BDSM:TPE Research folder. Change the Docs first.

// Joshua put the page up on December 29, 2026, ahead of the article "Total Power Exchange Needs an Exit".
export const kinkFormsDate = '2026-12-29';

export type Limit = 'Hard limit' | 'Soft limit' | 'No limit';
export const limits: Limit[] = ['Hard limit', 'Soft limit', 'No limit'];
export const levels = ['No experience', 'Some', 'Moderate', 'A lot', 'Expert'];
export const roles = ['Top', 'Vers', 'Bottom'];

export interface Kink {
  id: string;
  name: string;
  role: boolean;
}

export interface KinkGroup {
  title: string;
  intro?: string;
  kinks: Kink[];
}

// A * after the name means the line also asks top, vers or bottom.
const group = (title: string, names: string[], intro?: string): KinkGroup => ({
  title,
  intro,
  kinks: names.map((raw) => {
    const name = raw.replace('*', '');
    return { id: `${title}-${name}`.toLowerCase().replace(/[^a-z]+/g, '-'), name, role: raw.endsWith('*') };
  }),
});

export const groups: KinkGroup[] = [
  group('Power and Roles', ['Being told what to do', 'Kneeling', 'Titles, such as Sir or boy', 'Wearing a collar', 'Being told what to wear', 'Orgasm control', 'Chastity']),
  group('Words', ['Praise', 'Dirty talk', 'Being called names', 'Humiliation', 'Public humiliation']),
  group('Bondage', ['Cuffs or restraints', 'Rope', 'Blindfold or hood', 'Gag', 'Placed in a kennel', 'Being left tied up, with him nearby']),
  group('Impact', ['Hand spanking', 'Paddle', 'Flogger', 'Belt', 'Cane', 'Marks that fade']),
  group('Sensation', ['Nipple play', 'Hot wax', 'Ice', 'Electro play', 'Needle play', 'Tickling', 'Cock and ball play']),
  group('Sex', ['Kissing', 'Oral*', 'Topping*', 'Bottoming*', 'Rimming*', 'Toys*', 'Fisting*', 'Rough sex*']),
  group('Body Fluids and Scent', ['Spit*', 'Sniffing armpits*', 'Sniffing balls*', 'Water sports on the body*', 'Water sports in the mouth*', 'Water sports, drinking it*', 'Cum on the body*', 'Blood*']),
  group('Gear and Scenes', ['Leather*', 'Rubber*', 'Pup play', 'Handler', 'Primal play*', 'Role play', 'Service, such as cooking or cleaning']),
  group('Other People and Privacy', ['Other people watching', 'Other people joining*', 'Play in a club or public play space', 'Photos', 'Video', 'Marks that are permanent']),
  group(
    'Before You Walk In',
    ['No showers', 'No deodorant', 'Wearing a collar the whole time', 'Where he sleeps'],
    'Some things last longer than one scene. They follow him all weekend. Anything that lasts more than 12 hours should be talked about before he walks in the door, not after.',
  ),
];

export const closingQuestions = [
  { id: 'lasting', label: 'Anything else that lasts the whole time' },
  { id: 'other', label: "Anything else I want, or don't want" },
  { id: 'health', label: 'My health, injuries, triggers and medicines that matter here' },
  { id: 'trouble', label: "How you can tell I'm in trouble if I can't say it" },
  { id: 'aftercare', label: 'What helps me land afterward, or what aftercare looks like for me' },
];

export const chokingText = "There is no safe way to choke somebody. That's why there is nothing to pick here.";

// {key} marks a blank to fill in.
export const contractSections: { title: string; text: string }[] = [
  { title: 'Before anything else.', text: 'We are two adults, and we are writing this as equals. This is a promise between two people. It is not a legal contract, and no court can make either of us keep it.' },
  { title: 'The way out.', text: 'Either of us can end this at any time, for any reason, and neither of us has to explain. There is no punishment for leaving.' },
  { title: 'How we stop.', text: "Our stop word is {stop}. Our slow down word is {slow}. If one of us can't talk, the signal is {signal}. Everything stops right then. These work every minute, and they outrank every order. Both of us can use them." },
  { title: 'Why we are doing this.', text: 'What each of us wants from this: {why+}' },
  { title: 'When and where.', text: 'It starts {start} and ends {end}, when all of the power goes back. It counts only in these places: {places+}' },
  { title: 'What is given.', text: 'Anything that lasts more than 12 hours, such as no showers, gets talked about before we start: {lasting+} Before anything new, the dominant says what is going to happen and waits for a yes. The dominant promises: {promises+} Inside that time and place, the dominant decides: {decides+}' },
  { title: 'What is kept.', text: 'The submissive always keeps their phone, keys, medicine, ID and way home. Somebody we trust knows where we are. That person is {trusted}.' },
  { title: 'What we need to know.', text: 'We tell each other about our health, our injuries, our triggers, our STI status and how we will have safer sex. We both stay sober enough to notice trouble.' },
  { title: 'Rules.', text: 'Fill out the Kink Assessment first, and bring your answers here. A rule is not up for discussion. My rules: {myRules+} Your rules: {yourRules+}' },
  { title: 'Hard limits.', text: 'A hard limit is a no. Mine: {myHard+} Yours: {yourHard+}' },
  { title: 'Soft limits.', text: 'A soft limit is left alone at first. You can ask about it later, at a check-in. You always ask. Mine: {mySoft+} Yours: {yourSoft+}' },
  { title: 'Check-ins.', text: "We step out of our roles and talk as equals at {checkins}. We ask what is working, what isn't, and whether we both still want this." },
  { title: 'How we land.', text: 'When it ends, we take care of each other. The submissive needs: {subNeeds+} The dominant needs: {domNeeds+} We check on each other again on {after}.' },
  { title: 'The One Rule.', text: 'We leave our partner with the ability to fully heal and want to come back for more. Everybody is always free not to.' },
];

// Screen reader names for the contract blanks.
export const blankLabels: Record<string, string> = {
  stop: 'Stop word', slow: 'Slow down word', signal: "Signal if one of us can't talk", why: 'What each of us wants',
  start: 'When it starts', end: 'When it ends', places: 'Places where it counts', lasting: 'Things that last more than 12 hours',
  promises: 'What the dominant promises', decides: 'What the dominant decides', trusted: 'Person we trust', myRules: 'My rules',
  yourRules: 'Your rules', myHard: 'My hard limits', yourHard: 'Your hard limits', mySoft: 'My soft limits', yourSoft: 'Your soft limits',
  checkins: 'Check-in times', subNeeds: 'What the submissive needs', domNeeds: 'What the dominant needs', after: 'Day we check on each other again',
};
