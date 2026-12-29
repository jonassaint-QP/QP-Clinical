// Wording for /resources/kink-assessment. It follows Joshua's two Google Docs, "Kink Assessment"
// and "Sample Power Exchange Contract", in the BDSM:TPE Research folder. Change the Docs first.

// Joshua put the page up on December 29, 2026, ahead of the article "Total Power Exchange Needs an Exit".
export const kinkFormsDate = '2026-12-29';

export type Limit = 'Hard limit' | 'Soft limit' | 'No limit' | 'Fantasy only';
export const limits: Limit[] = ['Hard limit', 'Soft limit', 'No limit', 'Fantasy only'];
// Years of practice. The place in the list is the number saved, so 0 means no experience.
export const years = ['0', '1', '2', '3', '4', '5+'];
// The Preference line asks only this, with no limits, give or receive, or years.
const preferences = ['Top', 'Bottom', 'Vers', 'Side', 'Power top', 'Power bottom'];
export const intensities = ['Soft', 'Medium', 'Intense', 'Super intense'];

// Some people only want these as punishment, so they get a Punishment only button.
const punishmentKinks = [
  'Kneeling', 'Orgasm control', 'Chastity', 'Being called names', 'Humiliation', 'Public humiliation', 'Gag', 'Placed in a kennel',
  'Hand spanking', 'Paddle', 'Flogger', 'Belt', 'Cane', 'Whips', 'Face slapping',
];

// These kinks are about how long, so they ask for the most time. Some of them can run for hours.
const short = ['10 minutes', '20 minutes', '1 hour', 'Longer'];
const long = ['10 minutes', '1 hour', '3 hours', '6 hours', 'Longer'];
const timeKinks: Record<string, string[]> = {
  Kneeling: short, 'Cuffs or restraints': short, Rope: short, 'Blindfold or hood': short, Gag: short,
  'Placed in a kennel': long, 'Being left tied up, with him nearby': short, 'Pup play': long,
  Edging: short, 'Being used as furniture': short, 'Full-body wrapping': short, 'Rope suspension': short,
  'Hook suspension': long, Fisting: ['10 minutes', '30 minutes', '1 hour', '2 hours', 'Longer'],
};
const handKinks: Record<string, string[]> = { Fisting: ['Fingers only', '1 hand', '2 hands', '3 hands'] };

// These kinks are about how hard, so they ask for the most intensity somebody can handle.
const intensityKinks = [
  'Being called names', 'Humiliation', 'Public humiliation', 'Hand spanking', 'Paddle', 'Flogger', 'Belt', 'Cane', 'Nipple play', 'Hot wax',
  'Ice', 'Electro play', 'Needle play', 'Hook suspension', 'Tickling', 'Cock and ball play', 'Fisting', 'Rough sex', 'Primal play', 'Whips', 'Face slapping',
  'Biting and scratching', 'Hair pulling', 'Consensual non-consent',
];

export interface Kink {
  id: string;
  name: string;
  direction: boolean;
  intensity: boolean;
  punishment: boolean;
  preferences?: string[];
  note?: string;
  ownership?: string;
  times?: string[];
  hands?: string[];
}

export interface KinkGroup {
  title: string;
  intro?: string;
  kinks: Kink[];
}

// Photos and Video also ask this. It is about what somebody wants, not what the law says.
export const ownershipAnswers = ['Yes', 'No', 'We share it'];
const ownershipQuestions: Record<string, string> = {
  Photos: 'Are you willing to give up ownership of the photos?',
  Video: 'Are you willing to give up ownership of the video?',
};
export const ownershipNote = "This asks what you want. It isn't legal advice. Blank means no until you talk.";

