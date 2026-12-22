export type CaseStudy = {
  slug: string;
  title: string;
  category: "E-Commerce" | "Website" | "Branding" | "Marketplace" | "Marketing";
  summary: string;
  image: string;
  client: string;
  challenge: string;
  strategy: string[];
  execution: string[];
  deliverables: string[];
  outcomes: string[];
  outcomeNote?: string;
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "marketplace-catalog-rebuild",
    title: "Marketplace Catalog Rebuild",
    category: "Marketplace",
    summary: "A structured catalog and listing optimization system designed to improve discoverability and buying confidence.",
    image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=1600&auto=format&fit=crop",
    client: "Confidential e-commerce brand",
    challenge: "The brand had inconsistent product listings, weak keyword coverage, and a catalog structure that made scaling difficult across marketplace operations.",
    strategy: [
      "Audited catalog structure, listing quality, and content gaps.",
      "Mapped keyword and category opportunities around buyer intent.",
      "Built a repeatable listing optimization framework.",
    ],
    execution: [
      "Reworked titles, bullets, attributes, and product content hierarchy.",
      "Standardized creative direction for listing visuals and infographics.",
      "Created a process for ongoing catalog updates and quality checks.",
    ],
    deliverables: ["Catalog audit", "Listing optimization framework", "Creative direction", "Operations checklist"],
    outcomes: [
      "Clearer product discovery structure",
      "More consistent brand presentation across listings",
      "A scalable foundation for future catalog growth",
    ],
    outcomeNote: "Business metrics are confidential; this case study focuses on delivered strategy and implementation.",
  },
  {
    slug: "conversion-focused-brand-website",
    title: "Conversion-Focused Brand Website",
    category: "Website",
    summary: "A modern web presence built to communicate value clearly and convert visitors into qualified enquiries.",
    image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=1600&auto=format&fit=crop",
    client: "Service-led growth business",
    challenge: "The existing website did not clearly communicate the offer, and the user journey made it difficult for prospects to take action.",
    strategy: [
      "Defined a clear messaging hierarchy and conversion path.",
      "Planned a mobile-first layout with focused calls to action.",
      "Aligned visual direction with trust and premium positioning.",
    ],
    execution: [
      "Designed and developed a responsive multi-section website.",
      "Built service-led content structure and contact flow.",
      "Implemented performance-conscious frontend foundations.",
    ],
    deliverables: ["Responsive website", "Messaging structure", "Lead capture flow", "SEO-ready page setup"],
    outcomes: [
      "Clearer value proposition for first-time visitors",
      "Stronger path from interest to enquiry",
      "A scalable base for future marketing campaigns",
    ],
    outcomeNote: "Performance results vary by traffic and offer; no revenue figures are claimed.",
  },
  {
    slug: "performance-creative-system",
    title: "Performance Creative System",
    category: "Branding",
    summary: "A cohesive creative system for product and marketing assets that improved consistency and campaign readiness.",
    image: "https://images.unsplash.com/photo-1553877522-43269d4ea984?q=80&w=1600&auto=format&fit=crop",
    client: "Consumer product brand",
    challenge: "Marketing assets were inconsistent across channels, making the brand feel fragmented and slowing campaign execution.",
    strategy: [
      "Defined visual rules for typography, color, and composition.",
      "Mapped asset needs across marketplace and social touchpoints.",
      "Created templates for faster production without losing quality.",
    ],
    execution: [
      "Designed product infographics and promotional creative directions.",
      "Built reusable layouts for campaign and social assets.",
      "Delivered a practical brand-ready creative toolkit.",
    ],
    deliverables: ["Creative templates", "Product infographic direction", "Social asset system", "Brand visual rules"],
    outcomes: [
      "More consistent brand presence across channels",
      "Faster creative production workflow",
      "Improved readiness for marketing campaigns",
    ],
    outcomeNote: "Visual system delivered; campaign performance depends on media, audience, and offer.",
  },
  {
    slug: "amazon-marketplace-growth-system",
    title: "Amazon Marketplace Growth System",
    category: "Marketplace",
    summary: "A complete Amazon presence structured for discoverability - catalog hygiene, listing SEO, imagery direction, and a repeatable growth routine.",
    image: "https://images.unsplash.com/photo-1553413077-190dd305871c?q=80&w=1600&auto=format&fit=crop",
    client: "Confidential e-commerce brand",
    challenge: "The brand was selling on Amazon without a system: inconsistent listings, no keyword structure, and creative that didn't explain the product clearly enough to convert.",
    strategy: [
      "Audited the catalog against Amazon listing standards and buyer search behaviour.",
      "Mapped priority keywords and product attributes for each listing.",
      "Planned a weekly operations rhythm for catalog, ads, and performance reviews.",
    ],
    execution: [
      "Rebuilt titles, bullet points, and backend attributes around the keyword map.",
      "Directed product imagery and infographics to answer common buyer objections.",
      "Set up a reporting rhythm covering visibility, conversion, and account health.",
    ],
    deliverables: ["Amazon catalog audit", "Listing SEO rebuild", "Creative direction", "Weekly growth routine"],
    outcomes: [
      "A cleaner, more discoverable catalog structure",
      "More consistent brand presentation across listings",
      "A repeatable process the team can run every week",
    ],
    outcomeNote: "Seller metrics are confidential; this case study focuses on the delivered system and process.",
  },
  {
    slug: "shopify-storefront-launch",
    title: "Shopify Storefront Launch",
    category: "Website",
    summary: "A focused Shopify storefront built around fast product discovery, clear offers, and a checkout path with fewer steps.",
    image: "https://images.unsplash.com/photo-1556740738-b6a63e27c4df?q=80&w=1600&auto=format&fit=crop",
    client: "D2C consumer brand",
    challenge: "The brand was trying to sell through marketplaces only and had no owned storefront to build repeat demand or capture customer data.",
    strategy: [
      "Defined the store's product hierarchy around best-sellers and bundles.",
      "Planned a mobile-first shopping journey from landing to checkout.",
      "Aligned offer, imagery, and trust signals before launch.",
    ],
    execution: [
      "Built a responsive Shopify storefront with simplified navigation.",
      "Structured product pages around benefits, proof, and clear calls to action.",
      "Set up analytics so traffic sources and conversion steps are measurable.",
    ],
    deliverables: ["Shopify storefront", "Product page system", "Checkout-path UX", "Analytics setup"],
    outcomes: [
      "An owned sales channel alongside marketplaces",
      "A faster, clearer path from browsing to purchase",
      "Measurable visibility into how visitors become customers",
    ],
    outcomeNote: "Revenue figures are confidential; results focus on the delivered storefront and measurement foundation.",
  },
  {
    slug: "performance-funnel-system",
    title: "Performance Funnel System",
    category: "Marketing",
    summary: "A measurable acquisition funnel connecting paid campaigns, landing pages, and follow-up - built around qualified enquiries, not clicks.",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1600&auto=format&fit=crop",
    client: "Service-led growth business",
    challenge: "Ad spend was generating traffic that didn't convert, and reporting showed impressions and clicks instead of enquiries and revenue signals.",
    strategy: [
      "Defined the enquiry actions worth optimising for before spending anything.",
      "Mapped audience intent to landing-page messages one-to-one.",
      "Set up tracking so every campaign could be judged on qualified outcomes.",
    ],
    execution: [
      "Built structured paid campaigns with message-matched landing pages.",
      "Added lead capture and follow-up steps so enquiries weren't lost.",
      "Ran a weekly review cycle: kill weak ads, scale what converts, refresh creative.",
    ],
    deliverables: ["Funnel strategy", "Campaign structure", "Landing page alignment", "Tracking & reporting cadence"],
    outcomes: [
      "Spend tied directly to qualified enquiries",
      "Clear weekly visibility into what is working and why",
      "A creative testing rhythm instead of one-off campaigns",
    ],
    outcomeNote: "Client figures are confidential; no specific ROI or revenue result is claimed.",
  },
];

