export const site = {
  name: "Tradixo",
  legalName: "Tradixo Technologies S.L.",
  tagline: "Certified electronics, trusted across Europe",
  description:
    "Tradixo is a Barcelona-based technology company supplying new, refurbished and customer-return smartphones, laptops and accessories to businesses and individuals across Europe.",
  url: "https://www.tradixo.com",
  email: "sales@tradixoltd.co.uk",
  supportEmail: "sales@tradixoltd.co.uk",
  phone: "+34 662 674 303",
  whatsapp: "+34662674303",
  address: {
    line1: "Carrer de la Innovació 24",
    line2: "08018 Barcelona, Spain",
  },
  social: {
    linkedin: "https://linkedin.com/company/tradixo",
    instagram: "https://instagram.com/tradixo",
    x: "https://x.com/tradixo",
  },
  founded: 2016,
};

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/products", label: "Products" },
  { href: "/services", label: "Services" },
  { href: "/contact", label: "Contact" },
];

export const legalLinks = [
  { href: "/privacy-policy", label: "Privacy Policy" },
  { href: "/terms-conditions", label: "Terms & Conditions" },
  { href: "/refund-policy", label: "Refund Policy" },
  { href: "/shipping-policy", label: "Shipping Policy" },
];

export type ConditionGrade = {
  code: string;
  label: string;
  description: string;
  color: string;
};

export const conditionGrades: ConditionGrade[] = [
  {
    code: "NEW",
    label: "Brand New",
    description: "Sealed retail packaging, full manufacturer warranty.",
    color: "#0A5FFF",
  },
  {
    code: "A",
    label: "Renewed — Grade A",
    description: "No visible wear. Indistinguishable from new.",
    color: "#0046D6",
  },
  {
    code: "B",
    label: "Renewed — Grade B",
    description: "Light, minor signs of use. Fully tested, 40+ points.",
    color: "#5B9DFF",
  },
  {
    code: "C",
    label: "Renewed — Grade C",
    description: "Visible wear, fully functional. Budget-friendly.",
    color: "#8FB6FF",
  },
  {
    code: "RTN",
    label: "Customer Return",
    description: "Opened or returned stock, inspected and re-certified.",
    color: "#071A33",
  },
];