// A short line under the kink's name.
const notes: Record<string, string> = {
  'Breath play, such as masks, hoods or tubes': "This is not choking, because nobody presses on the neck. It can still kill you, and nobody can make it fully safe. Never do it alone. Your partner stays right there, stays sober and can get everything off you right away. A yes is never a yes to passing out. If you have asthma, or a heart or lung problem, talk to a doctor first.",
  Poppers: 'Never use poppers with erection pills, such as Viagra or Cialis. Together, they can kill you. Never swallow poppers, and keep them away from flames.',
  'Full-body wrapping': 'Never cover the face. You can overheat fast. Keep safety scissors close, and never leave somebody wrapped up alone.',
  'Rope suspension': 'A fall or a pinched nerve can do lasting harm. Only do this with somebody trained, and keep safety scissors close.',
  'Hook suspension': 'A fall or an infection can do lasting harm. Only do this with somebody trained, with new, sterile hooks.',
  'Electro play': 'Keep it below the waist, and never across the chest. Never do this if you have a heart problem, a pacemaker or another device in your body.',
  Blood: 'Blood can pass on HIV and hepatitis. Talk about testing first, and never share anything that breaks the skin.',
  Whips: 'A whip can cut skin and hurt eyes. Only do this with somebody who has practiced.',
  'Face slapping': 'Stay away from the eyes, ears, jaw and neck.',
  'Knife play': 'Talk first about whether the blade ever breaks the skin. Keep it away from the neck.',
  'Fire play': 'Burns happen fast. Only do this with somebody trained, with a way to put the fire out right there. Never have poppers in the room.',
  'Consensual non-consent': 'This is a scene where you act like you are saying no. Plan all of it first. Pick a stop word nobody would say by accident. It works here too, every time.',
  'No tobacco or vaping': 'If you use it every day, going without can make you feel bad. Tell your partner before you agree.',
  'No alcohol or other drugs': "This never covers medicine you're prescribed. If you use every day, stopping all at once can make you very sick, so talk to a doctor before you agree. For people prescribed ADHD medication, disclosing substance use may put that prescription at risk. If you're in a position to find a doctor you can be honest with, that's the better choice.",
  'Play spaces, such as bathhouses and sex clubs': 'Everybody there came for this and knows what they might see.',
  'Cruising spots, such as parks and truck stops': "These are public places. Sex there can get you arrested, and people passing by didn't agree to see it.",
};

// Give and receive don't fit these.
const noDirection = [
  'Play spaces, such as bathhouses and sex clubs', 'Cruising spots, such as parks and truck stops', 'Photos', 'Video',
  'No showers', 'No deodorant', 'No tobacco or vaping', 'No alcohol or other drugs', 'Where he sleeps',
];

const group = (title: string, names: string[], intro?: string): KinkGroup => ({
  title,
  intro,
  kinks: names.map((name) => {
    return { id: `${title}-${name}`.toLowerCase().replace(/[^a-z]+/g, '-'), name, direction: !noDirection.includes(name), intensity: intensityKinks.includes(name), punishment: punishmentKinks.includes(name), times: timeKinks[name], hands: handKinks[name], preferences: name === 'Preference' ? preferences : undefined, note: notes[name], ownership: ownershipQuestions[name] };
  }),
});