export const testimonials = [
  {
    quote: "MayaVerse brought structure to our digital presence. The team understood what we needed and translated it into a clear, professional execution plan.",
    name: "Client feedback",
    role: "E-commerce business",
    type: "Representative feedback",
  },
  {
    quote: "What stood out was the combination of strategy and implementation. Communication was clear, and the work felt aligned with our growth goals.",
    name: "Client feedback",
    role: "Service brand",
    type: "Representative feedback",
  },
  {
    quote: "The new direction gave our brand a more premium and trustworthy feel. The process was organized and focused on outcomes.",
    name: "Client feedback",
    role: "Growing business",
    type: "Representative feedback",
  },
];

export const processSteps = [
  {
    step: "01",
    title: "Audit & Strategy",
    description: "Deep-dive into your current digital presence and map a growth plan.",
  },
  {
    step: "02",
    title: "Optimization & Setup",
    description: "Implement systems, optimize listings, and prepare for launch.",
  },
  {
    step: "03",
    title: "Launch & Execute",
    description: "Go live with campaigns, content, and conversion systems.",
  },
  {
    step: "04",
    title: "Monitor & Scale",
    description: "Track performance, optimize continuously, and scale what works.",
  },
];

export const insights = [
  {
    slug: "marketplace-growth-foundations",
    title: "Marketplace Growth Foundations: What to Fix Before You Scale",
    excerpt: "A practical look at the catalog, content, and operational basics that make marketplace growth sustainable.",
    date: "2026-05-10",
    category: "E-Commerce",
    readTime: "5 min read",
    image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=1400&auto=format&fit=crop",
  },
  {
    slug: "website-conversion-essentials",
    title: "Website Conversion Essentials for Service Businesses",
    excerpt: "How structure, messaging, and speed work together to turn website visitors into qualified enquiries.",
    date: "2026-04-22",
    category: "Web",
    readTime: "4 min read",
    image: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?q=80&w=1400&auto=format&fit=crop",
  },
  {
    slug: "performance-marketing-without-vanity-metrics",
    title: "Performance Marketing Without Vanity Metrics",
    excerpt: "Why meaningful growth comes from tracking the right signals - and building campaigns around them.",
    date: "2026-03-18",
    category: "Marketing",
    readTime: "6 min read",
    image: "https://images.unsplash.com/photo-1533750349088-cd871a92f312?q=80&w=1400&auto=format&fit=crop",
  },
];
export type ServiceDetail = {
  slug: string;
  title: string;
  eyebrow: string;
  heroTitle: string;
  heroAccent: string;
  description: string;
  outcomes: string[];
  deliverables: { title: string; text: string }[];
  process: { title: string; text: string }[];
  faqs: { q: string; a: string }[];
};

