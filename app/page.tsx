import Link from "next/link";
import Hero from "@/components/Hero";
import SectionHeading from "@/components/SectionHeading";
import StatStrip from "@/components/StatStrip";
import ConditionBadge from "@/components/ConditionBadge";
import PaymentLogos from "@/components/PaymentLogos";
import {
  CheckPointsIcon,
  EarbudsIcon,
  EuropeIcon,
  LaptopIcon,
  PhoneIcon,
  RecycleIcon,
  ShieldIcon,
  TabletIcon,
  TruckIcon,
} from "@/components/DeviceIcons";
import { conditionGrades, site } from "@/lib/site";
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata({
  title: "Tradixo — Certified new, renewed and return electronics",
  description:
    "Tradixo supplies new, refurbished and customer-return smartphones, laptops and accessories to buyers across Europe from our Barcelona warehouse — every unit graded and tested.",
  path: "/",
});

const categories = [
  { Icon: PhoneIcon, title: "Smartphones", copy: "iOS and Android, unlocked, all major brands." },
  { Icon: LaptopIcon, title: "Laptops", copy: "Ultrabooks, business and gaming models." },
  { Icon: TabletIcon, title: "Tablets", copy: "Entry-level to pro, with or without cellular." },
  { Icon: EarbudsIcon, title: "Accessories", copy: "Chargers, cases, audio and replacement parts." },
];

const processSteps = [
  {
    step: "01",
    title: "Sourcing",
    copy: "We source directly from manufacturers, carriers and certified European returns programmes.",
  },
  {
    step: "02",
    title: "Testing",
    copy: "Every unit runs through a 40+ point diagnostic covering battery, screen, ports and function.",
  },
  {
    step: "03",
    title: "Grading",
    copy: "Devices are sorted into our five-tier condition system, so what you see is what arrives.",
  },
  {
    step: "04",
    title: "Shipping",
    copy: "Orders are packed in Barcelona and shipped tracked, insured, across the EU and UK.",
  },
];

