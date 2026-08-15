import Link from "next/link";
import { EarbudsIcon, LaptopIcon, PhoneIcon, TabletIcon, WatchIcon } from "./DeviceIcons";

const tiles = [
  { Icon: PhoneIcon, label: "Smartphones", dot: "#0A5FFF", offset: "md:translate-y-6" },
  { Icon: LaptopIcon, label: "Laptops", dot: "#0046D6", offset: "md:-translate-y-3" },
  { Icon: TabletIcon, label: "Tablets", dot: "#5B9DFF", offset: "md:translate-y-10" },
  { Icon: WatchIcon, label: "Wearables", dot: "#8FB6FF", offset: "md:translate-y-0" },
  { Icon: EarbudsIcon, label: "Accessories", dot: "#071A33", offset: "md:translate-y-8" },
];

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-cloud">
      <div className="container-page grid grid-cols-1 items-center gap-12 py-16 md:grid-cols-2 md:py-24">
        <div className="animate-fadeUp">
          <p className="eyebrow">Barcelona · Pan-European distribution</p>
          <h1 className="mt-4 text-[42px] font-semibold leading-[1.05] tracking-tightest text-ink sm:text-[52px] md:text-[58px]">
            Technology, graded and guaranteed.
          </h1>
          <p className="mt-6 max-w-lg text-[18px] leading-relaxed text-muted">
            Tradixo sources, tests and ships new, renewed and customer-return
            smartphones, laptops and accessories to businesses and individuals
            across Europe — every unit graded against the same standard.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link href="/products" className="btn-primary">
              Browse the catalogue
            </Link>
            <Link href="/contact" className="btn-outline">
              Talk to sales
            </Link>
          </div>
        </div>

        <div className="relative">
          <div className="grid grid-cols-3 gap-4 sm:grid-cols-3">
            {tiles.map(({ Icon, label, dot, offset }, i) => (
              <div
                key={label}
                className={`card animate-drift flex aspect-square flex-col items-center justify-center gap-3 p-4 text-center ${offset} ${
                  i === 4 ? "col-start-2" : ""
                }`}
                style={{ animationDelay: `${i * 0.4}s` }}
              >
                <Icon className="h-9 w-9 text-ink" />
                <span className="flex items-center gap-1.5 text-[11px] font-medium text-muted">
                  <span
                    className="h-1.5 w-1.5 rounded-full"
                    style={{ backgroundColor: dot }}
                  />
                  {label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
