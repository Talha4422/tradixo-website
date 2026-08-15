import Link from "next/link";
import SectionHeading from "@/components/SectionHeading";
import {
  CheckPointsIcon,
  EuropeIcon,
  RecycleIcon,
  ShieldIcon,
  TruckIcon,
} from "@/components/DeviceIcons";
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata({
  title: "Services",
  description:
    "Bulk B2B supply, device grading, trade-in and buyback, EU-wide logistics and after-sales support from Tradixo.",
  path: "/services",
});

const services = [
  {
    Icon: EuropeIcon,
    title: "Bulk & B2B supply",
    copy: "Volume purchasing for resellers, retailers and IT departments, with tiered pricing and dedicated account management.",
    points: ["Custom price lists", "Flexible payment terms", "Mixed pallets on request"],
  },
  {
    Icon: CheckPointsIcon,
    title: "Device grading & testing",
    copy: "Our in-house lab runs every device through a documented diagnostic before it's listed, so grades are consistent and auditable.",
    points: ["40+ point diagnostic", "Battery health reporting", "Cosmetic grading photos"],
  },
  {
    Icon: RecycleIcon,
    title: "Trade-in & buyback",
    copy: "Sell your used or surplus devices to Tradixo. We handle collection, data wiping and certified recycling for anything beyond repair.",
    points: ["Free collection over 50 units", "Certified data erasure", "Residual-value reporting"],
  },
  {
    Icon: TruckIcon,
    title: "EU-wide logistics",
    copy: "Tracked, insured shipping from our Barcelona warehouse to 27 countries, with next-day options in Spain and Portugal.",
    points: ["Tracked & insured", "Customs handled for non-EU", "Consolidated pallet shipping"],
  },
  {
    Icon: ShieldIcon,
    title: "Warranty & after-sales",
    copy: "Every renewed device carries a minimum 12-month warranty, backed by a responsive support team.",
    points: ["12-month warranty", "Replacement or refund", "Multilingual support team"],
  },
];

export default function ServicesPage() {
  return (
    <>
      <section className="section bg-cloud pb-10">
        <div className="container-page">
          <p className="eyebrow">Services</p>
          <h1 className="mt-4 max-w-2xl text-[38px] font-semibold leading-[1.1] tracking-tightest text-ink sm:text-[46px]">
            More than a catalogue — a full-service technology partner.
          </h1>
          <p className="mt-6 max-w-xl text-[17px] leading-relaxed text-muted">
            Whether you're stocking a retail shelf, refreshing office hardware, or
            offloading returned stock, Tradixo handles sourcing, testing, logistics
            and support end to end.
          </p>
        </div>
      </section>

      <section className="section border-t border-line bg-paper pt-14">
        <div className="container-page grid grid-cols-1 gap-6 md:grid-cols-2">
          {services.map(({ Icon, title, copy, points }) => (
            <div key={title} className="card p-8">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-50 text-brand-600">
                <Icon className="h-6 w-6" />
              </span>
              <h3 className="mt-5 text-[19px] font-semibold tracking-tight">{title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-muted">{copy}</p>
              <ul className="mt-5 space-y-2 border-t border-line pt-5">
                {points.map((pt) => (
                  <li key={pt} className="flex items-center gap-2.5 text-[14px] text-ink/80">
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-brand-600" />
                    {pt}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="section border-t border-line bg-ink text-paper">
        <div className="container-page flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div>
            <h2 className="text-[26px] font-semibold tracking-tighter md:text-[30px]">
              Tell us what you need — we'll scope it in one call.
            </h2>
            <p className="mt-2 max-w-lg text-[15px] leading-relaxed text-white/60">
              Most B2B accounts are live within a week of first contact.
            </p>
          </div>
          <Link href="/contact" className="btn-primary shrink-0 !bg-brand-600 hover:!bg-brand-700">
            Start the conversation
          </Link>
        </div>
      </section>
    </>
  );
}
