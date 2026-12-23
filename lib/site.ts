export const site = {
  name: "MayaVerse Infotech",
  legalName: "MayaVerse Infotech",
  tagline: "Where Digital Meets Domination",
  description:
    "We build, optimize and scale ambitious brands across the global digital ecosystem.",
  email: "mayaverseinfotechofficial@gmail.com",
  phone: "+91 74249 92262",
  phoneHref: "tel:+917424992262",
  whatsapp: "https://wa.me/917424992262",
  addressLines: [
    "Office No. 26, Ground Floor, Ostwal Plaza 1",
    "Airport Road, Sundarwas Main Rd",
    "Opp. Central Bank of India",
    "Udaipur, Rajasthan - 313003, India",
  ],
  addressShort: "Udaipur, Rajasthan, India",
  socials: {
    instagram: "https://instagram.com/mayaverseinfotech",
    linkedin: "https://www.linkedin.com/company/mayaverse-infotech-private-limited/",
  },
};

export type NavItem = {
  label: string;
  href: string;
  children?: { label: string; href: string; description: string }[];
};

export const navItems: NavItem[] = [
  { label: "Home", href: "/" },
  {
    label: "Services",
    href: "/services",
    children: [
      { label: "E-Commerce Growth", href: "/services/ecommerce-growth", description: "Marketplace management built for scale." },
      { label: "Website Development", href: "/services/website-development", description: "Fast, conversion-ready digital experiences." },
      { label: "Performance Marketing", href: "/services/performance-marketing", description: "Measurable acquisition and growth." },
      { label: "Creative & Brand Design", href: "/services/creative-brand-design", description: "Visual systems that build trust." },
    ],
  },
  { label: "Platforms", href: "/platforms" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "About", href: "/about" },
  { label: "Careers", href: "/careers" },
  { label: "Insights", href: "/insights" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

export const platforms = [
  { name: "Amazon", slug: "amazon", logo: "/amazon_dark.svg", href: "/platforms/amazon" },
  { name: "Etsy", slug: "etsy", logo: "/Etsy.png", href: "/platforms/etsy" },
  { name: "Walmart", slug: "walmart", logo: "/walmart.svg", href: "/platforms/walmart" },
  { name: "eBay", slug: "ebay", logo: "/ebay.svg", href: "/platforms/ebay" },
  { name: "Meesho", slug: "meesho", logo: "/meesho.svg", href: "/platforms/meesho" },
  { name: "Flipkart", slug: "flipkart", logo: "/flipkart.svg", href: "/platforms/flipkart" },
] as const;

export const services = [
  {
    slug: "ecommerce-growth",
    title: "E-Commerce Growth & Marketplace Management",
    short: "Complete marketplace management - from listing optimization to performance strategy. Built to turn visibility into profitable sales.",
    href: "/services/ecommerce-growth",
    tag: "Scale",
  },
  {
    slug: "website-development",
    title: "Website Development",
    short: "Your digital HQ. Fast, responsive, SEO-ready websites designed to convert visitors into customers.",
    href: "/services/website-development",
    tag: "Build",
  },
  {
    slug: "performance-marketing",
    title: "Performance Marketing",
    short: "Paid growth, SEO, and funnel strategy focused on measurable outcomes - not vanity metrics.",
    href: "/services/performance-marketing",
    tag: "Grow",
  },
  {
    slug: "creative-brand-design",
    title: "Creative & Brand Design",
    short: "Product visuals, brand systems, and marketing creatives that build trust and drive action.",
    href: "/services/creative-brand-design",
    tag: "Shape",
  },
] as const;
