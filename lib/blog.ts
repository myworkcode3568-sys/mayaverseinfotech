/**
 * Blog content layer.
 *
 * Articles are structured data (not loose markdown files) so the blog
 * templates can derive everything automatically: reading time, table of
 * contents, related articles, and per-article SEO/JSON-LD metadata.
 * Add a new article by appending one BlogPost object below — routes,
 * sitemap and listing pages pick it up with no other code changes.
 */

export const blogCategories = [
  "E-Commerce",
  "Web Development",
  "Performance Marketing",
  "Creative & Brand Design",
  "Business & Digital Growth",
] as const;

export type BlogCategory = (typeof blogCategories)[number];

export interface BlogSection {
  id: string;
  heading: string;
  paragraphs: string[];
  subsections?: { heading: string; text: string }[];
}

export interface BlogPost {
  slug: string;
  title: string;
  /** Meta description (unique per article). */
  description: string;
  excerpt: string;
  category: BlogCategory;
  tags: string[];
  datePublished: string; // ISO date
  dateModified: string; // ISO date
  featured?: boolean;
  image: { src: string; alt: string };
  author: { name: string; role: string; initials: string };
  sections: BlogSection[];
  faqs?: { q: string; a: string }[];
}

export const blogAuthor = {
  name: "MayaVerse Infotech Team",
  role: "Digital Growth Team",
  initials: "MV",
};

const img = (id: string) => `https://images.unsplash.com/photo-${id}?q=80&w=1600&fm=webp&fit=crop`;

import { growthPosts } from "./blog-growth";

