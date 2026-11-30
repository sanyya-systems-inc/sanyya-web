import { createFileRoute, Link } from "@tanstack/react-router";
import { LegalDocument } from "@/components/legal/LegalDocument";
import { pageHead } from "@/lib/page-head";

export const Route = createFileRoute("/legal/terms")({
  head: () => pageHead({
    path: "/legal/terms",
    image: "/og/home.png",
    title: "Terms of Service · Sanyya",
    description: "Terms of Service for Sanyya Systems, Inc.",
  }),
  component: TermsOfService,
});

function TermsOfService() {
  return (
    <LegalDocument title="Terms of Service" effectiveDate="September 13, 2026">
      <p>These Terms of Service (the "Terms") are an agreement between Sanyya Systems, Inc., a Delaware corporation ("Sanyya," "we," "us"), and the organization accepting these Terms ("Customer," "you"). By creating an account or using the Service, the person accepting represents that they have authority to bind their organization, and these Terms take effect. If you do not agree, do not use the Service.</p>

      <section>
        <h2>1. The Service</h2>
        <p>Sanyya is a purchasing and spend control platform: purchase requests, approvals, purchase orders, receiving, invoice matching, and related reporting (the "Service"). Sanyya is a system of record for purchasing activity. It does not move money, process payments, hold funds, or store bank account or payment card credentials.</p>
      </section>

      <section>
        <h2>2. Accounts</h2>
        <p>You are responsible for the accuracy of information provided at signup, for maintaining the confidentiality of user credentials, and for all activity under your accounts. You will ensure your users comply with these Terms. Notify us promptly at <a href="mailto:support@sanyya.ai">support@sanyya.ai</a> of any unauthorized use.</p>
      </section>

      <section>
        <h2>3. Fees and payment</h2>
        <p><strong>Fees.</strong> The subscription fee is the amount presented to you at signup or otherwise agreed with us in writing (including partner arrangements). Fees are charged monthly.</p>
        <p><strong>Invoicing.</strong> We invoice monthly. Invoices are payable on receipt by ACH or card. If an invoice remains unpaid 30 days after its due date, we may suspend access after notice until payment is made.</p>
        <p><strong>Taxes.</strong> Fees are exclusive of applicable taxes. If we are required to collect sales, use, or similar taxes, they will appear as a separate line on your invoice. You are responsible for all taxes other than taxes on our income.</p>
        <p><strong>Changes.</strong> We may change fees with at least 30 days' written notice. Changes take effect at the start of the next monthly period after the notice period. If you do not accept a change, you may cancel before it takes effect.</p>
      </section>

      <section>
        <h2>4. Term and cancellation</h2>
        <p>The subscription runs month to month and renews automatically. You may cancel at any time by written notice to us or through the Service; cancellation takes effect at the end of the current monthly period. Fees already paid are non-refundable except where required by law. Either party may terminate for material breach if the breach is not cured within 30 days of written notice.</p>
      </section>

      <section>
        <h2>5. Your data</h2>
        <p><strong>Ownership.</strong> You own all data you or your users submit to the Service, including documents, purchase records, and vendor information ("Customer Data"). We claim no ownership of it.</p>
        <p><strong>Our use.</strong> You grant us the right to host, process, and display Customer Data solely to provide and support the Service, to comply with law, and as you otherwise direct. We may use aggregated, de-identified usage data that does not identify you or any person to improve the Service.</p>
        <p><strong>Export.</strong> You may export Customer Data through the Service, and we will provide an export on written request. For 60 days after termination, we will make Customer Data available for export on request; after that we may delete it, except copies retained under routine backups or as required by law.</p>
        <p><strong>Data processing.</strong> A Data Processing Addendum is available on request and, where executed, forms part of these Terms.</p>
      </section>

      <section>
        <h2>6. Confidentiality</h2>
        <p>Each party will protect the other's non-public information with at least reasonable care, use it only in connection with the Service, and not disclose it to third parties except to employees and contractors under equivalent obligations, or as required by law with notice where lawful. This obligation survives termination for three years; trade secrets remain protected as long as they qualify as such.</p>
      </section>

      <section>
        <h2>7. Third-party services</h2>
        <p>The Service can connect to third-party products you separately use (for example card programs, messaging tools, accounting systems, or AI assistants you connect to your Sanyya environment). Those products are governed by their own terms, and we are not responsible for them. You authorize us to exchange data with a third-party service only when you or your users connect it.</p>
      </section>

      <section>
        <h2>8. Automated processing and AI features</h2>
        <p>Portions of the Service use automated extraction and matching (for example reading invoices, matching documents, or answering questions about your data). Outputs may contain errors. The Service flags exceptions for human review, and you are responsible for reviewing flagged items and for final business decisions, including approvals and payments. AI-generated answers are produced from your own data but are not a substitute for your review of the underlying records.</p>
      </section>

      <section>
        <h2>9. Acceptable use</h2>
        <p>You will not: use the Service in violation of law; upload malicious code; attempt to access other customers' data; resell or provide the Service to third parties outside your organization except as agreed with us in writing (partner arrangements are agreed in writing); reverse engineer the Service except as permitted by law; or use the Service to build a competing product.</p>
      </section>

      <section>
        <h2>10. Our property</h2>
        <p>We own the Service, its software, and all related intellectual property. These Terms grant you a limited, non-exclusive, non-transferable right to use the Service during the subscription. Feedback you choose to give us may be used without obligation.</p>
      </section>

      <section>
        <h2>11. Disclaimers</h2>
        <p>The Service is provided "as is" and "as available." We do not warrant that it will be uninterrupted or error-free. To the maximum extent permitted by law, we disclaim all implied warranties, including merchantability, fitness for a particular purpose, and non-infringement. The Service is not accounting, tax, or legal advice; records and reports it produces support, but do not replace, your own financial controls and professional advisors.</p>
      </section>

      <section>
        <h2>12. Limitation of liability</h2>
        <p>To the maximum extent permitted by law: (a) neither party is liable for indirect, incidental, special, consequential, or punitive damages, or lost profits or revenues; and (b) each party's total liability under these Terms is capped at the fees you paid us in the 12 months before the event giving rise to the claim. These limits do not apply to your payment obligations, either party's breach of Section 6 (Confidentiality), or your breach of Section 9 (Acceptable Use).</p>
      </section>

      <section>
        <h2>13. Indemnification</h2>
        <p>You will defend and indemnify us against third-party claims arising from Customer Data or your use of the Service in violation of these Terms or law. We will defend and indemnify you against third-party claims that the Service, as provided by us, infringes their intellectual property rights, and we may resolve such a claim by modifying the Service, obtaining rights, or terminating and refunding prepaid unused fees.</p>
      </section>

      <section>
        <h2>14. Changes to the Service and these Terms</h2>
        <p>We may improve or modify the Service, and will not materially reduce its core functionality during a paid period without notice. We may update these Terms with at least 30 days' notice for material changes (by email or in-Service notice); continued use after the effective date is acceptance. If you do not accept, you may cancel before the change takes effect.</p>
      </section>

      <section>
        <h2>15. General</h2>
        <p><strong>Governing law.</strong> These Terms are governed by the laws of the State of California, excluding conflicts rules; exclusive venue is the state and federal courts located in San Francisco County, California, and both parties consent to that venue.</p>
        <p><strong>Entire agreement.</strong> These Terms, plus any executed DPA and any written order or partner arrangement, are the entire agreement and supersede prior discussions. If a written order conflicts with these Terms, the order controls.</p>
        <p><strong>Assignment.</strong> Neither party may assign these Terms without the other's consent, except to an affiliate or in connection with a merger, acquisition, or sale of substantially all assets, with notice.</p>
        <p><strong>Notices.</strong> Legal notices to us: <a href="mailto:legal@sanyya.ai">legal@sanyya.ai</a>. Notices to you: your account email.</p>
        <p><strong>Miscellaneous.</strong> No waiver by conduct; severability applies; the parties are independent contractors; no third-party beneficiaries.</p>
      </section>

      <p>See also our <Link to="/legal/privacy">Privacy Policy</Link>. Questions: <a href="mailto:support@sanyya.ai">support@sanyya.ai</a>. Legal notices: <a href="mailto:legal@sanyya.ai">legal@sanyya.ai</a>.</p>
    </LegalDocument>
  );
}