export const groups: KinkGroup[] = [
  group('Power and Roles', ['Being told what to do', 'Kneeling', 'Titles, such as Sir or boy', 'Wearing a collar', 'Being told what to wear', 'Orgasm control', 'Edging', 'Being made to cum more than once', 'Chastity', 'Being led on a leash', 'Being used as furniture']),
  group('Words', ['Praise', 'Dirty talk', 'Being called names', 'Humiliation', 'Public humiliation']),
  group('Bondage', ['Cuffs or restraints', 'Rope', 'Blindfold or hood', 'Gag', 'Placed in a kennel', 'Being left tied up, with him nearby', 'Full-body wrapping', 'Rope suspension']),
  group('Impact', ['Hand spanking', 'Paddle', 'Flogger', 'Belt', 'Cane', 'Whips', 'Face slapping', 'Marks that fade']),
  group('Sensation', ['Nipple play', 'Hot wax', 'Ice', 'Food play', 'Electro play', 'Needle play', 'Hook suspension', 'Tickling', 'Biting and scratching', 'Hair pulling', 'Cock and ball play', 'Knife play', 'Fire play']),
  group('Breath Play and Poppers', ['Breath play, such as masks, hoods or tubes', 'Poppers'], 'These are two separate choices. Saying yes to one is not a yes to the other, and it is not a yes to both at once.'),
  group('Sex', ['Preference', 'Kissing', 'Oral', 'Rimming', 'Toys', 'Fisting', 'Rough sex']),
  group('Body Fluids and Scent', ['Spit', 'Sniffing armpits', 'Sniffing balls', 'Water sports on the body', 'Water sports in the mouth', 'Water sports, drinking it', 'Cum on the body', 'Cum in the mouth', 'Swallowing cum', 'Blood']),
  group('Gear and Scenes', ['Leather', 'Rubber', 'Boots', 'Feet', 'Uniforms', 'Body worship', 'Pup play', 'Handler', 'Primal play', 'Role play', 'Medical play', 'Consensual non-consent', 'Service, such as cooking or cleaning']),
  group('Other People and Privacy', ['Other people watching', 'Other people joining', 'Play spaces, such as bathhouses and sex clubs', 'Cruising spots, such as parks and truck stops', 'Photos', 'Video', 'Marks that are permanent']),
  group(
    'Before You Walk In',
    ['No showers', 'No deodorant', 'No tobacco or vaping', 'No alcohol or other drugs', 'Wearing a collar the whole time', 'Where he sleeps'],
    'Some things last longer than one scene. They follow him all weekend. Anything that lasts more than 12 hours should be talked about before he walks in the door, not after.',
  ),
];

