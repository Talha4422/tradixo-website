import LegalLayout, { LegalSection } from "@/components/LegalLayout";
import { site } from "@/lib/site";
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata({
  title: "Terms & Conditions",
  description: "The terms and conditions governing purchases and use of the Tradixo website.",
  path: "/terms-conditions",
});

export default function TermsPage() {
  return (
    <LegalLayout title="Terms & Conditions" updated="15 August 2026">
      <LegalSection title="1. Acceptance of terms">
        <p>
          These Terms & Conditions govern your use of the {site.name} website and any purchase
          made through it. By placing an order or using our services, you agree to be bound by
          these terms.
        </p>
      </LegalSection>

      <LegalSection title="2. Products and condition grading">
        <p>
          Products are sold as New, Renewed (Grade A, B or C) or Customer Return, as described
          on each product listing. Grade descriptions are provided in good faith based on our
          internal testing standard and are indicative of typical cosmetic and functional
          condition, not a guarantee of a specific unit's exact appearance.
        </p>
      </LegalSection>

      <LegalSection title="3. Orders and pricing">
        <p>
          Prices are listed in euros and, for consumer sales, include applicable VAT unless
          stated otherwise. Prices for bulk and B2B orders are confirmed by quotation and may
          vary based on volume, availability and market conditions. We reserve the right to
          correct pricing errors and to cancel orders affected by such errors, with a full refund.
        </p>
      </LegalSection>

      <LegalSection title="4. Payment">
        <p>
          We accept payment via Stripe, PayPal, major debit/credit cards and, for approved
          business accounts, bank transfer. Orders are processed once payment is confirmed.
          For B2B accounts, agreed payment terms are set out in a separate commercial agreement.
        </p>
      </LegalSection>

      <LegalSection title="5. Warranty">
        <p>
          New products carry the manufacturer's standard warranty. Renewed and customer-return
          products carry a minimum 12-month Tradixo warranty covering functional defects, unless
          a different term is stated on the listing. Warranty does not cover accidental damage,
          liquid damage or unauthorized repairs. See our Refund Policy for remedy details.
        </p>
      </LegalSection>

      <LegalSection title="6. Consumer right of withdrawal">
        <p>
          Consumers within the EU have a 14-day right of withdrawal from receipt of goods, in
          line with Directive 2011/83/EU, as detailed in our Refund Policy. This right does not
          apply to B2B orders placed by registered businesses acting in a professional capacity.
        </p>
      </LegalSection>

      <LegalSection title="7. Intellectual property">
        <p>
          All content on this website, including text, graphics, logos and the Tradixo condition
          grading system, is the property of {site.legalName} or its licensors and may not be
          reproduced without written permission.
        </p>
      </LegalSection>

      <LegalSection title="8. Limitation of liability">
        <p>
          To the extent permitted by law, Tradixo's liability for indirect or consequential
          losses is excluded. Nothing in these terms limits liability for death, personal injury
          caused by negligence, or any liability that cannot be excluded under Spanish or EU law.
        </p>
      </LegalSection>

      <LegalSection title="9. Governing law">
        <p>
          These terms are governed by the laws of Spain. Any dispute not resolved amicably will
          be subject to the exclusive jurisdiction of the courts of Barcelona, without prejudice
          to any mandatory consumer-protection rights in your country of residence.
        </p>
      </LegalSection>

      <LegalSection title="10. Contact">
        <p>
          Questions about these terms can be sent to <a href={`mailto:${site.email}`}>{site.email}</a>.
        </p>
      </LegalSection>
    </LegalLayout>
  );
}
