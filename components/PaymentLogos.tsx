export default function PaymentLogos({ className = "" }: { className?: string }) {
  return (
    <div className={`flex flex-wrap items-center gap-3 ${className}`}>
      <span
        className="flex h-9 items-center rounded-md border border-line bg-paper px-3 text-[13px] font-semibold tracking-tight text-[#635BFF]"
        aria-label="Stripe"
        title="Stripe"
      >
        stripe
      </span>
      <span
        className="flex h-9 items-center rounded-md border border-line bg-paper px-3 text-[13px] font-bold italic tracking-tight"
        aria-label="PayPal"
        title="PayPal"
      >
        <span className="text-[#003087]">Pay</span>
        <span className="text-[#009cde]">Pal</span>
      </span>
      <span
        className="flex h-9 items-center rounded-md border border-line bg-paper px-3 text-[12px] font-semibold tracking-wide text-muted"
        aria-label="Visa"
        title="Visa"
      >
        VISA
      </span>
      <span
        className="flex h-9 items-center rounded-md border border-line bg-paper px-3 text-[12px] font-semibold tracking-wide text-muted"
        aria-label="Mastercard"
        title="Mastercard"
      >
        <span className="mr-1 inline-flex">
          <span className="h-3 w-3 rounded-full bg-[#EB001B] opacity-90" />
          <span className="-ml-1.5 h-3 w-3 rounded-full bg-[#F79E1B] opacity-90" />
        </span>
        Mastercard
      </span>
      <span
        className="flex h-9 items-center rounded-md border border-line bg-paper px-3 text-[12px] font-semibold tracking-wide text-muted"
        aria-label="Apple Pay"
        title="Apple Pay"
      >
        Apple Pay
      </span>
    </div>
  );
}