// Sample comments for each kink's drop-down. Picking one adds it to the comment box, where it can be edited.
const hits = ['Butt only', 'No marks', 'Warm me up first'];
const scent = ['Fresh from the shower', 'After a day of work', 'After the gym', 'Only with somebody I know'];
const fluids = ['Only with somebody I know', 'After we talk about testing', 'Not on my face'];
export const sampleComments: Record<string, string[]> = {
  'Being told what to do': ['Only during the scene', 'All weekend', 'Only in the bedroom', 'Not about work, money or family'],
  Kneeling: ['I need a pad for my knees', 'Only in private'],
  'Titles, such as Sir or boy': ['Only during the scene', 'Only in private', 'Ask me which title first'],
  'Wearing a collar': ['Only during the scene', 'Only in private', 'Nothing tight', 'Not at work'],
  'Being told what to wear': ['Only at home', 'Under my clothes in public', 'Not at work'],
  'Orgasm control': ['One scene only', 'Up to a day', 'Up to a week', 'I want to be told when it ends'],
  Chastity: ['Up to an hour', 'Overnight', 'Up to a weekend', 'I keep a spare key'],
  Praise: ['As much as you want', 'Only in private', 'Tell me what I did well'],
  'Dirty talk': ['As much as you want', 'Only in private', 'Some words are off the table, so ask me'],
  'Being called names': ['Only during the scene', 'Ask me which words are okay', 'Nothing about my body', 'No slurs'],
  Humiliation: ['Only in private', 'Nothing about my body', 'I need care right after'],
  'Public humiliation': ['Only at a kink event', 'Only where nobody knows me', 'Nothing strangers would notice'],
  'Cuffs or restraints': ['Hands only', 'Hands in front', 'Keep the key close'],
  Rope: ['Hands only', 'Stay on the floor', 'Keep safety scissors close'],
  'Blindfold or hood': ['Blindfold only, no hood', 'Keep talking to me'],
  Gag: ['I need a hand signal to stop', 'Nothing big', 'Stay where you can see my face'],
  'Placed in a kennel': ['Stay in the room', 'Leave the door unlocked', 'I need water and a blanket'],
  'Being left tied up, with him nearby': ['Stay in the room', 'Stay where you can hear me', 'Check on me often'],
  'Hand spanking': hits,
  Paddle: hits,
  Flogger: ['Upper back and butt only', 'No marks', 'Warm me up first'],
  Belt: hits,
  Cane: hits,
  'Marks that fade': ['Only where clothes cover them', 'Gone in a day', 'Gone in a week', 'Ask me first each time'],
  'Nipple play': ['Clamps are okay', 'No clamps', 'Fingers only', 'Start soft and build up'],
  'Hot wax': ['Test it on yourself first', 'Not on my face', 'Not on my genitals', 'Only wax made for skin'],
  Ice: ['A few seconds at a time', 'Not on my genitals', 'Warm me up after'],
  'Food play': ['I have food allergies, so ask me first', 'On my body only', 'Licking it off is okay', 'Nothing sticky', 'Nothing inside me', 'We shower after'],
  'Electro play': ['Only below the waist', 'I have a heart condition or a device', 'Only with somebody trained'],
  'Needle play': ['Only with somebody trained', 'New, sterile needles only', 'A few needles only', 'I want to watch and learn first'],
  'Hook suspension': ['Watching only', 'Only with somebody trained', 'New, sterile hooks only', 'Feet stay on the floor'],
  Tickling: ['A minute or two', 'Up to 10 minutes', 'Not my feet', 'Not while I am tied up'],
  'Cock and ball play': ['No hitting', 'No tying', 'Start soft and build up'],
  Preference: ['With a condom', 'After we talk about testing', 'Only with somebody I know', 'Start slow', 'Lots of lube', 'I need time to get ready'],
  Kissing: ['As much as you want', 'Only with somebody I know', 'No tongue'],
  Oral: ['With a condom', 'After we talk about testing', 'Not too deep', 'No finishing in the mouth'],
  Rimming: ['Fresh from the shower', 'After we talk about testing', 'Only with somebody I know'],
  Toys: ['Small only', 'Medium', 'Large', 'I bring my own', 'Clean them or cover them first'],
  Fisting: ['Go slow', 'Lots of lube', 'Gloves on', 'Only with somebody who has done it'],
  'Rough sex': ['No marks', 'Start soft and build up', 'Check in with me during it'],
  Spit: ['On my body only', 'Not on my face', 'Not in my mouth', 'Only with somebody I know'],
  'Sniffing armpits': scent,
  'Sniffing balls': scent,
  'Water sports on the body': ['Only in the shower', 'Not on my face', 'Only with somebody I know'],
  'Water sports in the mouth': ['Only in the shower', 'No swallowing', 'Only with somebody I know', 'After we talk about testing'],
  'Water sports, drinking it': ['A taste only', 'Only with somebody I know', 'After we talk about testing'],
  'Cum on the body': fluids,
  'Cum in the mouth': ['Only with somebody I know', 'After we talk about testing', 'No swallowing', 'Tell me before you cum'],
  'Swallowing cum': ['Only with somebody I know', 'After we talk about testing', 'A taste only', 'Tell me before you cum'],
  Blood: ['Only with somebody I know', 'After we talk about testing', 'Only a little', 'Never near my mouth'],
  Leather: ['I have my own', 'I want to try yours', 'Only to look at', 'All scene long'],
  Rubber: ['I have my own', 'I want to try yours', 'I get too hot, so keep it short', 'I am allergic to latex'],
  'Pup play': ['Only at home', 'Only at events', 'I have my own hood'],
  Handler: ['One pup only', 'Only at home', 'Only at events', 'I am still learning'],
  'Primal play': ['Wrestling is okay', 'No biting', 'No scratching', 'Chasing is okay'],
  'Role play': ['We plan the story first', 'Stop if I say my real name', 'Some stories are off the table, so ask me'],
  'Service, such as cooking or cleaning': ['An hour at a time', 'One day a week', 'All weekend', 'Cooking only', 'Cleaning only'],
  'Other people watching': ['One person only', 'Only people I know', 'Only at a kink event', 'Ask me first each time'],
  'Other people joining': ['One person only', 'Only people I know', 'I need to meet them first', 'Ask me first each time'],
  Edging: ['One scene only', 'Let me finish at the end', 'I want to be told when it ends'],
  'Being made to cum more than once': ['Twice is enough', 'Stop when I tap out', 'Give me a break in between'],
  'Being led on a leash': ['Only in private', 'Only at a kink event', 'Clip it to a harness, not my neck', 'No pulling'],
  'Being used as furniture': ['I need a pad for my knees', 'Only in private', 'Keep talking to me'],
  'Full-body wrapping': ['Leave my arms free', 'I get too hot, so keep it short', 'Check on me often'],
  'Rope suspension': ['Watching only', 'Only with somebody trained', 'One foot on the floor'],
  Whips: ['Watching only', 'Only with somebody trained', 'No marks', 'Upper back and butt only'],
  'Face slapping': ['Open hand only', 'Ask me first each time', 'No marks'],
  'Biting and scratching': ['No marks', 'Only where clothes cover it', 'Do not break the skin'],
  'Hair pulling': ['Close to the scalp only', 'Start soft and build up', 'Not my beard'],
  'Knife play': ['Dull blade only', 'Do not break the skin', 'Only with somebody trained', 'Not near my face'],
  'Fire play': ['Watching only', 'Only with somebody trained', 'Not near my hair'],
  'Breath play, such as masks, hoods or tubes': ['Mask or hood only', 'Tubes only', 'Latex only', 'I need a hand signal to stop', 'Only with somebody I know', 'No poppers with it'],
  Poppers: ['I use them', 'You can use them, but I do not', 'Not around me', 'I hold the bottle', 'I take erection pills, so no'],
  Boots: ['Licking is okay', 'Clean boots only', 'I have my own', 'Only to look at'],
  Feet: ['Fresh from the shower', 'After a day of work', 'No tickling', 'Massage only'],
  Uniforms: ['I have my own', 'I want to try yours', 'No police', 'No military'],
  'Body worship': ['As much as you want', 'Tell me what you like about me', 'Some parts are off the table, so ask me'],
  'Medical play': ['Pretend only', 'No needles', 'Only with somebody trained'],
  'Consensual non-consent': ['We plan the story first', 'Only with somebody I know', 'Some stories are off the table, so ask me', 'I need care right after'],
  'Cruising spots, such as parks and truck stops': ['Meet there, then go somewhere private', 'Ask me first each time'],
  'Play spaces, such as bathhouses and sex clubs': ['Watching only', 'Only with you', 'Only if I stay dressed', 'Ask me first each time'],
  Photos: ['Not my face', 'On my phone only', 'Never posted', 'Ask me first each time'],
  Video: ['Not my face', 'On my phone only', 'Never posted', 'Ask me first each time'],
  'Marks that are permanent': ['Small only', 'Only where clothes cover it', 'Only after a year together', 'I want a week to think first'],
  'No showers': ['One day', 'Two days', 'All weekend', 'Not before work'],
  'No deodorant': ['One day', 'Two days', 'All weekend', 'Not before work'],
  'No tobacco or vaping': ["I don't use it", 'Only during the scene', 'All weekend', 'I need smoke breaks'],
  'No alcohol or other drugs': ["I don't use any", 'Only during the scene', 'All weekend', 'I need to talk about this first'],
  'Wearing a collar the whole time': ['One night', 'All weekend', 'Off when I sleep', 'Off in public'],
  'Where he sleeps': ['In the bed', 'On the floor with a mat', 'In a kennel with the door unlocked', 'In his own room'],
};

