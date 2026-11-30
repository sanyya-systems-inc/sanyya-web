import { createFileRoute, Link } from "@tanstack/react-router";
import { LegalDocument } from "@/components/legal/LegalDocument";
import { pageHead } from "@/lib/page-head";

export const Route = createFileRoute("/legal/privacy")({
  head: () => pageHead({
    path: "/legal/privacy",
    image: "/og/home.png",
    title: "Privacy Policy · Sanyya",
    description: "Privacy Policy for Sanyya Systems, Inc.",
  }),
  component: PrivacyPolicy,
});

function PrivacyPolicy() {
  return (
    <LegalDocument title="Privacy Policy" effectiveDate="September 25, 2026">
      <p>This Privacy Policy describes how Sanyya Systems, Inc. ("Sanyya," "we," "us"), collects and uses information through our website at sanyya.ai and our purchasing and spend control platform (together, the "Service").</p>
      <p><strong>A note on roles:</strong> when your organization uses Sanyya, the purchasing records, documents, and vendor information your team submits ("Customer Data") belong to your organization, and we process them on its behalf under our Terms of Service. This policy covers Customer Data only to describe how we safeguard it; your organization controls it.</p>

      <section>
        <h2>What we collect</h2>
        <p><strong>Account information.</strong> Name, work email address, role, and organization when you or your admin creates an account.</p>
        <p><strong>Billing information.</strong> Billing contact name, email, and address for your organization. We do not collect or store bank account numbers or payment card details; payments are processed by our payment provider (Intuit QuickBooks Payments), which handles that information under its own terms.</p>
        <p><strong>Customer Data.</strong> Purchase requests, purchase orders, invoices, packing slips, vendor records, and related documents your team submits or connects. These may include business contact details of your vendors.</p>
        <p><strong>Website information.</strong> If you sign up for updates or early access on our marketing website, we collect your email address (managed through Loops, our marketing email platform). Our marketing website uses Google Analytics, which collects usage information such as pages visited, approximate location, device and browser type, through cookies. You can control cookies in your browser settings.</p>
        <p>Our hosting provider sets one strictly necessary cookie. It makes sure every page you load comes from the same version of the site. It holds no information about you and expires within 7 days.</p>
        <p><strong>Service usage information.</strong> Within the platform itself, we collect information about how your team uses the Service, such as features used and actions taken, through our product analytics provider, PostHog. We use this to understand and improve the product.</p>
        <p><strong>Technical and error information.</strong> When something goes wrong we record diagnostic information through our error monitoring provider, Sentry: the error itself, the page or background job it occurred in, and identifiers for the account and organization involved. These records are configured to exclude names, email addresses, amounts, and document contents.</p>
        <p><strong>Support and communications.</strong> Messages you send us, including support requests.</p>
      </section>

      <section>
        <h2>How we use it</h2>
        <p>To provide, secure, and support the Service; to set up and bill your organization; to send service communications; to send product updates and marketing emails you can unsubscribe from at any time; to understand usage in aggregate and improve the Service. We may use aggregated, de-identified data that does not identify any person or organization.</p>
        <p>We do not use Customer Data to train machine learning models, and our agreements with our providers do not permit them to.</p>
        <p>We do not sell personal information, and we do not share it for cross-context behavioral advertising.</p>
      </section>

      <section>
        <h2>Automated document processing</h2>
        <p>The Service extracts information from documents you submit, such as quotes, work orders, invoices, and packing slips, using automated processing that includes a third-party AI provider, Google (Gemini API). Documents are processed to provide the Service, are not used by the provider to train its models, and are handled under our agreement with that provider.</p>
        <p>We keep diagnostic records of this processing with Langfuse, our AI observability provider, so that we can investigate extraction errors. Those records include part of the extracted output, which can contain vendor names, line item descriptions, and amounts taken from the document.</p>
      </section>

      <section>
        <h2>Who we share it with</h2>
        <p>We share information only with service providers that help us run Sanyya, under contracts limiting their use of it:</p>
        <ul>
          <li>Supabase, database, authentication, and document storage</li>
          <li>Render, application hosting, background processing, and queue infrastructure</li>
          <li>Google, document extraction (Gemini API, described above), marketing website analytics (Google Analytics), and business email (Google Workspace)</li>
          <li>Langfuse, diagnostic records of automated document extraction (described above)</li>
          <li>Sentry, error monitoring and application diagnostics</li>
          <li>PostHog, product usage analytics</li>
          <li>Resend, delivery of service emails such as approval notifications and team invitations</li>
          <li>Loops, delivery of marketing emails to people who sign up on our website</li>
          <li>Intuit (QuickBooks), invoicing and payments</li>
          <li>Website hosting provider, marketing website hosting</li>
          <li>Integration partners you connect at your direction, such as your card program, messaging tools, accounting systems, or AI assistants you authorize; data flows to those services only when your organization connects them</li>
        </ul>
        <p>We may also disclose information if required by law, to protect rights and safety, or in connection with a merger, acquisition, or sale of assets, in which case this policy continues to apply to the transferred information.</p>
      </section>

      <section>
        <h2>Security and retention</h2>
        <p>We protect information with measures including encryption in transit and at rest, access controls, and audit logging. No system is perfectly secure, and we encourage strong passwords and prompt reporting of any suspected unauthorized access to <a href="mailto:support@sanyya.ai">support@sanyya.ai</a>.</p>
        <p>If a confirmed security incident affects your organization's Customer Data, we will notify your organization's designated admins within 72 hours of confirming it, with what happened, which data was involved, and what we are doing about it.</p>
        <p>We keep account information for as long as the account is active. After an organization's subscription ends, Customer Data remains available for export for 60 days, after which we may delete it, except copies in routine backups or as required by law. Website and marketing data is kept until you unsubscribe or ask us to delete it.</p>
      </section>

      <section>
        <h2>Your choices and rights</h2>
        <p>You can unsubscribe from marketing emails using the link in any message. You can request access to, correction of, or deletion of your personal information by emailing <a href="mailto:support@sanyya.ai">support@sanyya.ai</a>; we will respond within a reasonable time and honor requests as required by applicable law, including California law. If your information lives inside an organization's Customer Data, we may direct your request to that organization, since it controls that data.</p>
        <p>Our website does not respond to browser Do Not Track signals, though you can limit cookies through your browser and through Google Analytics' opt-out tools.</p>
      </section>

      <section>
        <h2>Children</h2>
        <p>The Service is for businesses and is not directed to anyone under 16. We do not knowingly collect personal information from children.</p>
      </section>

      <section>
        <h2>Changes and contact</h2>
        <p>If we make material changes to this policy, we will post the updated version with a new effective date and notify account holders by email or in-Service notice.</p>
        <p>Questions: <a href="mailto:support@sanyya.ai">support@sanyya.ai</a>. Legal notices: <a href="mailto:legal@sanyya.ai">legal@sanyya.ai</a>.</p>
      </section>

      <p>See also our <Link to="/legal/terms">Terms of Service</Link>. Questions: <a href="mailto:support@sanyya.ai">support@sanyya.ai</a>. Legal notices: <a href="mailto:legal@sanyya.ai">legal@sanyya.ai</a>.</p>
    </LegalDocument>
  );
}
