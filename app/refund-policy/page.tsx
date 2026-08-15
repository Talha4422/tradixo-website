import LegalLayout, { LegalSection } from "@/components/LegalLayout";
import { site } from "@/lib/site";
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata({
  title: "Refund Policy",
  description: "Tradixo's refund, return and warranty claim process for consumer and business orders.",
  path: "/refund-policy",
});

export default function RefundPolicyPage() {
  return (
    <LegalLayout title="Refund Policy" updated="15 August 2026">
      <LegalSection title="1. 14-day right of withdrawal">
        <p>
          Consumers ordering from within the EU may withdraw from a purchase within 14 calendar
          days of receiving the goods, without giving a reason, in line with EU Directive
          2011/83/EU. To exercise this right, contact <a href={`mailto:${site.supportEmail}`}>{site.supportEmail}</a>{" "}
          before the deadline.
        </p>
      </LegalSection>

      <LegalSection title="2. Condition of returned goods">
        <p>
          Devices must be returned in the condition they were received, including all original
          accessories and packaging where possible, with any activation locks (such as Find My
          iPhone or a Google/Samsung account lock) removed. Refunds may be reduced if a device
          shows use beyond what is necessary to check its nature and function.
        </p>
      </LegalSection>

      <LegalSection title="3. How to request a refund">
        <ul>
          <li>Email {site.supportEmail} with your order number and reason for return.</li>
          <li>We'll issue a return authorization and shipping instructions within 2 business days.</li>
          <li>Once the item is received and inspected, we process the refund within 5 business days.</li>
          <li>Refunds are issued to the original payment method (Stripe, PayPal or card).</li>
        </ul>
      </LegalSection>

      <LegalSection title="4. Warranty claims">
        <p>
          If a device develops a covered fault within the warranty period, contact our support
          team with your order number and a description of the issue. Verified claims are
          resolved by repair, replacement, or refund, at Tradixo's discretion, at no cost to you.
        </p>
      </LegalSection>

      <LegalSection title="5. What isn't covered">
        <ul>
          <li>Accidental damage, including drops, cracked screens and liquid damage.</li>
          <li>Wear and tear consistent with the stated condition grade.</li>
          <li>Unauthorized repairs or modifications carried out after delivery.</li>
          <li>Software issues unrelated to hardware defects.</li>
        </ul>
      </LegalSection>

      <LegalSection title="6. Bulk and B2B orders">
        <p>
          Returns for bulk and B2B orders are handled under the terms of the applicable
          commercial agreement. Please contact your account manager to initiate a claim.
        </p>
      </LegalSection>

      <LegalSection title="7. Refund timelines">
        <p>
          Once approved, refunds typically appear on your statement within 5–10 business days,
          depending on your bank or payment provider.
        </p>
      </LegalSection>
    </LegalLayout>
  );
}