for (const name of punishmentKinks) sampleComments[name] = ['Never as punishment', ...sampleComments[name]];

// These go at the top, so somebody holding the printout in a play space sees them first.
export const topQuestions: { id: string; label: string; hint?: string }[] = [
  { id: 'stop', label: 'My stop word', hint: 'Everything stops when somebody says it, every time.' },
  { id: 'signal', label: "My signal if I can't talk", hint: 'Pick something you can do with a gag in or your hands tied, such as dropping a ball.' },
  { id: 'time', label: 'The time I have', hint: 'Write when you can start and when you have to be done, such as 6 to 2.' },
  { id: 'faith', label: 'Prayer times, fasting or holy days', hint: "Some prayers happen at set times, such as dawn and dusk, and they can't be moved. Write down the times, so you can plan around them together." },
];

export const closingQuestions: { id: string; label: string; hint?: string }[] = [
  { id: 'lasting', label: 'Anything else that lasts the whole time' },
  { id: 'other', label: "Anything else I want, or don't want" },
  { id: 'health', label: 'My health, injuries, triggers and medicines that matter here' },
  { id: 'substances', label: 'What I use, such as tobacco, alcohol or other drugs, and what happens if I go without it', hint: "No shame here. Your partner needs to know so withdrawal doesn't surprise you both. Only write down what you're okay with somebody else having. You can say the rest out loud." },
  { id: 'trouble', label: "How you can tell I'm in trouble if I can't say it" },
  { id: 'aftercare', label: 'What helps me land afterward, or what aftercare looks like for me' },
];

