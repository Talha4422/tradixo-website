export type Product = {
  id: string;
  name: string;
  category: "Smartphones" | "Laptops" | "Tablets" | "Accessories";
  grade: "NEW" | "A" | "B" | "C" | "RTN";
  priceFrom: number;
  spec: string;
};

export const products: Product[] = [
  { id: "p1", name: "iPhone 14 128GB", category: "Smartphones", grade: "A", priceFrom: 469, spec: "Unlocked · Battery ≥90%" },
  { id: "p2", name: "iPhone 13 128GB", category: "Smartphones", grade: "B", priceFrom: 349, spec: "Unlocked · Battery ≥85%" },
  { id: "p3", name: "Samsung Galaxy S23", category: "Smartphones", grade: "NEW", priceFrom: 599, spec: "Sealed retail box" },
  { id: "p4", name: "Samsung Galaxy S21", category: "Smartphones", grade: "C", priceFrom: 219, spec: "Unlocked · Visible wear" },
  { id: "p5", name: "Google Pixel 7", category: "Smartphones", grade: "RTN", priceFrom: 289, spec: "Opened box · Re-certified" },
  { id: "p6", name: 'MacBook Air 13" M2', category: "Laptops", grade: "A", priceFrom: 849, spec: "8GB/256GB · Cycle count <150" },
  { id: "p7", name: 'MacBook Pro 14" M2', category: "Laptops", grade: "B", priceFrom: 1199, spec: "16GB/512GB · Light wear" },
  { id: "p8", name: "Dell XPS 13", category: "Laptops", grade: "NEW", priceFrom: 999, spec: "Sealed retail box" },
  { id: "p9", name: "Lenovo ThinkPad T14", category: "Laptops", grade: "RTN", priceFrom: 469, spec: "Opened box · Re-certified" },
  { id: "p10", name: "iPad 10th Gen", category: "Tablets", grade: "A", priceFrom: 329, spec: "Wi-Fi · Battery ≥90%" },
  { id: "p11", name: "iPad Air 5", category: "Tablets", grade: "NEW", priceFrom: 549, spec: "Sealed retail box" },
  { id: "p12", name: "Samsung Galaxy Tab S8", category: "Tablets", grade: "B", priceFrom: 279, spec: "Wi-Fi · Light wear" },
  { id: "p13", name: "USB-C 65W Charger", category: "Accessories", grade: "NEW", priceFrom: 19, spec: "GaN · EU plug" },
  { id: "p14", name: "AirPods Pro (2nd Gen)", category: "Accessories", grade: "A", priceFrom: 129, spec: "Case included · Tested" },
  { id: "p15", name: "Replacement Battery Kit", category: "Accessories", grade: "NEW", priceFrom: 24, spec: "Tools included" },
  { id: "p16", name: "Protective Case Bundle", category: "Accessories", grade: "NEW", priceFrom: 12, spec: "Fits major models" },
];

export const categories = ["All", "Smartphones", "Laptops", "Tablets", "Accessories"] as const;
export const grades = ["All", "NEW", "A", "B", "C", "RTN"] as const;
