import Head from 'next/head';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { ClinicalShell } from '../../components/ClinicalShell';

// Plain-language glossary of Queer Pathways terms, written at a 6th grade reading level.
// Source of truth: Joshua's "Core Frameworks" Google Doc (updated 2026-12-19). Each term has an
// id so articles can link straight to it, e.g. /resources/glossary#ambiguity-tax.
// `aliases` keeps old links working after a term is renamed.

interface Term {
  id: string;
  name: string;
  body: string[];
  credit?: ReactNode;
  aliases?: string[];
}

interface Group {
  id: string;
  title: string;
  intro?: string[];
  terms: Term[];
}

const ext = (href: string, label: string) => (
  <a href={href} target="_blank" rel="noopener noreferrer" className="text-[#D3B127] underline">
    {label}
  </a>
);

const houseGroups: Group[] = [
  {
    id: 'how-we-see-it',
    title: 'How we see it',
    terms: [
      {
        id: 'unmapped-not-broken',
        name: 'Unmapped, Not Broken',
        body: [
          'ADHD and other kinds of neurodivergence aren’t broken versions of a “normal” brain. They are different builds, and nobody drew the map for them yet. Your system doesn’t need fixing. It needs tuning for peacetime, a life where you aren’t always bracing for a fight.',
        ],
      },
      {
        id: 'fall-forward-not-back',
        name: 'Fall Forward, Not Back',
        body: [
          'When the harsh voice in your head starts putting your worth on trial, you don’t fight it. You watch those thoughts float by without judging them, like leaves on a stream. Then you ask a better question: what do I need right now that I’m not getting?',
        ],
      },
    ],
  },
  {
    id: 'who-we-are-talking-about',
    title: 'Who we are talking about',
    terms: [
      {
        id: 'centaur-framework',
        name: 'The Centaur Framework',
        body: [
          'This is how we explain an ADHD mind and body. Picture yourself as a centaur: half human, half horse. The human half is your thinking brain. It’s smart and curious. It solves hard problems and sees things other people miss. The horse half is your body. It’s all power, speed and the urge to run and explore new ground.',
          'Those two halves want very different things. You can’t cut off the horse half. You have to let him run, use his power and burn off all that energy. You can’t cut off the human half either. Give him puzzles and challenges, and let him be brilliant in his own way.',
          'When the two halves pull against each other, you feel it as Cognitive Friction. You want to do the task, you know how, and you still can’t start. Some people try to break the horse and force the body to sit still. Others treat the body like an F-150 and only gas it up to haul the brain around. Either way, one half gets cut off, and the bill shows up later as burnout.',
          'So the work starts with Radical Acceptance. That means you stop fighting what is already true about how your brain and body work. It isn’t liking it, and it isn’t giving up. Think of the weather: you can’t talk the rain out of falling, but you can look at the forecast and grab a jacket. From there, scaffolding helps. These are the coping skills and outside cues you set up so your human half has a plan your horse half can follow. The big question is always: how do we honor both halves of the centaur?',
        ],
        credit:
          'Joshua Jonassaint came up with this framework while earning their Master of Science in Recreation, Parks and Tourism, before they became a social worker. It grew out of learning what kind of meditation works for an ADHD body. Their advisor summed it up in one question: how do you get a horse to meditate?',
      },
      {
        id: 'double-outsider',
        name: 'Double Outsider',
        body: [
          'Being queer and neurodivergent in a world built for neither. Both parts of you often get translated or toned down so you can fit in. Being fully seen can change your relationships, and it can cost you. You end up walking a tight line: too loud for the boardroom, and too buttoned up for the protest.',
          'It sits under the bigger umbrella of minority stress. You switch how you act from room to room, because most rooms only see part of you. That rubs on you all day, and it wears you out. But it isn’t only a weight. Reading rooms and moving between worlds also sharpens your eye for people and builds a quick, flexible mind.',
        ],
      },
    ],
  },
  {
    id: 'the-court-in-your-head',
    title: 'The court in your head',
    terms: [
      {
        id: 'internal-legal-system',
        name: 'The Internal Legal System',
        body: [
          'A whole court that runs inside your head. Your body is always the one on trial. You get charged for being tired, for wanting things, for needing help. Court is always open. The goal isn’t to win the case. It’s to close the damn court.',
        ],
      },
      {
        id: 'internal-courtroom',
        name: 'The Internal Courtroom',
        body: [
          'The room where the trials happen. Shame shows up, the doors swing open, and the charges get read. Here’s the catch: there’s no defense attorney. Nobody speaks up for you. The judge doesn’t care that you were tired or had ten things on your plate. The Prosecutor reads the charges, and the judge says “guilty.” No process. No fair trial. That’s why we don’t try to win this case. We adjourn the court.',
        ],
      },
      {
        id: 'the-auditor',
        name: 'The Auditor',
        body: [
          'Not a person. It’s a mechanism in your head that stays with you and watches over your shoulder. It tracks your sleep, energy, focus and how much noise you can take. It notes when you talk too loud, talk too fast or wave your hands too much. Then it pushes you to fix yourself before anyone else can react.',
          'The Auditor isn’t a flaw, and it isn’t just “overthinking.” It grew to keep you safe. Minority stress and early rejection taught your body to scan for trouble and hide whatever once got you judged or hurt. The catch is that it keeps enforcing old rules long after you’ve left the rooms that made them. And with no one speaking up for you, it writes down the worst story as fact.',
        ],
      },
      {
        id: 'the-prosecutor',
        name: 'The Prosecutor',
        body: [
          'The voice that turns the Auditor’s notes into charges. It calls the court to order and reads an indictment that never ends. (An indictment is a list of charges.) One missed email means you’re careless. One hard week means you’re failing. Every mistake becomes Exhibit A.',
          'The Prosecutor tries to judge you first, so no one else can catch you off guard. The thinking goes like this: if you punish the mistake yourself, it can’t sting as much when someone else sees it.',
        ],
      },
      {
        id: 'no-jurisdiction',
        name: 'No Jurisdiction',
        body: [
          'How you shut the court down. When a lawyer wants a case thrown out, the very first move is jurisdiction. They say, “This court has no right to hear this case. Dismiss the charges.” You can do the same thing. You don’t argue that you’re innocent. You don’t list your excuses. You say: “You have no jurisdiction here. This doesn’t belong in this court.” Then you adjourn. Arguing with a rigged court only keeps it in session.',
        ],
      },
      {
        id: 'adjourning-the-court',
        name: 'Adjourning the Court',
        body: [
          'The choice to stop putting yourself on trial. You don’t try to out-argue the Prosecutor. Arguing keeps you in the courtroom, as if your worth is still waiting on a verdict. Instead, you leave the bench. You drop the Garbage Code and bring in an Internal Defense Attorney.',
          'Then you start to see your coping habits for what they are. They aren’t bugs or defects. They are old code written to keep you safe, and now you get to rewrite it.',
        ],
      },
      {
        id: 'internal-defense-attorney',
        name: 'Sovereign Architect / Internal Defense Attorney',
        aliases: ['sovereign-architect'],
        body: [
          'The voice you bring in to replace the Prosecutor. It speaks up for you. It sees your daily struggles as ways you learned to survive, not as moral failures.',
        ],
      },
      {
        id: 'evidence-locker',
        name: 'The Evidence Locker',
        body: [
          'Where the court keeps its “proof” against you. Old hurts live here. So does every time someone said you were too much or not enough. Try something new, and the Prosecutor pulls out something from ten years ago. That stuff isn’t proof you’re guilty. It’s proof of how hard a scared mind works to make sense of pain.',
        ],
      },
      {
        id: 'false-statutes',
        name: 'False Statutes',
        body: [
          'Rules the court enforces that you never chose. “You have to earn rest.” “Your needs are too much.” “Your brain should work like everyone else’s.”',
          'The way out isn’t to argue with them. It’s to live by your own values instead. Ask yourself: who do I want to be? What do I want people to see when I walk through life? Maybe it’s someone who’s honest. Someone who holds the door for a stranger. Someone who owns it when they’re wrong and doesn’t gloat when they’re right. You get to write your own list.',
          'Then you measure yourself against that, not the court’s standard. “I said I’d be honest, and I was.” “I said I needed rest, so I slept in and started work at 8:12.” When you’re living by your own values, the court’s statutes don’t apply. That’s how you adjourn it.',
        ],
      },
      {
        id: 'garbage-code',
        name: 'Garbage Code',
        body: [
          'Old programming that still runs in the background and slowly burns the machine down. Think of outdated software on a computer. It made sense once, maybe when you were a kid or still in the closet. “Stay quiet and you’ll stay safe.” “Don’t need anything.” Now it hogs power, crashes the system and keeps you stuck. You didn’t write this code, and it isn’t who you are. The work is to spot it, see what it’s costing you, and stop running it.',
        ],
      },
      {
        id: 'garbage-coat',
        name: 'Coat of Many Emotions / Garbage Coat',
        aliases: ['coat-of-many-emotions'],
        body: [
          'A heavy coat made of old feelings you never got to work through. You put it on as a kid, as armor, and it’s stitched together with shame. Many of us are still wearing it, and it drains the brain’s fuel every single day.',
        ],
      },
    ],
  },
  {
    id: 'adhd-tax',
    title: 'The ADHD Tax: what it costs you',
    intro: [
      'The ADHD Tax is the extra cost life charges you for having an ADHD brain in a world built for other brains. You pay it in money, time, energy and peace of mind. In health care, the bill gets even bigger: out-of-network costs you have to chase back, doctors who are suspicious of you, routine drug tests and medicine that gets held back.',
      'This tax isn’t a moral failing. It’s what happens when systems weren’t built for how your brain handles tasks and time. Naming it moves the blame off you and onto the system. That’s the first step to building scaffolding that brings the bill down. Every term in this section is one line on that bill.',
    ],
    terms: [
      {
        id: 'the-money-part',
        name: 'The money part',
        body: [
          'This is the tax most people know. Late fees on bills you meant to pay. Rush shipping because you forgot a birthday. The gym membership you never used. A third phone charger because the other two vanished. Groceries that went bad in the back of the fridge. Missed appointment fees.',
          'None of it means you’re careless or lazy. It’s the price of a brain that struggles to remember at the moment it counts. The goal isn’t to never pay it. It’s to shrink the bill with systems that remember for you, like autopay, reminders and a spot by the door for your keys. But money is only part of the bill. The rest gets paid in energy, time and peace of mind.',
        ],
      },
      {
        id: 'ambiguity-tax',
        name: 'The Ambiguity Tax',
        body: [
          'What you pay when someone won’t tell you what they want or need from you. It’s a tax on a relationship. Your brain burns fuel guessing the rules nobody says out loud. It could be your family, your boss, or the guy on the app who answers everything with “lol idk.”',
          'Here’s the honest truth: you’ll pay this tax for the rest of your life, one relationship at a time. That’s a Radical Acceptance fact. But you can stop paying it in a single relationship. When the cost gets too high, you can be honest: “You’re not telling me what you need, and I’m done guessing.” Then you stop playing the game. You’ll still pay the tax with other people. You just get to decide where it’s worth it.',
        ],
      },
      {
        id: 'compliance-tax',
        name: 'The Compliance Tax',
        aliases: ['double-compliance-tax'],
        body: [
          'The hidden cost of passing as neurotypical, often on top of passing as straight enough. Both bills come out of the same gas tank. You pay them on every trip, not once a year. It helps explain a tiredness that has no clear cause.',
          'At work, a lot of people run eye contact, facial expressions, tone of voice and small talk on autopilot. For many neurodivergent people, each of those is done by hand, all day long. That burns through the brain’s fuel, so you can hit a wall before the real work even starts. It isn’t a lack of skill or stamina. It’s the cost of masking. Cutting back on needless performing frees up energy for what matters. (This is different from the Ambiguity Tax, which is the cost of guessing.)',
        ],
      },
      {
        id: 'performance-paradox',
        name: 'The Performance Paradox',
        body: [
          'The better you mask, the less help you get. Masking means hiding how you really feel or work so you fit in. A good front holds the building up so well that no one sees the cracked beams. Then it all comes down at once. This is why high achievers get missed. The mask kept you safe. It also hid you.',
          'It can follow you into the bedroom, too. The polish and control that work in the boardroom turn you into a spectator of yourself during sex. You grade your body and how you’re doing from the sidelines, and the moment happens without you. The harder you try to get intimacy “right,” the less present and connected you can be.',
        ],
      },
      {
        id: 'capacity-catfishing',
        name: 'Capacity Catfishing',
        body: [
          'Saying yes to something before you’ve checked whether you can actually do it. The name comes from hookup apps. Think of a guy who puts “vers” on his profile, or says he’s “down to flip,” when he really isn’t. But it shows up everywhere: the extra shift, the favor, the plan you already know will wipe you out.',
          'It happens when the gap between someone’s ask and your answer is too short. You don’t take a beat to check in with yourself, so you say yes on autopilot. It often happens when you’re in Redline. The fix is to widen that gap. Take a pause, and do a quick body scan. What is my body asking for right now? What can it actually give? For a bigger ask, use the 24-Hour Sovereign Pause. Then answer honestly.',
        ],
      },
      {
        id: 'redline',
        name: 'Redline',
        body: [
          'Masking with the engine screaming. Your calendar looks fine. But your jaw is locked, your senses are maxed out, and one more email could shut you down. Redline isn’t proof you’re weak. It’s proof you’re being asked for more than your engine was built to give.',
        ],
      },
      {
        id: 'cognitive-friction',
        name: 'Cognitive Friction',
        body: [
          'The drag you feel when you want to do the thing, know how to do the thing, and still can’t start. Naming it changes the question. “Why am I like this?” becomes “What’s stuck here, and what does it need?”',
        ],
      },
      {
        id: 'brownout',
        name: 'Brownout',
        body: [
          'When the thinking part of your brain runs low on power. It’s like a city in a heat wave. The lights dim, and everything takes more effort. Arguing with yourself uses the same power. That’s why “just think harder” never works.',
        ],
      },
      {
        id: 'somatic-bankruptcy',
        name: 'Somatic Bankruptcy',
        body: [
          'Somatic means “of the body.” This is what happens after years of using your body like an emergency credit card. Rest stops helping. You feel blank, flat or shut down. It isn’t laziness. The first step is to stop the drain, not to push harder.',
        ],
      },
      {
        id: 'f-150-framework',
        name: 'F-150 Framework',
        aliases: ['rented-f-150'],
        body: [
          'Treating your body like a work truck. You only gas it up to haul your brain to its next meeting, instead of living in it. The truck isn’t the problem. The problem is using your body only to carry your brain around.',
        ],
      },
      {
        id: 'smoke-detector',
        name: 'The Smoke Detector',
        body: [
          'Your body’s alarm after a lot of stress or hurt. It gets so touchy it goes off when you make toast. A small change in someone’s voice can set off the whole house, like the fire is already in the room.',
        ],
      },
    ],
  },
  {
    id: 'what-we-build-together',
    title: 'What we build together',
    terms: [
      {
        id: 'somatic-scaffolding',
        name: 'Somatic Scaffolding',
        body: [
          'Support you build outside your body, because willpower can’t hold up a house that wasn’t built for you. Think routines, written plans, boundaries, a weighted blanket, or clear deals with the people you love. Like scaffolding on a building, it holds the weight while you get stronger. It fits what your body needs right now. No one-size-fits-all.',
        ],
      },
      {
        id: 'body-dashboard',
        name: 'The Body Dashboard',
        body: [
          'A quick check of the gauges on your body. Take a moment and scan from your feet up. Where are you holding tension? Where are you tired? What’s your energy level right now? You can give each gauge a number from 1 to 10, so you don’t need fancy feeling words. The dashboard tells you what your body needs before the warning lights start flashing.',
        ],
        credit: 'Inspired by the control console in Pixar’s Inside Out, which Joshua used for a whole semester with 3rd to 5th graders.',
      },
      {
        id: 'somatic-sovereignty',
        name: 'Somatic Sovereignty',
        body: [
          'Your body is your own land, and you guard the border. You decide what comes in, what stays out, and when the gate closes. Not your boss. Not the voice in your head. Not the clock. This is where the work is headed: past just getting by, to owning your body and your pleasure.',
        ],
      },
      {
        id: 'commanding-the-perimeter',
        name: 'Commanding the Perimeter',
        body: [
          'Building a safe home base inside yourself. Your thinking half and your body half agree on the edges first. Once the edges are set, you can let your guard down inside them.',
        ],
      },
      {
        id: 'leather-to-skin-protocol',
        name: 'The Leather-to-Skin Protocol',
        body: [
          'A grounding tool from leather and kink culture. Firm, heavy pressure on the body can calm the alarm when your thinking brain has checked out. That could be a harness, tight gear, boots or weight. This is support, not medicine. Here, kink is a skill set, not a symptom.',
        ],
      },
      {
        id: '24-hour-sovereign-pause',
        name: 'The 24-Hour Sovereign Pause',
        body: [
          'Wait one full day before you answer, decide or act on something that set off your alarm. You don’t fix an overheated engine on the side of the road. You let it cool, then look under the hood. This is for fake emergencies, like the email, the text, or “we need to talk.” It’s not for real ones.',
        ],
      },
      {
        id: 'micro-yes',
        name: 'The Micro-Yes',
        body: [
          'The smallest step your body will honestly agree to. Your mind may be panicking about the whole job. So don’t aim for “write the report.” Aim for “open the laptop.” One tiny yes gets the engine turning.',
        ],
      },
      {
        id: 'externalize-everything',
        name: 'Externalize Everything',
        body: [
          'Nothing important should live only in your head. Put plans, choices and next steps where you can see them, like on paper, a phone or a wall. Your working memory is a small desk. Stop trying to fit the whole filing cabinet on it.',
        ],
      },
      {
        id: 'somatic-buffer',
        name: 'Somatic Buffer',
        body: [
          'A pause between what sets you off and what you do next. That pause gives you room to pick a grounded response instead of a knee-jerk defense.',
        ],
      },
    ],
  },
  {
    id: 'bodies-intimacy-and-relationships',
    title: 'Bodies, intimacy and relationships',
    terms: [
      {
        id: 'biometric-spectator',
        name: 'Biometric Spectator',
        body: [
          'Watching and grading yourself during sex instead of feeling it. You keep checking your arousal, how your body looks and how you’re doing. Meanwhile, you miss the moment. It’s one way the Performance Paradox shows up in the bedroom.',
        ],
      },
      {
        id: 'telemetry-loss',
        name: 'Telemetry Loss',
        body: [
          'In a relationship, you and your partner send each other small, steady signals that help you both stay calm. When a partner pulls away with no explanation, those signals cut out. Your body goes on high alert, and your mind starts building a case to explain the silence. That case-building is the court in your head at work.',
        ],
      },
      {
        id: 'second-closet',
        name: 'The Medical Trial & Second Closet',
        aliases: ['medical-trial'],
        body: [
          'For people into BDSM or non-monogamy, a doctor’s visit can feel like a trial. Bias from providers leads many people to hide their real lives in the exam room. That’s a second closet. When you hide, some health needs, like pelvic or gut problems, can get missed.',
        ],
      },
      {
        id: 'somatic-debt',
        name: 'Somatic Debt',
        body: [
          'Stress that builds up in the body when your nervous system doesn’t get safe, affirming care. It can show up as tension in the pelvis that won’t let go, or as trouble with your gut.',
        ],
      },
      {
        id: 'sovereign-bodies-protocol',
        name: 'The Sovereign Bodies Protocol',
        body: [
          'A three-part way we work with the body, pleasure and relationships.',
          'Internal Audit: mapping your minority stress and the places where the Auditor oversteps.',
          'Somatic Sovereignty: getting back in touch with feeling in your body, using the Integrated Pleasure Model.',
          'Relational Engineering: making clear agreements with partners, written like plans that lower risk.',
        ],
      },
      {
        id: 'total-power-exchange',
        name: 'Total Power Exchange (TPE) / Better Captain / Secure Base in the Dungeon',
        aliases: ['better-captain', 'secure-base-in-the-dungeon'],
        body: [
          'Power exchange, with full consent, can be a planned and safe structure. You hand control of your Body Dashboard to a partner you trust for a set time. For that time, the Auditor is fired. That makes a safe space to let your guard down and be vulnerable.',
        ],
      },
    ],
  },
];