export const serviceDetails: ServiceDetail[] = [
  {
    slug: "ecommerce-growth",
    title: "E-Commerce Growth & Marketplace Management",
    eyebrow: "Service",
    heroTitle: "E-commerce growth built to",
    heroAccent: "compound.",
    description:
      "We manage and optimize your marketplace presence end-to-end - from catalog structure and listing quality to performance strategy - so your brand can scale with clarity.",
    outcomes: ["Stronger product visibility", "Better conversion foundations", "Scalable marketplace operations", "A clearer growth system"],
    deliverables: [
      { title: "Account & catalog setup", text: "Structured onboarding, category alignment, and a clean foundation for scalable operations." },
      { title: "Listing optimization", text: "Keyword-informed titles, content structure, and product presentation built for discovery and trust." },
      { title: "Marketplace operations", text: "Process-driven support for day-to-day marketplace management and performance hygiene." },
      { title: "Performance strategy", text: "A practical roadmap focused on sustainable growth, not short-term noise." },
      { title: "Creative direction", text: "Guidance for product visuals and listing assets that improve clarity and conversion." },
      { title: "Expansion planning", text: "Support for scaling across products, categories, and marketplace opportunities." },
    ],
    process: [
      { title: "Audit", text: "We review your catalog, listings, and marketplace presence to find the biggest growth levers." },
      { title: "Optimize", text: "We improve structure, content, and presentation to build a stronger conversion foundation." },
      { title: "Execute", text: "We implement with consistency across operations, assets, and performance actions." },
      { title: "Scale", text: "We monitor, refine, and expand what works to support long-term growth." },
    ],
    faqs: [
      { q: "Which marketplaces do you support?", a: "We work across major marketplaces including Amazon, Etsy, Walmart, eBay, Meesho, and Flipkart. The right mix depends on your product, goals, and operations." },
      { q: "Do you only work with established brands?", a: "No. We work with ambitious businesses at different stages - from brands building their foundation to those ready to scale." },
      { q: "Can you help with listings and creatives?", a: "Yes. We support listing optimization and creative direction so your product presentation is clear, consistent, and conversion-focused." },
      { q: "How do we get started?", a: "Start with a strategy call. We’ll understand your goals, review your current presence, and recommend the right next steps." },
    ],
  },
  {
    slug: "website-development",
    title: "Website Development",
    eyebrow: "Service",
    heroTitle: "Websites that turn attention into",
    heroAccent: "action.",
    description:
      "We design and build fast, responsive, SEO-ready websites that communicate your value clearly and guide visitors toward meaningful action.",
    outcomes: ["A premium digital presence", "Clear messaging & user journey", "Mobile-first performance", "A scalable foundation"],
    deliverables: [
      { title: "Strategy & structure", text: "A clear site map and content hierarchy built around your business goals and audience." },
      { title: "UI/UX design", text: "Modern, conversion-focused interfaces that feel premium and work beautifully on every device." },
      { title: "Frontend development", text: "Clean, performant builds using modern web technologies and best practices." },
      { title: "SEO foundations", text: "Technical and on-page basics that help search engines and customers understand your site." },
      { title: "CMS-ready delivery", text: "Flexible structures that make future updates and growth easier." },
      { title: "Launch support", text: "Testing, polish, and deployment guidance to ensure a smooth go-live." },
    ],
    process: [
      { title: "Discover", text: "We align on goals, audience, messaging, and the actions you want users to take." },
      { title: "Design", text: "We craft a visual system and page experience that builds trust and drives clarity." },
      { title: "Build", text: "We develop a fast, responsive, accessible website with clean production code." },
      { title: "Launch", text: "We test, refine, and launch with a solid foundation for future growth." },
    ],
    faqs: [
      { q: "What types of websites do you build?", a: "We build business websites, landing pages, e-commerce experiences, and custom web interfaces tailored to your goals." },
      { q: "Will my website be mobile-friendly?", a: "Absolutely. Every website we build is responsive and designed to work smoothly across mobile, tablet, and desktop." },
      { q: "Can you redesign my existing website?", a: "Yes. We can audit your current site and redesign it to improve clarity, performance, and conversion." },
      { q: "Do you provide ongoing support?", a: "We can support ongoing improvements after launch depending on your needs and scope." },
    ],
  },
  {
    slug: "performance-marketing",
    title: "Performance Marketing",
    eyebrow: "Service",
    heroTitle: "Marketing measured by",
    heroAccent: "outcomes.",
    description:
      "We build performance marketing systems that connect strategy, creative, and data - so growth decisions are based on signals that matter.",
    outcomes: ["Smarter acquisition", "Clearer performance visibility", "Better funnel decisions", "Sustainable growth focus"],
    deliverables: [
      { title: "Growth strategy", text: "A channel and funnel plan aligned to your business goals, audience, and offer." },
      { title: "Campaign execution", text: "Structured campaigns built with clear messaging, targeting logic, and conversion intent." },
      { title: "Funnel optimization", text: "Improvements across the journey from first touch to enquiry or purchase." },
      { title: "Analytics & tracking", text: "Measurement foundations that help you understand what’s working." },
      { title: "Creative collaboration", text: "Ad and landing creative direction designed to support performance." },
      { title: "Iterative optimization", text: "Ongoing refinement based on real performance signals." },
    ],
    process: [
      { title: "Assess", text: "We understand your offer, audience, and current performance landscape." },
      { title: "Plan", text: "We define the right channels, funnel, and messaging strategy." },
      { title: "Launch", text: "We execute campaigns with clean structure and conversion focus." },
      { title: "Optimize", text: "We learn from data and improve continuously for better outcomes." },
    ],
    faqs: [
      { q: "Do you guarantee specific results?", a: "No responsible agency can guarantee specific numbers. We focus on strong strategy, clean execution, and measurable improvement based on real data." },
      { q: "Which channels do you work with?", a: "Depending on your goals, we can support paid media, marketplace advertising, search visibility, and funnel strategy." },
      { q: "Can you work with our existing website?", a: "Yes. We can optimize around your current assets and recommend improvements where needed." },
      { q: "How do you measure success?", a: "We define success metrics around your business goals - such as qualified leads, conversion actions, or revenue-related signals." },
    ],
  },
  {
    slug: "creative-brand-design",
    title: "Creative & Brand Design",
    eyebrow: "Service",
    heroTitle: "Design that makes brands",
    heroAccent: "unforgettable.",
    description:
      "We create visual systems and marketing creatives that build trust, sharpen your message, and make your brand stand out across every touchpoint.",
    outcomes: ["A stronger brand presence", "Consistent visual identity", "Higher-trust creatives", "Campaign-ready assets"],
    deliverables: [
      { title: "Brand identity", text: "Logos, color systems, typography, and visual rules that define a clear brand presence." },
      { title: "Marketing creatives", text: "Social, ad, and campaign assets designed to capture attention and communicate clearly." },
      { title: "Product visuals", text: "Infographics and product-focused designs that improve understanding and conversion." },
      { title: "Marketplace creatives", text: "Listing images and A+ style visual direction built for commerce platforms." },
      { title: "Design systems", text: "Reusable templates and components for faster, consistent content production." },
      { title: "Creative direction", text: "Guidance that keeps every asset aligned with your brand and goals." },
    ],
    process: [
      { title: "Understand", text: "We learn your brand, audience, and the role design needs to play." },
      { title: "Define", text: "We set the visual direction, tone, and system foundations." },
      { title: "Create", text: "We design assets that are beautiful, useful, and aligned to outcomes." },
      { title: "Systemize", text: "We package templates and guidelines for consistency at scale." },
    ],
    faqs: [
      { q: "Do you offer complete branding?", a: "Yes. We can create a full visual identity system or focus on specific assets depending on your needs." },
      { q: "Can you design for marketplaces?", a: "Yes. We create marketplace-ready product creatives and listing visuals that support clarity and trust." },
      { q: "Will we get reusable templates?", a: "Where useful, we deliver reusable systems so your team can move faster while staying on-brand." },
      { q: "Can you match our existing brand?", a: "Yes. We can work within your current identity or refine it for a more premium, consistent presence." },
    ],
  },
];

