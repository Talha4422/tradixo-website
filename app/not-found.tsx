import Link from "next/link";

export default function NotFound() {
  return (
    <section className="flex min-h-[70vh] flex-col items-center justify-center px-6 text-center">
      <p className="eyebrow">404</p>
      <h1 className="mt-4 text-[32px] font-semibold tracking-tighter text-ink sm:text-[40px]">
        This page isn't in stock.
      </h1>
      <p className="mt-3 max-w-md text-[16px] leading-relaxed text-muted">
        The page you're looking for may have moved. Try the homepage, or browse
        the catalogue instead.
      </p>
      <div className="mt-8 flex gap-4">
        <Link href="/" className="btn-primary">
          Back to home
        </Link>
        <Link href="/products" className="btn-outline">
          View products
        </Link>
      </div>
    </section>
  );
}