const borrowedTerms: Term[] = [
  {
    id: 'body-first-mind-second',
    name: 'Body first, mind second',
    body: [
      'Our founder Joshua’s rule for where to start. Check the body before the mind. That means seeing a medical doctor to rule things out, then doing therapy. When you ground yourself, go from the bottom up: feet, then stomach, then heart, then eyes, then mind.',
    ],
  },
  {
    id: 'dbt',
    name: 'DBT (Dialectical Behavior Therapy)',
    body: [
      'A set of skills for handling big feelings. “Dialectical” means two things can be true at once. You can accept yourself and still want to change.',
    ],
    credit: <>Created by psychologist {ext('https://linehaninstitute.org/', 'Marsha Linehan')}. Try our <Link href="/resources/dbt-workbook" className="text-[#D3B127] underline">free DBT workbook</Link>.</>,
  },
  {
    id: 'radical-acceptance',
    name: 'Radical Acceptance',
    body: [
      'Stop fighting a fact that’s already true. Accepting a fact isn’t liking it, and it isn’t giving up. It’s standing on solid ground so you can pick your next move.',
      'Think about the weather. If it’s pouring rain, you can go outside and yell at the sky that it shouldn’t be raining. That won’t help. It just gets you wet. Or you can look up and say, “Okay, it’s raining.” Now you have options: check the forecast, grab a jacket or some boots, or stay inside.',
      'Pain is part of hard stuff. The extra layer, the “this shouldn’t be happening,” is what grinds you down.',
    ],
    credit: (
      <>
        Rooted in Buddhist meditation. The idea is thousands of years old and comes from Buddhist teaching about letting go of clinging. Psychologist {ext('https://linehaninstitute.org/', 'Marsha Linehan')} was the first to give it this name, as a DBT skill in 1993. She drew it from her own Zen training. Meditation teacher {ext('https://www.tarabrach.com/', 'Tara Brach')} then brought it to a huge audience with her 2003 book Radical Acceptance. Read more in <Link href="/resources/radical-acceptance" className="text-[#D3B127] underline">Radical Acceptance for ADHD and autistic brains</Link>.
      </>
    ),
  },
  {
    id: 'observe-and-describe',
    name: 'Observe and Describe',
    body: ['Notice what’s happening, then put it in plain words. No judging. Start with the body: “My chest is tight. My hands are cold.”'],
    credit: 'From DBT.',
  },
  {
    id: 'chain-analysis',
    name: 'Chain Analysis',
    body: ['Walking back through what happened, one link at a time. What set it off? What did you think, feel and do next? You find the weak link so you can swap it out next time.'],
    credit: 'From DBT.',
  },
  {
    id: 'opposite-action',
    name: 'Opposite Action',
    body: ['A feeling pushes you to do something that won’t help. So you do the opposite. In relationships, it often means you step toward the person, even when your nervous system is screaming at you to run.'],
    credit: 'From DBT.',
  },
  {
    id: 'name-the-cycle',
    name: 'Name the Cycle',
    body: ['Couples get stuck in the same fight on repeat. One person chases, the other pulls away. Naming the pattern makes the cycle the problem, not your partner.'],
    credit: <>From EFT (Emotionally Focused Therapy), created by {ext('https://iceeft.com/', 'Sue Johnson')}.</>,
  },
  {
    id: 'demon-dialogue',
    name: 'Demon Dialogue / Codependency Dance',
    aliases: ['codependency-dance'],
    body: ['A fight pattern that keeps itself going. Often one partner chases and the other pulls away. Each person’s fear feeds the other person’s fear, so the loop keeps spinning.'],
    credit: <>Demon Dialogue comes from EFT, created by {ext('https://iceeft.com/', 'Sue Johnson')}.</>,
  },
  {
    id: 'shame-vs-guilt',
    name: 'Shame vs. guilt',
    body: ['Guilt says “I did something bad.” Shame says “I am bad.” Guilt can help you change. Shame keeps you stuck and hiding.'],
    credit: <>From researcher {ext('https://brenebrown.com/', 'Brené Brown')}.</>,
  },
  {
    id: 'vulnerability-hangover',
    name: 'Vulnerability hangover',
    body: ['That “oh no, why did I share that” feeling after you open up. It’s normal. It doesn’t mean you were wrong to share.'],
    credit: <>Also from {ext('https://brenebrown.com/', 'Brené Brown')}.</>,
  },
  {
    id: 'shame-resilience',
    name: 'Shame resilience',
    body: ['Shame will still show up. Shame resilience means you notice it in your body and your feelings, then move through it with kindness toward yourself. The goal isn’t to never feel shame again.'],
    credit: <>Also from {ext('https://brenebrown.com/', 'Brené Brown')}.</>,
  },
  {
    id: 'belonging-vs-fitting-in',
    name: 'Belonging vs. fitting in',
    body: ['Fitting in means you bend yourself into a shape other people can easily swallow. Belonging starts when you accept yourself as you are. That includes how your brain is wired and how you learned to bond with people.'],
    credit: <>Also from {ext('https://brenebrown.com/', 'Brené Brown')}.</>,
  },
  {
    id: 'the-body-keeps-the-score',
    name: 'The body keeps the score',
    body: ['Trauma doesn’t just live in memories. It lives in the body too. That’s why tight shoulders, a racing heart or a knot in your gut can show up long after the danger is gone.'],
    credit: <>From psychiatrist {ext('https://www.besselvanderkolk.com/', 'Bessel van der Kolk')}.</>,
  },
  {
    id: 'masking',
    name: 'Masking',
    body: ['Hiding how you really feel, think or work so you can fit in. Many queer, ADHD and autistic folks learned it to stay safe. It works. It also wears you out.'],
  },
  {
    id: 'point-of-performance',
    name: 'Point of performance',
    body: ['ADHD is not a problem of knowing what to do. It’s a problem of doing it at the moment it counts. So help has to show up right there, at that moment.'],
    credit: <>From ADHD researcher {ext('https://www.russellbarkley.org/', 'Russell Barkley')}.</>,
  },
  {
    id: 'rejection-sensitive-dysphoria',
    name: 'Rejection Sensitive Dysphoria (RSD)',
    body: ['A sharp, fast sting from feeling rejected or criticized. It’s common with ADHD. A short text like “ok.” can feel like a punch.'],
  },
  {
    id: 'alexithymia',
    name: 'Alexithymia',
    body: ['Having a hard time naming what you feel. It’s common in autistic folks and trauma survivors. The fix isn’t more feeling words. It’s body clues, like a 1 to 10 scale.'],
    credit: <>Read more in <Link href="/blog/alexithymia-cant-name-your-feelings" className="text-[#D3B127] underline">When You Can’t Name Your Feelings</Link>.</>,
  },
  {
    id: 'interoception',
    name: 'Interoception',
    body: ['Your sense of what’s going on inside your body: hunger, thirst, a full bladder, a racing heart.'],
    credit: <>{ext('https://www.kelly-mahler.com/', 'Kelly Mahler')} teaches ways to build it, one body signal at a time.</>,
  },
  {
    id: 'window-of-tolerance',
    name: 'Window of tolerance',
    body: ['The zone where you can feel stuff and still think straight. Above it, you’re flooded or panicky. Below it, you’re numb or shut down. Skills help you get back in the zone.'],
    credit: <>Psychiatrist {ext('https://drdansiegel.com/', 'Dan Siegel')} coined the term in his 1999 book The Developing Mind. Pat Ogden later built body-based ways to widen the window in Trauma and the Body (2006).</>,
  },
  {
    id: 'minority-stress',
    name: 'Minority stress',
    body: [
      'The ongoing stress of living with prejudice and stigma. It comes from two places. Distal stress comes from outside you, like discrimination or harassment. Proximal stress lives inside you, like shame you’ve taken in from the world and always bracing to be rejected.',
      'Being queer, being neurodivergent and your race all sit under this umbrella. The Double Outsider is one part of it.',
    ],
    credit: 'From researcher Ilan Meyer’s minority stress model.',
  },
  {
    id: 'earned-security',
    name: 'Earned security',
    body: ['Attachment is the way you bond with the people closest to you. Maybe you learned a shaky way to bond as a kid. Earned security means you see that old style as a way you learned to survive. Then, as an adult, you build a secure one.'],
    credit: 'From attachment research.',
  },
];