export type PlatformDetail = {
  slug: string;
  name: string;
  logo: string;
  heroTitle: string;
  description: string;
  services: string[];
  benefits: string[];
  faqs: { q: string; a: string }[];
};

export const platformDetails: PlatformDetail[] = [
  {
    slug: "amazon",
    name: "Amazon",
    logo: "/amazon_dark.svg",
    heroTitle: "Amazon Account Management",
    description: "Build a stronger Amazon presence with structured catalog management, optimized listings, and a growth strategy designed for one of the world’s largest marketplaces.",
    services: ["Account setup & support", "Listing SEO & optimization", "Catalog management", "PPC & ad strategy support", "Brand storefront direction", "Performance review & growth planning"],
    benefits: ["Clearer product discoverability", "Stronger listing quality", "More structured operations", "A scalable marketplace foundation"],
    faqs: [
      { q: "Do you manage Amazon listings end-to-end?", a: "We support end-to-end marketplace management including listing optimization, catalog structure, and growth planning based on your needs." },
      { q: "Can you help new Amazon sellers?", a: "Yes. We help new and growing sellers build the right foundation for marketplace operations and visibility." },
      { q: "Do you also support Amazon ads?", a: "Yes, we can support performance strategy and ad planning as part of a broader growth system." },
    ],
  },
  {
    slug: "etsy",
    name: "Etsy",
    logo: "/Etsy.png",
    heroTitle: "Etsy Account Management",
    description: "Stand out in a crowded creative marketplace with optimized listings, stronger branding, and a shop experience built for trust and conversion.",
    services: ["Shop setup & structure", "Keyword-led listing optimization", "Product presentation guidance", "Shop branding support", "Promotional strategy planning", "Performance improvement roadmap"],
    benefits: ["Better product discoverability", "More cohesive shop presence", "Improved buyer trust", "A clearer path to growth"],
    faqs: [
      { q: "Is Etsy right for my products?", a: "Etsy works well for many creative, handmade, and niche products. We can help evaluate fit as part of a strategy discussion." },
      { q: "Can you improve existing Etsy listings?", a: "Yes. We audit and optimize listing content, structure, and presentation to improve clarity and discoverability." },
      { q: "Do you help with Etsy branding?", a: "Yes, we can align your shop visuals and creatives for a more consistent, premium presence." },
    ],
  },
  {
    slug: "walmart",
    name: "Walmart",
    logo: "/walmart.svg",
    heroTitle: "Walmart Marketplace Management",
    description: "Expand into Walmart Marketplace with clean onboarding, optimized listings, and an operational approach built for consistency and scale.",
    services: ["Marketplace onboarding support", "Listing optimization", "Catalog structure & hygiene", "Compliance-aware setup", "Performance strategy", "Growth planning"],
    benefits: ["Smoother marketplace setup", "Stronger listing foundations", "Operational consistency", "Room to scale"],
    faqs: [
      { q: "Can you help with Walmart onboarding?", a: "Yes. We support onboarding and setup so your catalog and listings are structured properly from the start." },
      { q: "Do you optimize existing Walmart listings?", a: "Yes, we can review and improve listing quality, content structure, and catalog consistency." },
      { q: "Is Walmart Marketplace a good expansion channel?", a: "It can be for the right products and operations. We’ll help assess the opportunity based on your goals." },
    ],
  },
  {
    slug: "ebay",
    name: "eBay",
    logo: "/ebay.svg",
    heroTitle: "eBay Account Management",
    description: "Improve your eBay store performance with better listing strategy, cleaner operations, and a growth approach tailored to the platform.",
    services: ["Store setup & optimization", "Listing strategy & SEO", "Catalog organization", "Pricing & offer guidance", "Performance monitoring", "Growth planning"],
    benefits: ["Clearer listings", "More consistent store presence", "Better operational control", "A structured growth plan"],
    faqs: [
      { q: "Do you support eBay store setup?", a: "Yes. We can help set up or refine your eBay store structure and listings." },
      { q: "Can you optimize existing eBay listings?", a: "Yes, we improve listing content, structure, and presentation to support visibility and trust." },
      { q: "Do you work with multi-platform sellers?", a: "Yes. Many clients sell across multiple marketplaces, and we can help build a consistent system." },
    ],
  },
  {
    slug: "flipkart",
    name: "Flipkart",
    logo: "/flipkart.svg",
    heroTitle: "Flipkart Account Management",
    description: "Grow on one of India’s leading marketplaces with optimized listings, smarter catalog management, and performance-focused execution.",
    services: ["Seller account support", "Listing & catalog optimization", "Product content improvement", "Ads & visibility planning", "Operational process support", "Performance review"],
    benefits: ["Improved listing quality", "Better marketplace readiness", "Stronger visibility foundation", "Scalable operations"],
    faqs: [
      { q: "Do you manage Flipkart seller accounts?", a: "We provide marketplace management support including listings, catalog structure, and growth planning." },
      { q: "Can you help with Flipkart ads?", a: "Yes, we can include visibility and ad strategy support as part of your growth plan." },
      { q: "Do you work with Indian D2C brands?", a: "Yes. We support brands selling in India across relevant marketplace channels." },
    ],
  },
  {
    slug: "meesho",
    name: "Meesho",
    logo: "/meesho.svg",
    heroTitle: "Meesho Account Management",
    description: "Tap into Meesho’s fast-growing marketplace with the right catalog setup, pricing strategy, and operational support for sustainable growth.",
    services: ["Catalog setup & management", "Listing optimization", "Pricing & offer guidance", "Order/operations process support", "Visibility planning", "Growth roadmap"],
    benefits: ["Faster marketplace readiness", "Cleaner catalog structure", "Better product presentation", "A practical scale plan"],
    faqs: [
      { q: "Is Meesho suitable for my business?", a: "It depends on your product category, margins, and goals. We can help assess fit during a strategy call." },
      { q: "Can you manage Meesho catalogs?", a: "Yes. We support catalog setup, optimization, and ongoing management processes." },
      { q: "Do you help with pricing strategy?", a: "We provide guidance on pricing and offers as part of a broader marketplace growth strategy." },
    ],
  },
];
