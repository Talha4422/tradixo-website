import SectionHeading from "@/components/SectionHeading";
import StatStrip from "@/components/StatStrip";
import { EuropeIcon, RecycleIcon, ShieldIcon, CheckPointsIcon } from "@/components/DeviceIcons";
import { site } from "@/lib/site";
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata({
  title: "About Tradixo",
  description:
    "Tradixo is a Barcelona-based technology distributor supplying new, renewed and customer-return devices across Europe since 2016.",
  path: "/about",
});

const timeline = [
  {
    year: "2016",
    title: "Founded in Barcelona",
    copy: "Started as a small trading desk sourcing surplus phone stock for local retailers.",
  },
  {
    year: "2018",
    title: "Opened our testing lab",
    copy: "Built an in-house diagnostics line to grade every device to a consistent standard.",
  },
  {
    year: "2021",
    title: "Expanded across the EU",
    copy: "Grew fulfilment to cover 27 countries with tracked, insured delivery.",
  },
  {
    year: "2024",
    title: "Return-stock programme",
    copy: "Launched dedicated intake for customer-return devices from major EU retailers.",
  },
];

const values = [
  {
    Icon: CheckPointsIcon,
    title: "Transparency first",
    copy: "Grades, specs and warranty terms are stated plainly — no fine print surprises.",
  },
  {
    Icon: ShieldIcon,
    title: "Tested, not assumed",
    copy: "Every device passes a documented diagnostic before it's listed for sale.",
  },
  {
    Icon: RecycleIcon,
    title: "Circular economy",
    copy: "Every refurbished unit sold is one fewer device sent to landfill.",
  },
  {
    Icon: EuropeIcon,
    title: "Built for Europe",
    copy: "Local compliance, VAT handling and language support across the region.",
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="section bg-cloud">
        <div className="container-page">
          <p className="eyebrow">About Tradixo</p>
          <h1 className="mt-4 max-w-3xl text-[38px] font-semibold leading-[1.1] tracking-tightest text-ink sm:text-[46px]">
            We make trustworthy technology accessible, at every price point.
          </h1>
          <p className="mt-6 max-w-2xl text-[17px] leading-relaxed text-muted">
            {site.name} is a Barcelona-based distributor of new, renewed and customer-return
            electronics. We buy in bulk from manufacturers, carriers and retail return programmes,
            grade every device against a documented standard, and ship it across Europe — to
            businesses, retailers and individual customers alike.
          </p>
        </div>
      </section>

      <section className="section border-t border-line bg-paper">
        <div className="container-page">
          <StatStrip
            stats={[
              { value: "2016", label: "Founded in Barcelona" },
              { value: "27", label: "Countries shipped to" },
              { value: "40+", label: "Diagnostic checkpoints per device" },
              { value: "50k+", label: "Devices processed annually" },
            ]}
          />
        </div>
      </section>

      <section className="section border-t border-line bg-mist">
        <div className="container-page grid grid-cols-1 gap-14 lg:grid-cols-[0.9fr_1.1fr]">
          <SectionHeading
            eyebrow="Our story"
            title="From a trading desk to a European distributor."
            subtitle="A short history of how Tradixo grew, in the order it happened."
          />
          <div className="space-y-8">
            {timeline.map((item, i) => (
              <div key={item.year} className="flex gap-6">
                <div className="flex flex-col items-center">
                  <span className="font-mono text-[13px] font-medium text-brand-600">
                    {item.year}
                  </span>
                  {i < timeline.length - 1 && (
                    <span className="mt-2 w-px flex-1 bg-line" aria-hidden="true" />
                  )}
                </div>
                <div className="pb-2">
                  <h3 className="text-[17px] font-semibold tracking-tight">{item.title}</h3>
                  <p className="mt-1.5 max-w-md text-[14px] leading-relaxed text-muted">
                    {item.copy}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section border-t border-line bg-paper">
        <div className="container-page">
          <SectionHeading
            eyebrow="What we stand for"
            title="Four principles behind every shipment."
            align="left"
          />
          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2">
            {values.map(({ Icon, title, copy }) => (
              <div key={title} className="flex items-start gap-4 rounded-xl2 border border-line p-6">
                <Icon className="h-8 w-8 shrink-0 text-brand-600" />
                <div>
                  <h3 className="text-[16px] font-semibold tracking-tight">{title}</h3>
                  <p className="mt-1.5 text-[14px] leading-relaxed text-muted">{copy}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section border-t border-line bg-ink text-paper">
        <div className="container-page grid grid-cols-1 items-center gap-10 lg:grid-cols-2">
          <div>
            <p className="eyebrow text-brand-400">Where we work</p>
            <h2 className="mt-3 text-[28px] font-semibold tracking-tighter md:text-[32px]">
              Our warehouse and offices sit in Barcelona's tech district.
            </h2>
            <p className="mt-4 max-w-md text-[15px] leading-relaxed text-white/60">
              Centrally located for fast intake from European suppliers and quick dispatch to
              carriers covering the whole continent.
            </p>
            <div className="mt-6 space-y-1 text-[15px] text-white/80">
              <p>{site.address.line1}</p>
              <p>{site.address.line2}</p>
            </div>
          </div>
          <div className="aspect-[4/3] w-full rounded-xl2 border border-white/15 bg-white/[0.03] p-8">
            <svg viewBox="0 0 200 150" className="h-full w-full text-brand-400/70" fill="none">
              <path
                d="M10 120 L40 40 L70 100 L100 20 L130 90 L160 50 L190 120"
                stroke="currentColor"
                strokeWidth="1.2"
                strokeLinejoin="round"
              />
              <circle cx="100" cy="20" r="3" fill="currentColor" />
              <text x="106" y="24" fill="currentColor" fontSize="8" fontFamily="var(--font-mono)">
                Barcelona HQ
              </text>
            </svg>
          </div>
        </div>
      </section>
    </>
  );
}
