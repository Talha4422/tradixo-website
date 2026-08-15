# Tradixo — Website

A premium, Apple-inspired marketing website for **Tradixo**, a Barcelona-based
distributor of new, renewed and customer-return electronics across Europe.

Built with **Next.js 15 (App Router)**, **React 18**, **TypeScript** and
**Tailwind CSS**.

## Pages

| Route | Description |
|---|---|
| `/` | Home — hero, trust stats, catalogue overview, grading system, process |
| `/about` | Company story, timeline, values, location |
| `/products` | Filterable product catalogue (category + condition grade) |
| `/services` | B2B supply, grading, trade-in, logistics, warranty |
| `/contact` | Contact form + direct details |
| `/privacy-policy` | GDPR-aligned privacy policy |
| `/terms-conditions` | Terms & conditions |
| `/refund-policy` | Returns, refunds, warranty claims |
| `/shipping-policy` | Delivery times, costs, coverage |

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project structure

```
app/                 Routes (App Router), one folder per page
  api/contact/        Contact form submission endpoint (stub — wire up email/CRM)
  sitemap.ts          Dynamic sitemap.xml
  robots.ts           Dynamic robots.txt
  manifest.ts         Web app manifest
components/          Reusable UI: Navbar, Footer, ContactForm, WhatsAppButton,
                     PaymentLogos, product grid, icons, etc.
lib/                 Shared config: site.ts (company info), products.ts
                     (sample catalogue), metadata.ts (SEO helper)
```

## Before going live

1. **Contact form** — `app/api/contact/route.ts` currently logs submissions to
   the server console. Connect it to an email provider (e.g. Resend, SendGrid,
   Postmark) or a CRM webhook.
2. **Company details** — update `lib/site.ts` with your real address, VAT
   number, phone, WhatsApp number and social links.
3. **Product data** — `lib/products.ts` contains sample catalogue data.
   Replace with a real data source (headless CMS, database, or API) for
   production use.
4. **Payments** — `components/PaymentLogos.tsx` displays Stripe/PayPal/card
   marks for trust signaling. Wire up actual Stripe Checkout / PayPal
   integration when you add a real checkout flow.
5. **Domain & metadata** — update `site.url` in `lib/site.ts` to your live
   domain so canonical URLs, sitemap and Open Graph tags resolve correctly.
6. **Legal content** — the Privacy Policy, Terms, Refund and Shipping pages
   are a solid starting draft but should be reviewed by legal counsel before
   publishing.

## Deployment

The project deploys cleanly to [Vercel](https://vercel.com) (recommended for
Next.js) or any Node.js host that supports Next.js 15:

```bash
npm run build
npm run start
```

## Design system

- **Colors**: black/near-black (`ink`), white (`paper`), light grey (`mist`),
  and a blue accent scale (`brand-50`…`brand-900`) — see `tailwind.config.ts`.
- **Type**: Inter (UI/body) + JetBrains Mono (data, grade codes).
- **Signature element**: the five-tier condition grading system
  (New / Renewed A / B / C / Customer Return), used consistently across the
  homepage, product cards and About page.
