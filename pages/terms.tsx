import { InteriorPage } from '../components/InteriorPage';

export default function TermsPage() {
  return (
    <InteriorPage
      title="Queer Pathways LLC — Terms of Service & Clinical Scope"
      description="Terms governing Queer Pathways clinical information, telehealth access, and jurisdiction boundaries."
      eyebrow="Effective August 12, 2026"
      introduction="These terms define the jurisdictional scope of Queer Pathways LLC's virtual clinical services, and emergency limitations."
      sections={[
        {
          title: 'Operating Entity & Contact',
          body: (
            <div className="space-y-2">
              <p><strong>Operating Entity:</strong> Queer Pathways LLC</p>
              <p><strong>Administrative Inquiries:</strong> <a href="mailto:jonassaint@queerpathways.org" className="text-[#D3B127] underline">jonassaint@queerpathways.org</a></p>
            </div>
          ),
        },
        {
          title: '1. Telehealth Jurisdictional Scope',
          body: <p>Telehealth psychotherapy, clinical consultation, and specialized mental health services provided through queerpathways.org are strictly limited to eligible clients who are <strong>physically located within the Commonwealth of Pennsylvania at the exact time of session delivery</strong>. Clinical care is delivered exclusively by Joshua Samuel Jonassaint, LCSW, under an active Pennsylvania Licensed Clinical Social Worker credential (#CW023073).</p>,
        },
        {
          title: '2. Virtual Practice Sovereignty & Physical Address Protection',
          body: <p>Queer Pathways operates as a virtual-only telehealth practice. To preserve practice sovereignty, clinical licensing boundaries, and personal clinician safety, <strong>strictly zero physical practice addresses are displayed or maintained on public-facing web pages, footers, or metadata</strong>. All physical and administrative correspondence is handled through registered administrative routing nodes.</p>,
        },
        {
          title: '3. Emergency & Crisis Disclaimer',
          body: <p>Queer Pathways does not provide 24/7 emergency crisis intervention. If you are experiencing an acute life-threatening emergency, immediate risk of self-harm, or severe psychiatric distress, you must immediately contact emergency services (911 in the US and Canada), call or text the Suicide & Crisis Lifeline at <strong>988</strong>, or proceed to the nearest hospital emergency room.</p>,
        },
        {
          title: '4. Out-of-Network Reimbursement',
          body: <p>For out-of-network PPO insurance plans in Pennsylvania, we issue itemized superbills and insurance-ready invoices directly upon payment, and Queer Pathways submits the superbill to your insurance on your behalf for out-of-network reimbursement.</p>,
        },
        {
          title: 'Records & Retention',
          body: <p>How long clinical records are kept, and how they are destroyed, is set out in full on our <a href="/privacy" className="text-[#D3B127] underline">privacy page</a>. This page does not restate those periods.</p>,
        },
      ]}
      showBookingCta={false}
      trailingContact={<>Practice telephone: +1 (919) 219-1754. Joshua does not answer unscheduled calls. <a href="/faq#reaching-joshua" className="underline">Here is how to reach them</a>.</>}
    />
  );
}
