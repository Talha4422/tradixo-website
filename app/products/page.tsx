import ProductsGrid from "@/components/ProductsGrid";
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata({
  title: "Products",
  description:
    "Browse Tradixo's catalogue of new, renewed and customer-return smartphones, laptops, tablets and accessories — filterable by condition grade.",
  path: "/products",
});

export default function ProductsPage() {
  return (
    <>
      <section className="section bg-cloud pb-10">
        <div className="container-page">
          <p className="eyebrow">Catalogue</p>
          <h1 className="mt-4 max-w-2xl text-[38px] font-semibold leading-[1.1] tracking-tightest text-ink sm:text-[46px]">
            Every device, clearly graded.
          </h1>
          <p className="mt-6 max-w-xl text-[17px] leading-relaxed text-muted">
            Prices shown are indicative wholesale starting prices per unit. Request a
            formal quote for current stock, exact specifications and volume pricing.
          </p>
        </div>
      </section>

      <section className="border-t border-line bg-paper py-14">
        <div className="container-page">
          <ProductsGrid />
        </div>
      </section>
    </>
  );
}
