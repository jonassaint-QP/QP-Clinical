import { InteriorPage } from '../components/InteriorPage';

export default function GoodFaithEstimatePage() {
  return (
    <InteriorPage
      title="Notice of Good Faith Estimate & Reimbursement Architecture"
      description="No Surprises Act pricing and out-of-network reimbursement information for Queer Pathways clinical services."
      eyebrow="Under the US No Surprises Act"
      introduction="This notice explains your right to a Good Faith Estimate, the current Dignity Investment fee schedule, fees for additional services such as letters, records and court appearances, and reimbursement documentation available after payment."
      sections={[
        {
          title: 'Provider Information',
          body: (
            <div className="space-y-2">
              <p><strong>Provider NPI (Type 1):</strong> 1922592591</p>
              <p><strong>Aetna Provider PIN (PA):</strong> 6797426</p>
              <p><strong>Administrative Contact:</strong> <a href="mailto:jonassaint@queerpathways.org" className="text-[#D3B127] underline">jonassaint@queerpathways.org</a></p>
            </div>
          ),
        },
        {
          title: '1. Good Faith Estimate Standard (No Surprises Act)',
          body: <p>You have the right to receive a Good Faith Estimate explaining the total expected cost of your non-emergency health care items and services. Under federal law, health care providers must give patients who do not have insurance or who are not using insurance an estimate of the bill for medical items and services upon request and before scheduling.</p>,
        },
        {
          title: '2. Dignity Investment Fee Schedule (Locked Through March 30, 2027)',
          body: (
            <div className="space-y-4">
              <div className="overflow-x-auto">
                <table className="w-full border-collapse text-left text-sm">
                  <caption className="sr-only">Clinical services with CPT codes, fees, number of sessions and estimated totals</caption>
                  <thead>
                    <tr className="border-b border-[#3E6830] text-[#CBB26A]">
                      <th scope="col" className="py-2 pr-3 font-bold">Service</th>
                      <th scope="col" className="py-2 pr-3 font-bold">CPT</th>
                      <th scope="col" className="py-2 pr-3 font-bold">Fee</th>
                      <th scope="col" className="py-2 pr-3 font-bold"># Sessions</th>
                      <th scope="col" className="py-2 font-bold">Est. Total</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      ['Individual intake assessment (diagnostic evaluation), 60 min', '90791', '$225', '1', '$225'],
                      ['Relationship/couples intake assessment (diagnostic evaluation), 60 min', '90791', '$250', '1', '$250'],
                      ['Individual therapy, 55 min', '90834', '$150', 'Varies', 'Varies'],
                      ['Relationship/couples therapy, 55 min', '90847', '$200', 'Varies', 'Varies'],
                    ].map(([service, cpt, fee, count, total]) => (
                      <tr key={service} className="border-b border-[#3E6830]/60 align-top">
                        <th scope="row" className="py-3 pr-3 font-semibold">{service}</th>
                        <td className="py-3 pr-3 font-mono">{cpt}</td>
                        <td className="py-3 pr-3 font-bold text-[#D3B127]">{fee}</td>
                        <td className="py-3 pr-3">{count}</td>
                        <td className="py-3">{total}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="text-sm">The number of sessions and estimated total for ongoing therapy depend on your treatment plan, so they are filled in on the personal Good Faith Estimate you receive before scheduling. All fees are in USD.</p>
              <p className="text-sm"><strong>Autonomy &amp; Executive Coaching Masterclass:</strong> coaching intake $200 USD; sessions $150 USD (1 hour) / $200 USD (2 hours). Coaching is not a health care service, so it has no CPT code.</p>
            </div>
          ),
        },
        {
          title: '3. Fees for Additional Services',
          body: (
            <div id="additional-services" className="scroll-mt-32 space-y-6">
              <div>
                <h3 className="font-bold text-[#CBB26A]">Letters and Forms (ESA, surgery, FMLA, Workers&apos; Compensation)</h3>
                <p className="mt-1">$50 USD for the first page, $25 USD for each additional page.</p>
              </div>
              <div>
                <h3 className="font-bold text-[#CBB26A]">Records Requests</h3>
                <p className="mt-1">$25 USD. Records are prepared and mailed after receipt of payment and a completed Release of Information.</p>
              </div>
              <div className="space-y-3">
                <h3 className="font-bold text-[#CBB26A]">Court Appearances</h3>
                <p>Clients are discouraged from having their clinician(s) subpoenaed for court. While your attorney may initiate the subpoena request, it does not necessarily mean that the clinician&apos;s testimony will be solely in your favor. The clinician will only testify to the facts of the case and of their professional assessment. Please be advised that your attorney is responsible for the court appearance and testimony fees.</p>
                <ul className="list-disc space-y-2 pl-5">
                  <li><strong>Records Request Preparation:</strong> $150 USD per hour</li>
                  <li><strong>Phone Calls:</strong> $150 USD per hour</li>
                  <li><strong>Emails:</strong> $15 USD per email</li>
                  <li><strong>Letters:</strong> $50 USD per page</li>
                  <li><strong>Testimony:</strong> $150 USD per hour</li>
                  <li><strong>Mileage:</strong> $0.55 USD per mile</li>
                  <li><strong>Time away from office due to court appearance:</strong> $200 USD per hour</li>
                </ul>
              </div>
            </div>
          ),
        },
        {
          title: '4. Approved Out-of-Network Reimbursement Policy',
          body: (
            <div className="space-y-3">
              <p>For out-of-network PPO insurance plans in Pennsylvania, <strong>we issue itemized superbills and insurance-ready invoices directly upon payment, and Queer Pathways submits the superbill to your insurance on your behalf for out-of-network reimbursement</strong>.</p>
              <p>In Pennsylvania, in-network coverage is active for Aetna (PIN #6797426), Highmark BCBS, and Curative.</p>
            </div>
          ),
        },
      ]}
    />
  );
}