export default function HomePage() {
  return (
    <>
      <Hero />

      <section className="section border-t border-line bg-paper">
        <div className="container-page">
          <StatStrip
            stats={[
              { value: "9+ yrs", label: "Sourcing and distributing electronics" },
              { value: "27", label: "European countries served" },
              { value: "40+", label: "Point diagnostic on every device" },
              { value: "98.4%", label: "Orders delivered on time, last 12 months" },
            ]}
          />
        </div>
      </section>

      <section className="section border-t border-line bg-mist">
        <div className="container-page">
          <SectionHeading
            eyebrow="What we sell"
            title="One catalogue, every condition tier."
            subtitle="From sealed retail stock to inspected customer returns, browse devices by category and by grade."
          />
          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {categories.map(({ Icon, title, copy }) => (
              <div key={title} className="card flex flex-col gap-4 p-6">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-50 text-brand-600">
                  <Icon className="h-6 w-6" />
                </span>
                <div>
                  <h3 className="text-[17px] font-semibold tracking-tight">{title}</h3>
                  <p className="mt-1.5 text-[14px] leading-relaxed text-muted">{copy}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-10">
            <Link href="/products" className="btn-primary">
              View the full catalogue
            </Link>
          </div>
        </div>
      </section>

      <section className="section border-t border-line bg-paper">
        <div className="container-page grid grid-cols-1 gap-14 lg:grid-cols-2 lg:items-center">
          <div>
            <SectionHeading
              eyebrow="The Tradixo grade"
              title="Know exactly what condition you're buying."
              subtitle="Every listing carries one of five grades. No ambiguous descriptions, no surprises on arrival — the grade on the page is the grade in the box."
            />
            <div className="mt-8 flex flex-wrap gap-2.5">
              {conditionGrades.map((grade) => (
                <ConditionBadge key={grade.code} grade={grade} />
              ))}
            </div>
          </div>
          <div className="space-y-3">
            {conditionGrades.map((grade) => (
              <div
                key={grade.code}
                className="flex items-start gap-4 rounded-xl2 border border-line bg-cloud p-5"
              >
                <span
                  className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full font-mono text-[11px] font-semibold text-paper"
                  style={{ backgroundColor: grade.color }}
                >
                  {grade.code}
                </span>
                <div>
                  <p className="text-[15px] font-semibold text-ink">{grade.label}</p>
                  <p className="mt-0.5 text-[14px] leading-relaxed text-muted">
                    {grade.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section border-t border-line bg-ink text-paper">
        <div className="container-page">
          <SectionHeading
            eyebrow="How it works"
            title="From warehouse intake to your door."
            subtitle="A repeatable process, the same for a single laptop or a pallet of returns."
            className="[&_.eyebrow]:text-brand-400 [&_p]:text-white/60"
          />
          <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((s) => (
              <div key={s.step} className="border-t border-white/15 pt-5">
                <span className="font-mono text-[13px] text-brand-400">{s.step}</span>
                <h3 className="mt-3 text-[18px] font-semibold tracking-tight">{s.title}</h3>
                <p className="mt-2 text-[14px] leading-relaxed text-white/60">{s.copy}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section border-t border-line bg-paper">
        <div className="container-page grid grid-cols-1 gap-6 md:grid-cols-3">
          {[
            { Icon: ShieldIcon, title: "12-month warranty", copy: "On all Grade A and B renewed devices, EU-wide." },
            { Icon: TruckIcon, title: "EU & UK shipping", copy: "Tracked, insured delivery from our Barcelona hub." },
            { Icon: RecycleIcon, title: "Circular by design", copy: "Extending device lifespans reduces e-waste at scale." },
          ].map(({ Icon, title, copy }) => (
            <div key={title} className="flex items-start gap-4 rounded-xl2 border border-line p-6">
              <Icon className="h-8 w-8 shrink-0 text-brand-600" />
              <div>
                <h3 className="text-[16px] font-semibold tracking-tight">{title}</h3>
                <p className="mt-1.5 text-[14px] leading-relaxed text-muted">{copy}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="section border-t border-line bg-mist">
        <div className="container-page">
          <div className="card flex flex-col items-start gap-6 overflow-hidden p-10 md:flex-row md:items-center md:justify-between md:p-14">
            <div>
              <EuropeIcon className="h-10 w-10 text-brand-600" />
              <h2 className="mt-4 max-w-lg text-[28px] font-semibold leading-tight tracking-tighter md:text-[32px]">
                Buying for a business? Get bulk pricing across Europe.
              </h2>
              <p className="mt-3 max-w-md text-[15px] leading-relaxed text-muted">
                Volume discounts, dedicated account management and flexible
                payment terms for resellers, IT departments and retailers.
              </p>
            </div>
            <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
              <Link href="/contact" className="btn-primary">
                Request bulk pricing
              </Link>
              <Link href="/services" className="btn-outline">
                See our services
              </Link>
            </div>
          </div>

          <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-line pt-8 sm:flex-row sm:items-center">
            <div className="flex items-center gap-2 text-[14px] text-muted">
              <CheckPointsIcon className="h-5 w-5 text-brand-600" />
              Secure checkout, every order
            </div>
            <PaymentLogos />
          </div>
        </div>
      </section>

      <section className="section border-t border-line bg-paper">
        <div className="container-page">
          <SectionHeading
            eyebrow="Get in touch"
            title="Prefer to speak with someone directly?"
            subtitle="Reach the Tradixo team by email, phone or WhatsApp — we typically reply within one business day."
          />
          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-3">
            <a
              href={`mailto:${site.email}`}
              className="card flex flex-col gap-3 p-6 transition-colors hover:border-brand-600"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-brand-50 text-brand-600">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <rect x="3" y="5" width="18" height="14" rx="2" stroke="currentColor" strokeWidth="1.6" />
                  <path d="M4 7L12 13L20 7" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              <div>
                <p className="text-[13px] font-semibold uppercase tracking-[0.08em] text-muted">
                  Email
                </p>
                <p className="mt-1 text-[15px] font-medium text-ink">{site.email}</p>
              </div>
            </a>

            <a
              href={`tel:${site.phone.replace(/\s/g, "")}`}
              className="card flex flex-col gap-3 p-6 transition-colors hover:border-brand-600"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-brand-50 text-brand-600">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path
                    d="M6 3H9L11 8L8.5 9.5C9.5 12 12 14.5 14.5 15.5L16 13L21 15V18C21 19.66 19.66 21 18 21C10.27 20.5 3.5 13.73 3 6C3 4.34 4.34 3 6 3Z"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
              <div>
                <p className="text-[13px] font-semibold uppercase tracking-[0.08em] text-muted">
                  Phone
                </p>
                <p className="mt-1 text-[15px] font-medium text-ink">{site.phone}</p>
              </div>
            </a>

            <a
              href={`https://wa.me/${site.whatsapp.replace(/[^\d]/g, "")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="card flex flex-col gap-3 p-6 transition-colors hover:border-brand-600"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#25D366]/10 text-[#25D366]">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M17.47 14.38C17.2 14.24 15.85 13.58 15.6 13.49C15.35 13.4 15.17 13.35 14.99 13.62C14.81 13.89 14.3 14.49 14.14 14.67C13.98 14.85 13.82 14.87 13.55 14.73C13.28 14.6 12.4 14.31 11.35 13.38C10.53 12.65 9.98 11.76 9.82 11.49C9.66 11.22 9.8 11.08 9.94 10.94C10.06 10.82 10.21 10.63 10.35 10.47C10.49 10.31 10.53 10.19 10.62 10.01C10.71 9.83 10.67 9.67 10.6 9.53C10.53 9.39 9.98 8.03 9.75 7.48C9.53 6.94 9.3 7.02 9.14 7.01C8.98 7 8.8 7 8.62 7C8.44 7 8.15 7.07 7.9 7.34C7.65 7.61 6.96 8.26 6.96 9.62C6.96 10.98 7.93 12.29 8.07 12.47C8.21 12.65 9.98 15.4 12.7 16.6C13.35 16.88 13.86 17.05 14.26 17.17C14.91 17.38 15.5 17.35 15.97 17.28C16.49 17.2 17.58 16.62 17.81 15.98C18.04 15.34 18.04 14.79 17.97 14.68C17.9 14.57 17.72 14.51 17.47 14.38Z" />
                  <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91C2.13 13.66 2.59 15.36 3.45 16.86L2.05 22L7.3 20.62C8.75 21.41 10.38 21.82 12.04 21.82C17.5 21.82 21.95 17.37 21.95 11.91C21.95 6.45 17.5 2 12.04 2ZM12.04 20.15C10.56 20.15 9.11 19.76 7.84 19.02L7.54 18.84L4.42 19.66L5.26 16.62L5.06 16.3C4.24 15 3.8 13.47 3.8 11.91C3.8 7.37 7.5 3.67 12.05 3.67C14.25 3.67 16.32 4.53 17.87 6.08C19.42 7.64 20.28 9.71 20.28 11.91C20.27 16.46 16.57 20.15 12.04 20.15Z" />
                </svg>
              </span>
              <div>
                <p className="text-[13px] font-semibold uppercase tracking-[0.08em] text-muted">
                  WhatsApp
                </p>
                <p className="mt-1 text-[15px] font-medium text-ink">{site.phone}</p>
              </div>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