function TermEntry({ term }: { term: Term }) {
  return (
    <section id={term.id} className="somatic-card scroll-mt-24">
      {term.aliases?.map((alias) => (
        <span key={alias} id={alias} className="block scroll-mt-24" aria-hidden="true" />
      ))}
      <h3 className="mb-3 text-xl font-bold text-[#CBB26A]">
        <a href={`#${term.id}`} className="hover:underline">{term.name}</a>
      </h3>
      <div className="space-y-3 text-base leading-relaxed text-[#C0BFBC]">
        {term.body.map((paragraph) => (
          <p key={paragraph.slice(0, 40)}>{paragraph}</p>
        ))}
        {term.credit ? <p className="text-sm italic text-[#CCDEE0]">{term.credit}</p> : null}
      </div>
    </section>
  );
}

export default function GlossaryPage() {
  const title = 'Queer Pathways Glossary: The Words We Use, in Plain Language';
  const description =
    'Plain-language definitions of the terms we use at Queer Pathways, like the Double Outsider, the Ambiguity Tax, the Internal Courtroom and the Centaur Framework.';
  const allTerms = [...houseGroups.flatMap((group) => group.terms), ...borrowedTerms];
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'DefinedTermSet',
    name: 'Queer Pathways Glossary',
    url: 'https://queerpathways.org/resources/glossary',
    hasDefinedTerm: allTerms.map((term) => ({
      '@type': 'DefinedTerm',
      name: term.name,
      description: term.body[0],
      url: `https://queerpathways.org/resources/glossary#${term.id}`,
    })),
  };

  return (
    <ClinicalShell title={title} description={description}>
      <Head>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }} />
      </Head>
      <div className="mx-auto max-w-4xl px-4 py-16 sm:py-20">
        <p className="mb-6 text-sm">
          <Link href="/resources/library" className="text-[#CCDEE0] hover:text-[#CBB26A]">&larr; Back to the Resource Library</Link>
        </p>
        <header className="mb-12 border-l-4 border-[#D3B127] bg-[#0A1D08] p-6 sm:p-8">
          <p className="mb-3 text-xs font-bold uppercase text-[#D3B127]">Glossary</p>
          <h1 className="mb-5 text-3xl font-extrabold tracking-normal text-[#CBB26A] sm:text-4xl">The Words We Use</h1>
          <div className="max-w-3xl space-y-4 text-lg leading-relaxed text-[#C0BFBC]">
            <p>
              These are the words we use at Queer Pathways, in plain language. Most of them are our own. They are not diagnoses, and you won’t find them in a medical manual. They are names for stuff you may have felt for years without having a word for it. A few come from real therapy models, and we say which ones.
            </p>
            <p className="text-base">This page is for learning. It is not medical advice, and it doesn’t replace therapy.</p>
          </div>
        </header>

        <nav aria-label="Glossary sections" className="mb-12 border border-[#3E6830] bg-[#0A1D08] p-5 text-sm">
          <p className="mb-2 font-bold text-[#CBB26A]">Jump to</p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {houseGroups.map((group) => (
              <li key={group.id}>
                <a href={`#${group.id}`} className="text-[#CCDEE0] hover:text-[#CBB26A]">{group.title}</a>
              </li>
            ))}
            <li>
              <a href="#therapy-words-we-borrow" className="text-[#CCDEE0] hover:text-[#CBB26A]">Therapy words we borrow</a>
            </li>
          </ul>
        </nav>

        <h2 className="mb-8 text-2xl font-extrabold text-[#CBB26A]">Queer Pathways terms</h2>
        {houseGroups.map((group) => (
          <div key={group.id} id={group.id} className="mb-14 scroll-mt-24">
            <h2 className="mb-4 text-xl font-bold uppercase tracking-wide text-[#D3B127]">{group.title}</h2>
            {group.intro?.map((paragraph) => (
              <p key={paragraph.slice(0, 40)} className="mb-6 text-lg leading-relaxed text-[#C0BFBC]">{paragraph}</p>
            ))}
            <div className="space-y-6">
              {group.terms.map((term) => (
                <TermEntry key={term.id} term={term} />
              ))}
            </div>
          </div>
        ))}

        <div id="therapy-words-we-borrow" className="mb-14 scroll-mt-24">
          <h2 className="mb-4 text-2xl font-extrabold text-[#CBB26A]">Therapy words we borrow</h2>
          <p className="mb-6 text-lg leading-relaxed text-[#C0BFBC]">
            These come from real therapy models and researchers. We use them a lot, so here they are in plain words.
          </p>
          <div className="space-y-6">
            {borrowedTerms.map((term) => (
              <TermEntry key={term.id} term={term} />
            ))}
          </div>
        </div>

        <aside className="mt-12 border-t border-[#3E6830] pt-10 text-center">
          <h2 className="mb-4 text-2xl font-extrabold text-[#CBB26A]">Put a Name to It, Then Book Your Intake Assessment</h2>
          <p className="mx-auto mb-6 max-w-2xl text-base leading-relaxed text-[#C0BFBC]">
            If something on this page sounds a lot like your life, you don’t have to untangle it alone. We see queer adults and couples by telehealth across Pennsylvania.
          </p>
          <a href="/#therapy-notes-widget" className="btn-somatic-primary">
            Book Your Intake Assessment
          </a>
          <p className="mx-auto mt-10 max-w-2xl text-sm leading-relaxed text-[#C0BFBC]">
            If you’re in crisis, call or text {ext('https://988lifeline.org/', '988')} any time. You can also build a plan ahead of time with our{' '}
            <Link href="/resources/safety-plan" className="text-[#D3B127] underline">safety plan</Link>.
          </p>
          <p className="mt-6 text-xs text-[#C0BFBC]/70">Joshua Jonassaint, LCSW (PA #CW023073)</p>
        </aside>
      </div>
    </ClinicalShell>
  );
}
