import LegalLayout, { LegalSection } from "@/components/LegalLayout";
import { site } from "@/lib/site";
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata({
  title: "Privacy Policy",
  description: "How Tradixo collects, uses and protects your personal data, in line with the EU GDPR.",
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return (
    <LegalLayout title="Privacy Policy" updated="15 August 2026">
      <LegalSection title="1. Who we are">
        <p>
          {site.legalName} ("Tradixo", "we", "us") is registered in Barcelona, Spain, at{" "}
          {site.address.line1}, {site.address.line2}. We are the data controller for the
          personal data described in this policy. You can reach our data protection contact
          at <a href={`mailto:${site.email}`}>{site.email}</a>.
        </p>
      </LegalSection>

      <LegalSection title="2. Data we collect">
        <p>We collect the following categories of personal data:</p>
        <ul>
          <li>Contact details you provide via forms, email or phone (name, email, phone, company).</li>
          <li>Order and billing information (delivery address, purchase history, payment status).</li>
          <li>Technical data (IP address, browser type, device identifiers, cookies) collected automatically when you use our website.</li>
          <li>Support correspondence, including messages sent via our contact form or WhatsApp.</li>
        </ul>
      </LegalSection>

      <LegalSection title="3. How we use your data">
        <p>We process personal data under the following legal bases (Article 6 GDPR):</p>
        <ul>
          <li><strong>Contract:</strong> to process orders, arrange shipping and provide after-sales support.</li>
          <li><strong>Legitimate interest:</strong> to respond to enquiries, prevent fraud and improve our services.</li>
          <li><strong>Consent:</strong> for optional marketing communications, which you can withdraw at any time.</li>
          <li><strong>Legal obligation:</strong> to meet accounting, tax and consumer-protection requirements.</li>
        </ul>
      </LegalSection>

      <LegalSection title="4. Sharing your data">
        <p>
          We share personal data only where necessary, with: payment processors (such as Stripe
          and PayPal) to complete transactions; carriers and logistics partners to deliver orders;
          IT and hosting providers under data-processing agreements; and public authorities where
          required by law. We do not sell personal data to third parties.
        </p>
      </LegalSection>

      <LegalSection title="5. International transfers">
        <p>
          Where data is transferred outside the European Economic Area, we rely on adequacy
          decisions or Standard Contractual Clauses approved by the European Commission to
          ensure an equivalent level of protection.
        </p>
      </LegalSection>

      <LegalSection title="6. Data retention">
        <p>
          We retain order and billing data for as long as required by Spanish tax and commercial
          law (generally six years). Contact form submissions not linked to an order are retained
          for up to 24 months, or until you request deletion.
        </p>
      </LegalSection>

      <LegalSection title="7. Your rights">
        <p>Under the GDPR, you have the right to:</p>
        <ul>
          <li>Access the personal data we hold about you.</li>
          <li>Request correction of inaccurate data.</li>
          <li>Request erasure ("right to be forgotten"), subject to legal retention obligations.</li>
          <li>Restrict or object to certain processing.</li>
          <li>Request data portability.</li>
          <li>Lodge a complaint with the Spanish Data Protection Agency (AEPD).</li>
        </ul>
        <p>
          To exercise any of these rights, email <a href={`mailto:${site.email}`}>{site.email}</a>.
        </p>
      </LegalSection>

      <LegalSection title="8. Cookies">
        <p>
          Our website uses essential cookies required for core functionality, and optional
          analytics cookies to understand site usage. You can manage cookie preferences through
          your browser settings at any time.
        </p>
      </LegalSection>

      <LegalSection title="9. Changes to this policy">
        <p>
          We may update this policy periodically. Material changes will be reflected in the
          "Last updated" date above, and significant changes will be communicated directly where
          appropriate.
        </p>
      </LegalSection>
    </LegalLayout>
  );
}
