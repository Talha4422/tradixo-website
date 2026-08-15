import LegalLayout, { LegalSection } from "@/components/LegalLayout";
import { site } from "@/lib/site";
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata({
  title: "Shipping Policy",
  description: "Delivery times, carriers, costs and coverage for Tradixo orders across Europe.",
  path: "/shipping-policy",
});

export default function ShippingPolicyPage() {
  return (
    <LegalLayout title="Shipping Policy" updated="15 August 2026">
      <LegalSection title="1. Coverage">
        <p>
          We ship from our warehouse in Barcelona, Spain, to 27 countries across the EU and UK.
          For destinations outside this list, contact <a href={`mailto:${site.supportEmail}`}>{site.supportEmail}</a>{" "}
          to check availability.
        </p>
      </LegalSection>

      <LegalSection title="2. Delivery times">
        <ul>
          <li>Spain & Portugal: 1–2 business days.</li>
          <li>France, Italy, Germany, Benelux: 2–4 business days.</li>
          <li>Rest of EU: 3–6 business days.</li>
          <li>United Kingdom: 4–7 business days (customs-dependent).</li>
          <li>Bulk/pallet orders: dispatched per agreed schedule, typically 5–10 business days.</li>
        </ul>
      </LegalSection>

      <LegalSection title="3. Shipping costs">
        <p>
          Shipping costs are calculated at checkout based on destination, weight and order value.
          Orders over €500 to EU destinations qualify for free standard shipping. Bulk order
          shipping is quoted individually.
        </p>
      </LegalSection>

      <LegalSection title="4. Tracking and insurance">
        <p>
          Every order is shipped with tracking and is insured for its full value against loss or
          damage in transit. Tracking details are emailed once your order is dispatched.
        </p>
      </LegalSection>

      <LegalSection title="5. Customs and import duties">
        <p>
          For shipments to the United Kingdom and other non-EU destinations, import duties or
          taxes may apply on arrival and are the responsibility of the recipient unless otherwise
          agreed in writing.
        </p>
      </LegalSection>

      <LegalSection title="6. Packaging">
        <p>
          Devices are shipped in protective, anti-static packaging appropriate to the product
          type, with tamper-evident sealing on individual units and reinforced cartons for
          multi-unit and pallet shipments.
        </p>
      </LegalSection>

      <LegalSection title="7. Delayed or lost shipments">
        <p>
          If your order hasn't arrived within the estimated window, contact{" "}
          <a href={`mailto:${site.supportEmail}`}>{site.supportEmail}</a> with your order number
          and we'll investigate with the carrier, issuing a replacement or refund if the shipment
          is confirmed lost.
        </p>
      </LegalSection>
    </LegalLayout>
  );
}
