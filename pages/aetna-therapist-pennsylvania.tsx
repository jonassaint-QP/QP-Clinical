import { InsurancePlanPage } from '../components/InsurancePlanPage';

const faqs = [
  {
    question: 'Do you take Aetna?',
    answer:
      'Yes. Queer Pathways is in-network with Aetna in Pennsylvania. Your Aetna plan can be used for your first session, individual therapy, and couples therapy when your plan covers it.',
  },
  {
    question: 'Do I need to live in Philadelphia?',
    answer:
      'No. All sessions are online, so you can be anywhere in Pennsylvania. You need to be in Pennsylvania during each session.',
  },
  {
    question: 'Does Aetna cover couples therapy?',
    answer:
      'It depends on your plan. Many plans only cover couples sessions when the work is tied to one partner\'s diagnosis. Ask Aetna if family or couples therapy is covered, and we will go over it with you before you start.',
  },
  {
    question: 'I have an Aetna Medicare or Aetna Better Health plan. Can I use it?',
    answer:
      'Not at this time. Aetna Medicare plans and Aetna Better Health (Medicaid) use separate networks, and we are not in-network with them right now.',
  },
  {
    question: 'What if my Aetna plan is from another state?',
    answer:
      'Call the member number on your card and ask if you can see an in-network provider in Pennsylvania by telehealth. You need to be in Pennsylvania during each session.',
  },
];

export default function AetnaTherapistPage() {
  return (
    <InsurancePlanPage
      planName="Aetna"
      title="LGBTQ+ Therapist Who Takes Aetna in Pennsylvania | Telehealth"
      description="Online therapy with Joshua Jonassaint, LCSW, in-network with Aetna in Pennsylvania. Individual and couples therapy for LGBTQ+ preteens, teens, and adults in Philadelphia and anywhere in PA."
      heading="LGBTQ+ Therapy That Takes Aetna, in Philadelphia and Across Pennsylvania"
      intro={
        <>
          <p>
            Queer Pathways is in-network with Aetna in Pennsylvania. You can use your Aetna plan for therapy with Joshua
            Jonassaint, LCSW, an affirming therapist for LGBTQ+ preteens, teens, adults, and couples.
          </p>
          <p>All sessions are online, so you can join from anywhere in Pennsylvania.</p>
        </>
      }
      planNotes={[
        {
          title: 'Which Aetna Plans',
          body: (
            <>
              <p>We are in-network with Aetna for Pennsylvania clients.</p>
              <p>
                Aetna Medicare plans and Aetna Better Health (Medicaid) use separate networks. We are not in-network with
                those plans at this time.
              </p>
            </>
          ),
        },
        {
          title: 'Checking Your Coverage',
          body: (
            <>
              <p>
                Aetna may ask for our provider number. Our Aetna provider PIN for Pennsylvania is{' '}
                <strong className="text-[#CBB26A]">6797426</strong>.
              </p>
              <p>Have your member ID card ready when you book.</p>
            </>
          ),
        },
      ]}
      faqs={faqs}
    />
  );
}
