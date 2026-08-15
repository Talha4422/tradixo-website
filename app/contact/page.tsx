import ContactForm from "@/components/ContactForm";
import { site } from "@/lib/site";
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata({
  title: "Contact",
  description:
    "Get in touch with Tradixo for bulk pricing, product questions or after-sales support. Based in Barcelona, serving customers across Europe.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <section className="section bg-cloud">
      <div className="container-page">
        <p className="eyebrow">Contact</p>
        <h1 className="mt-4 max-w-2xl text-[38px] font-semibold leading-[1.1] tracking-tightest text-ink sm:text-[46px]">
          Let's talk about what you need.
        </h1>
        <p className="mt-6 max-w-xl text-[17px] leading-relaxed text-muted">
          Product questions, bulk orders, or after-sales support — our Barcelona
          team typically replies within one business day.
        </p>

        <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-[1fr_1.3fr]">
          <div className="space-y-6">
            <div className="card p-6">
              <h3 className="text-[13px] font-semibold uppercase tracking-[0.08em] text-muted">
                Office
              </h3>
              <p className="mt-3 text-[15px] leading-relaxed text-ink">
                {site.address.line1}
                <br />
                {site.address.line2}
              </p>
            </div>
            <div className="card p-6">
              <h3 className="text-[13px] font-semibold uppercase tracking-[0.08em] text-muted">
                Email
              </h3>
              <p className="mt-3 text-[15px] leading-relaxed text-ink">
                <a href={`mailto:${site.email}`} className="block hover:text-brand-600">
                  {site.email}
                </a>
              </p>
            </div>
            <div className="card p-6">
              <h3 className="text-[13px] font-semibold uppercase tracking-[0.08em] text-muted">
                Phone
              </h3>
              <p className="mt-3 text-[15px] leading-relaxed text-ink">
                <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="hover:text-brand-600">
                  {site.phone}
                </a>
              </p>
              <p className="mt-1 text-[13px] text-muted">Mon–Fri, 9:00–18:00 CET</p>
            </div>
            <div className="card p-6">
              <h3 className="text-[13px] font-semibold uppercase tracking-[0.08em] text-muted">
                WhatsApp
              </h3>
              <a
                href={`https://wa.me/${site.whatsapp.replace(/[^\d]/g, "")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex items-center gap-2 text-[15px] font-medium text-[#25D366] hover:opacity-80"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M17.47 14.38C17.2 14.24 15.85 13.58 15.6 13.49C15.35 13.4 15.17 13.35 14.99 13.62C14.81 13.89 14.3 14.49 14.14 14.67C13.98 14.85 13.82 14.87 13.55 14.73C13.28 14.6 12.4 14.31 11.35 13.38C10.53 12.65 9.98 11.76 9.82 11.49C9.66 11.22 9.8 11.08 9.94 10.94C10.06 10.82 10.21 10.63 10.35 10.47C10.49 10.31 10.53 10.19 10.62 10.01C10.71 9.83 10.67 9.67 10.6 9.53C10.53 9.39 9.98 8.03 9.75 7.48C9.53 6.94 9.3 7.02 9.14 7.01C8.98 7 8.8 7 8.62 7C8.44 7 8.15 7.07 7.9 7.34C7.65 7.61 6.96 8.26 6.96 9.62C6.96 10.98 7.93 12.29 8.07 12.47C8.21 12.65 9.98 15.4 12.7 16.6C13.35 16.88 13.86 17.05 14.26 17.17C14.91 17.38 15.5 17.35 15.97 17.28C16.49 17.2 17.58 16.62 17.81 15.98C18.04 15.34 18.04 14.79 17.97 14.68C17.9 14.57 17.72 14.51 17.47 14.38Z" />
                  <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91C2.13 13.66 2.59 15.36 3.45 16.86L2.05 22L7.3 20.62C8.75 21.41 10.38 21.82 12.04 21.82C17.5 21.82 21.95 17.37 21.95 11.91C21.95 6.45 17.5 2 12.04 2ZM12.04 20.15C10.56 20.15 9.11 19.76 7.84 19.02L7.54 18.84L4.42 19.66L5.26 16.62L5.06 16.3C4.24 15 3.8 13.47 3.8 11.91C3.8 7.37 7.5 3.67 12.05 3.67C14.25 3.67 16.32 4.53 17.87 6.08C19.42 7.64 20.28 9.71 20.28 11.91C20.27 16.46 16.57 20.15 12.04 20.15Z" />
                </svg>
                Chat with us on WhatsApp
              </a>
            </div>
          </div>

          <ContactForm />
        </div>
      </div>
    </section>
  );
}
