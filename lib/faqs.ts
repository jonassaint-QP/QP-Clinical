// Plain-language answers to the questions people ask search engines and AI assistants
// about Queer Pathways. Used on /faq (with FAQPage schema) and, for the first few,
// in the "Quick answers" section of the home page. Keep facts in step with
// public/llms.txt, the GFE, and the insurance pages when fees or plans change.

export interface Faq {
  question: string;
  answer: string;
  link?: { href: string; label: string };
}

export const faqs: Faq[] = [
  {
    question: 'Do you take insurance?',
    answer:
      'Yes. Queer Pathways is in-network with Aetna, Highmark Blue Cross Blue Shield, and Curative in Pennsylvania. On another plan? Thrizer handles out-of-network reimbursement, or we send a superbill to your insurance for you.',
    link: { href: '/services', label: 'Services and insurance' },
  },
  {
    question: 'How much does therapy cost without insurance?',
    answer:
      'The first session is a 60-minute intake: $225 for individual therapy or $250 for couples and relationship therapy. After that, individual sessions are $150 and couples sessions are $200, each 55 minutes. A sliding scale is available. Just ask when you reach out.',
    link: { href: '/gfe', label: 'Good Faith Estimate and full fee list' },
  },
  {
    question: 'Is therapy online or in person?',
    answer:
      'Online only. Every session is by secure telehealth, and you need to be physically in Pennsylvania during each session. There is no public office, so you can do therapy from your couch or wherever you feel safe and private.',
  },
  {
    question: 'Do you see clients in Philadelphia?',
    answer:
      'Yes. Queer Pathways works with clients in Philadelphia and the surrounding counties, and anywhere else in Pennsylvania, from Philly to Pittsburgh.',
    link: { href: '/philly-queer-therapy', label: 'LGBTQ+ therapy in Philadelphia and Pennsylvania' },
  },
  {
    question: 'Who is the therapist?',
    answer:
      'Joshua Jonassaint, LCSW, a licensed clinical social worker in Pennsylvania (license CW023073). Joshua offers trauma-informed, LGBTQ+ affirming individual and couples therapy.',
    link: { href: '/philosophy#about', label: 'About Joshua' },
  },
  {
    question: 'Who do you work with?',
    answer:
      'LGBTQ+ preteens, teens, and adults, plus couples, including polyamorous relationships. Many clients are gay, bi, and queer men, trans and non-binary folks, and neurodivergent people with ADHD or autism. Allies are welcome too.',
  },
  {
    question: 'Do you specialize in therapy for gay, bi, and queer men?',
    answer:
      'Yes. A lot of the work here is with gay, bi, and queer men, including men who are questioning, coming out later in life, or who have sex with men without using any label. Common topics are shame, dating and the apps, relationships, sex, and identity.',
    link: { href: '/gay-mens-therapy-philadelphia', label: "Therapy for gay, bi, and queer men" },
  },
  {
    question: 'Do you offer couples therapy?',
    answer:
      'Yes, for queer couples and polyamorous relationships, including when one partner has ADHD or autism. The first session is a 60-minute relationship intake ($250), then 55-minute sessions ($200). Aetna, Highmark, and Curative may cover it.',
  },
  {
    question: 'Are you kink-friendly and poly-affirming?',
    answer:
      'Yes. Kink, leather, open relationships, and polyamory are welcome here without judgment. You will not have to explain or defend how you love.',
  },
  {
    question: 'Do I have to be sober to start therapy?',
    answer:
      'No. Whether you are still using, thinking about cutting back, or in recovery, including from chemsex, you can work with Queer Pathways. The only ask is that you come to each session sober.',
    link: { href: '/chemsex-recovery', label: 'Chemsex recovery support' },
  },
  {
    question: 'Do you work with ADHD and autism?',
    answer:
      'Yes. Therapy is built around how your brain actually works, with no pressure to mask. Burnout, executive dysfunction, rejection sensitivity, and shame are common topics.',
  },
  {
    question: 'Can you help with gender transition or letters for gender-affirming care?',
    answer:
      'Yes. You can explore your gender at your own pace, and Joshua writes letters and offers support for transition, with no gatekeeping and no proving yourself.',
  },
  {
    question: 'What happens in the first session?',
    answer:
      'The first session is a 60-minute intake assessment. We talk about what brought you here, what you want to change, and whether we are a good fit. You do not need to have it all figured out first.',
  },
  {
    question: 'How do I book, and how soon will I hear back?',
    answer:
      'Request your first session through the secure client portal, TherapyPortal. You will hear back within 7 business days. We check that you are in Pennsylvania and that we are a good fit for you.',
  },
  {
    question: 'Do you offer consultation or supervision for therapists?',
    answer:
      'Yes. Joshua offers one-on-one consultation for licensed therapists, plus supervision for Pennsylvania social workers earning hours toward licensure, at $75 per session.',
    link: { href: '/consultation', label: 'Consultation and supervision' },
  },
  {
    question: 'Is Queer Pathways a crisis service?',
    answer:
      'No. If you are in crisis, call 911 or call or text 988 any time. The resource library also lists LGBTQ+ crisis lines and a free, fillable safety plan.',
    link: { href: '/resources/library', label: 'Crisis lines and free resources' },
  },
];

// The first few questions, shown on the home page.
export const homeFaqs = faqs.slice(0, 4);

export function faqPageJsonLd(list: Faq[]) {
  return JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: list.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: { '@type': 'Answer', text: faq.answer },
    })),
  }).replace(/</g, '\\u003c');
}
