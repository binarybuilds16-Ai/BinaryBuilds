export type Product = {
  slug: string;
  name: string;
  category: string;
  description: string;
  features: string[];
  status?: string;
  url?: string;
  logo?: string;
  image?: string;
  alt?: string;
};
export const products: Product[] = [
  {
    slug: "flowcalc",
    name: "FlowCalc",
    category: "Productivity",
    description:
      "An everyday calculator with scientific tools and calculation history.",
    features: [
      "Calculation history",
      "Scientific functions",
      "Everyday utilities",
    ],
  },
  {
    slug: "resumecraft-ai",
    logo: "/brand/resumecraft.svg",
    name: "ResumeCraft AI",
    category: "Artificial intelligence",
    description:
      "AI-assisted resume creation and career management in one place.",
    features: ["Resume creation", "AI writing assistance", "Career management"],
  },
  {
    slug: "regintel",
    logo: "/brand/regintel.svg",
    name: "RegIntel",
    category: "Industry software",
    description:
      "A dedicated information platform for pharmaceutical regulatory intelligence.",
    features: ["Pharmaceutical regulations", "Regulatory information"],
  },
  {
    slug: "raw-torque",
    name: "Raw Torque: Offroad",
    category: "Gaming & simulation",
    description:
      "An off-road driving simulation centered on the challenge of rough terrain.",
    features: ["Off-road driving", "Terrain simulation"],
  },
];
export function safeUrl(value?: string) {
  try {
    const url = new URL(value ?? "");
    if (url.protocol === "https:" && !url.username && !url.password)
      return url.href;
  } catch {}
}