export const chokingText = "Choking means pressing on the neck. There is no safe way to choke somebody. That's why there is nothing to pick here. Breath play is a different thing, and it has its own section.";

// {key} marks a blank to fill in.
export const contractSections: { title: string; text: string }[] = [
  { title: 'Before anything else.', text: 'We are two adults, and we are writing this as equals. This is a promise between two people. It is not a legal contract, and no court can make either of us keep it.' },
  { title: 'The way out.', text: 'Either of us can end this at any time, for any reason, and neither of us has to explain. There is no punishment for leaving.' },
  { title: 'How we stop.', text: "Our stop word is {stop}. Our slow down word is {slow}. If one of us can't talk, the signal is {signal}. Everything stops right then. These work every minute, and they outrank every order. Both of us can use them." },
  { title: 'Why we are doing this.', text: 'What each of us wants from this: {why+}' },
  { title: 'When and where.', text: 'It starts {start} and ends {end}, when all of the power goes back. It counts only in these places: {places+}' },
  { title: 'What is given.', text: 'Anything that lasts more than 12 hours, such as no showers, gets talked about before we start: {lasting+} Before anything new, the dominant says what is going to happen and waits for a yes. The dominant promises: {promises+} Inside that time and place, the dominant decides: {decides+}' },
  { title: 'What is kept.', text: 'The submissive always keeps their phone, keys, medicine, ID, prayer times and way home. Somebody we trust knows where we are. That person is {trusted}.' },
  { title: 'What we need to know.', text: 'We tell each other about our health, our injuries, our triggers, our STI status and how we will have safer sex. We both stay sober enough to notice trouble.' },
  { title: 'Rules.', text: 'Fill out the Kink Assessment first, and bring your answers here. A rule is not up for discussion. My rules: {myRules+} Your rules: {yourRules+}' },
  { title: 'Hard limits.', text: 'A hard limit is a no. Mine: {myHard+} Yours: {yourHard+}' },
  { title: 'Soft limits.', text: 'A soft limit is left alone at first. You can ask about it later, at a check-in. You always ask. Mine: {mySoft+} Yours: {yourSoft+}' },
  { title: 'Punishment.', text: 'We agree on any punishment ahead of time: {punishment+} It is never done in anger, and it is never for using the stop word.' },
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
  punishment: 'Punishments we agree on', checkins: 'Check-in times', subNeeds: 'What the submissive needs', domNeeds: 'What the dominant needs', after: 'Day we check on each other again',
};