const corePosts: BlogPost[] = [
  {
    slug: "ecommerce-listing-optimization-guide",
    title: "E-Commerce Listing Optimization: The Foundations Behind Consistent Sales",
    description:
      "Learn the listing optimization foundations that improve marketplace visibility, conversion and profitable scale: catalog structure, buyer-intent keywords, content and imagery.",
    excerpt:
      "Before scaling spend or expanding your catalog, fix the listing foundations. Here is the order we work in and why it matters.",
    category: "E-Commerce",
    tags: ["Marketplace", "Listing SEO", "Catalog Management"],
    datePublished: "2026-05-10",
    dateModified: "2026-05-10",
    featured: true,
    image: {
      src: img("1553413077-190dd305871c"),
      alt: "Warehouse aisle with organized inventory ready for marketplace orders",
    },
    author: blogAuthor,
    sections: [
      {
        id: "start-with-catalog-structure",
        heading: "Start With Your Catalog Structure",
        paragraphs: [
          "Marketplace growth rarely stalls because of one big mistake. More often, it stalls because the fundamentals are fragmented: inconsistent listings, unclear category placement, and a catalog structure that makes scaling difficult. Before any advertising or expansion, make sure every product sits in the right category with complete, accurate attributes.",
          "A clean catalog structure makes everything else easier. Keyword research is only useful when listings are correctly categorized, and creative direction only works when the underlying product data is consistent. Treat the catalog audit as step zero, not as an afterthought.",
        ],
      },
      {
        id: "write-around-buyer-intent",
        heading: "Write Titles and Content Around Buyer Intent",
        paragraphs: [
          "Buyers search in phrases, not in internal product names. Titles, bullet points, and backend keywords should mirror the words customers actually use, in the order they use them. That means leading with the product type and its most important differentiator, then layering in use cases and key specifications.",
          "Content hierarchy matters as much as keywords. The first lines should answer what the product is, who it is for, and why it is different. Supporting sections can then handle materials, dimensions, compatibility, and care instructions - the details that remove hesitation at the point of purchase.",
        ],
      },
      {
        id: "images-that-answer-questions",
        heading: "Images That Answer Questions",
        paragraphs: [
          "Listing images work hardest when they answer the questions a buyer would otherwise have to ask. A strong set usually moves from a clean hero shot, to scale and in-use contexts, to detail close-ups, and finally to a comparison or infographic that summarises the key benefits.",
          "Consistency across the catalog matters too. When every listing follows the same visual rules - background, lighting, typography, and layout - the brand looks established and trustworthy, and customers can compare products without re-learning the page each time.",
        ],
      },
      {
        id: "maintain-an-operating-rhythm",
        heading: "Maintain an Operating Rhythm",
        paragraphs: [
          "Optimization is not a one-time project. New keywords emerge, competitors change their offers, and seasonal demand shifts language. Brands that keep growing review listing performance on a fixed rhythm, refresh content in priority order, and keep a simple record of what changed and when.",
          "The brands that scale sustainably treat marketplaces as systems. They align content, operations, and performance decisions around one goal: profitable visibility. Fix the foundations first, and every later investment - ads, new listings, new channels - has something solid to build on.",
        ],
      },
    ],
  },
  {
    slug: "website-conversion-essentials",
    title: "Website Conversion Essentials for Service Businesses",
    description:
      "How structure, messaging, speed and proof work together to turn website visitors into qualified enquiries. A practical guide for service businesses.",
    excerpt:
      "A website does not need to say everything. It needs to say the right things in the right order. Here is how conversion actually happens.",
    category: "Web Development",
    tags: ["Web Design", "Conversion", "User Experience"],
    datePublished: "2026-04-22",
    dateModified: "2026-04-22",
    featured: true,
    image: {
      src: img("1519389950473-47ba0277781c"),
      alt: "Team working on laptops in a bright office",
    },
    author: blogAuthor,
    sections: [
      {
        id: "clarity-in-the-first-five-seconds",
        heading: "Clarity in the First Five Seconds",
        paragraphs: [
          "Visitors should understand three things almost immediately: what you do, who it is for, and what to do next. When the headline says everything at once, or nothing at all, people leave before the page has a chance to work. One clear promise, one supporting proof point, one call to action.",
          "Clarity is not about adding more text. It is about removing anything that competes with the main message. If a section does not help the visitor understand the offer or take the next step, it is decoration, and it costs you enquiries.",
        ],
      },
      {
        id: "structure-around-one-action",
        heading: "Structure the Journey Around One Action",
        paragraphs: [
          "Every page should have a primary action, and the whole layout should quietly guide people toward it. Service pages explain the offer and link to the enquiry step. Capability pages prove experience. Contact pages remove friction. When each page has one job, the whole site converts better.",
          "Calls to action work best when they are specific and repeated at natural decision points: after the offer is explained, after proof is shown, and again at the end. A visitor who has read the whole page should never have to hunt for how to reach you.",
        ],
      },
      {
        id: "speed-is-part-of-the-design",
        heading: "Speed Is Part of the Design",
        paragraphs: [
          "Slow pages lose visitors before the design can do anything. Image weight, script loading, and layout stability are not technical details to fix after launch - they are part of the experience you designed. A beautiful page that loads slowly is, in practice, a broken page.",
          "The practical standard is simple: design with real images at sensible sizes, keep the layout stable while content loads, and test on a mid-range phone with a normal connection. Most of your visitors will experience your website exactly like that.",
        ],
      },
      {
        id: "proof-reduces-hesitation",
        heading: "Proof Reduces Hesitation",
        paragraphs: [
          "Conversion is mostly the removal of doubt. Clear process descriptions, honest service explanations, and visible contact details all tell the visitor that this business is real, organized, and safe to approach. Proof does not have to be flashy to be effective.",
          "When your message, structure, performance, and proof align, your website becomes more than a brochure. It becomes a growth asset - one that explains the offer clearly and turns attention into qualified enquiries.",
        ],
      },
    ],
  },
  {
    slug: "performance-marketing-metrics-that-matter",
    title: "Performance Marketing Metrics That Actually Matter",
    description:
      "Clicks and impressions are not growth. Learn which performance marketing metrics to track, how to build a funnel around them, and how to review results weekly.",
    excerpt:
      "Performance marketing works best when it is tied to business outcomes. Start with the signal that matters, then build everything around it.",
    category: "Performance Marketing",
    tags: ["Paid Advertising", "Analytics", "Funnel Strategy"],
    datePublished: "2026-03-18",
    dateModified: "2026-03-18",
    image: {
      src: img("1460925895917-afdab827c52f"),
      alt: "Laptop showing marketing analytics charts",
    },
    author: blogAuthor,
    sections: [
      {
        id: "start-with-the-outcome",
        heading: "Start With the Outcome, Not the Channel",
        paragraphs: [
          "Clicks and impressions can look impressive, but they do not always mean growth. Before choosing channels, budgets, or formats, decide which action actually matters for the business: a qualified enquiry, a completed purchase, a booked call, or a repeat order.",
          "Once that outcome is defined, every campaign decision gets easier. Creative is judged by whether it produces that action, landing pages are built to support it, and budgets follow the segments that deliver it. The metric comes first; the media plan comes second.",
        ],
      },
      {
        id: "track-the-whole-funnel",
        heading: "Track the Whole Funnel, Not Just the Click",
        paragraphs: [
          "A click is the start of the funnel, not the result. Useful reporting follows the journey: who saw the ad, who landed, who took the next step, and who became a customer or qualified lead. The drop-offs between those steps are where the real improvements live.",
          "This only works if tracking is set up before campaigns launch. Conversion events, form submissions, and source attribution should be verified with test conversions, not assumed. A dashboard built on unverified tracking creates confident, wrong decisions.",
        ],
      },
      {
        id: "creative-is-a-variable",
        heading: "Treat Creative as a Variable, Not a Launch Asset",
        paragraphs: [
          "In most accounts, creative is the largest controllable lever. The same offer with clearer imagery, a sharper headline, and one specific claim will usually outperform media tweaks. Treat creative as an ongoing test program: structured variations, measured against the same outcome metric.",
          "Testing does not mean guessing loudly. Change one meaningful variable at a time, give it enough qualified traffic to judge, and record what was learned. Over a quarter, that discipline compounds into a library of messages and visuals you know work.",
        ],
      },
      {
        id: "review-weekly-decide-monthly",
        heading: "Review Weekly, Decide Monthly",
        paragraphs: [
          "Daily reaction creates noise; monthly reaction creates drift. A weekly review rhythm - check delivery, fix tracking or budget errors, note early signals - paired with monthly decisions about budgets and creative direction, keeps campaigns both responsive and stable.",
          "The goal is not more data. It is better decisions. When measurement is clear and the review rhythm is fixed, optimization becomes meaningful instead of reactive, and spend follows evidence rather than opinion.",
        ],
      },
    ],
  },
  {
    slug: "brand-design-systems-that-build-trust",
    title: "Brand Design Systems That Build Trust",
    description:
      "How consistent visual systems - typography, color, imagery and templates - make a brand look established and trustworthy across every touchpoint.",
    excerpt:
      "Trust is visual before it is verbal. A consistent design system makes every touchpoint feel like it comes from the same established brand.",
    category: "Creative & Brand Design",
    tags: ["Brand Identity", "Design Systems", "Creative"],
    datePublished: "2026-06-18",
    dateModified: "2026-06-18",
    image: {
      src: img("1561070791-2526d30994b5"),
      alt: "Brand design workspace with color swatches and typography samples",
    },
    author: blogAuthor,
    sections: [
      {
        id: "start-with-visual-hierarchy",
        heading: "Start With Visual Hierarchy",
        paragraphs: [
          "A design system begins with hierarchy: which typeface carries headlines, which carries body text, how color signals action versus information, and how much space surrounds important elements. When these decisions are made once, every later design becomes faster and more consistent.",
          "Hierarchy is also what makes a brand feel premium. Generous spacing, disciplined type sizes, and restrained color use read as confidence. Crowded layouts and competing styles read as anxiety, even when the underlying offer is strong.",
        ],
      },
      {
        id: "keep-one-system-across-channels",
        heading: "Keep One System Across Channels",
        paragraphs: [
          "Customers meet brands in fragments: a marketplace listing, an Instagram post, a website hero, an invoice. If each fragment follows different rules, the brand feels like several small businesses instead of one established company. The system is what stitches those moments together.",
          "That consistency is practical, not just aesthetic. Shared templates for listing images, social creatives, and campaign banners mean new content ships faster, looks right the first time, and does not depend on whoever happens to design it.",
        ],
      },
      {
        id: "design-for-quick-understanding",
        heading: "Design for Quick Understanding",
        paragraphs: [
          "Most brand exposure is brief. A shopper scans a listing in seconds; a website visitor gives a headline one glance. Design should answer the essential questions instantly: what is this, why should I care, and what proves it. Everything else is supporting detail.",
          "Infographics and product visuals earn their place when they reduce effort. Dimensions, comparisons, step diagrams, and before-and-after imagery all turn reading into seeing - and seeing is faster, which is exactly what a busy buyer needs.",
        ],
      },
      {
        id: "templates-keep-quality-consistent",
        heading: "Templates Keep Quality Consistent",
        paragraphs: [
          "A design system only works if it survives contact with deadlines. Reusable templates for recurring formats - listing images, social posts, campaign banners, presentation covers - lock in the hierarchy so quality stays consistent even when production is rushed.",
          "The goal is a brand that looks established at every touchpoint, produced by a system rather than by heroics. Build the rules once, maintain them as the business grows, and let consistency quietly compound into trust.",
        ],
      },
    ],
  },
];

/** Core posts plus the Business & Digital Growth series (lib/blog-growth.ts). */
export const blogPosts: BlogPost[] = [...corePosts, ...growthPosts];

/** Reading time at ~200 words per minute, derived from the article body. */
export function readingMinutes(post: BlogPost): number {
  const words = [
    post.excerpt,
    ...post.sections.flatMap((s) => [
      s.heading,
      ...s.paragraphs,
      ...(s.subsections ?? []).flatMap((sub) => [sub.heading, sub.text]),
    ]),
    ...(post.faqs ?? []).flatMap((f) => [f.q, f.a]),
  ]
    .join(" ")
    .split(/\s+/)
    .filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 200));
}

export function getBlogPost(slug: string): BlogPost | undefined {
  return blogPosts.find((p) => p.slug === slug);
}

export function relatedPosts(post: BlogPost, count = 3): BlogPost[] {
  const sameCategory = blogPosts.filter((p) => p.slug !== post.slug && p.category === post.category);
  const rest = blogPosts.filter((p) => p.slug !== post.slug && p.category !== post.category);
  return [...sameCategory, ...rest].slice(0, count);
}

/** Service page that matches each blog category, for internal linking. */
export const categoryService: Record<BlogCategory, { label: string; href: string }> = {
  "E-Commerce": { label: "E-Commerce Growth & Marketplace Management", href: "/services/ecommerce-growth" },
  "Web Development": { label: "Website Development", href: "/services/website-development" },
  "Performance Marketing": { label: "Performance Marketing", href: "/services/performance-marketing" },
  "Creative & Brand Design": { label: "Creative & Brand Design", href: "/services/creative-brand-design" },
  "Business & Digital Growth": { label: "Digital Growth Services", href: "/services" },
};
