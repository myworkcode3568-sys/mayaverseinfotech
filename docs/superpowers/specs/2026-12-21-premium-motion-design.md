# Premium motion & content upgrade — MayaVerse Infotech

Date: 2026-12-21
Status: proposed (awaiting approval)

## Intent

MayaVerse currently reads as a competent but plain agency site: an abstract crystal motif, text blocks, and simple fades. The goal is to make it feel like a high-end digital studio — photographic, editorial, calm, and confident — so visitors trust the team and book a strategy call. Motion should support that feeling, not be a checklist.

The user supplied a 150-effect animation catalogue and explicitly chose a **curated premium set** over attempting every effect. They also asked for more content, AI imagery that does not look AI-generated, and a real-looking video where possible.

## Goals

- Add a curated set of roughly 25 effects from the catalogue, chosen for brand fit.
- Add photoreal imagery and one short ambient video, generated locally into `public/`.
- Add modest new editorial content sections without inventing clients, testimonials, or performance claims.
- Keep motion consistent across all six routes (`/`, `/services`, `/about`, `/platforms`, `/careers`, `/contact`).
- Preserve the existing dark-purple theme, page content, CSS class names, navigation, and the `/api/contact` form flow.

## Non-goals

- Implementing all 150 catalogue items.
- A full visual rebrand (no new palette, no wholesale replacement of the crystal motif).
- Fabricated testimonials, client logos, case studies, or new statistics.
- A new routing/framework layer.

## Anti-goals (what would make this a failure)

- A site that feels busy, slow, or "effect-heavy" rather than premium.
- Motion that blocks reading, hiding, or clicking content.
- Broken reduced-motion behaviour, mobile layout, or contact form.
- Large always-on WebGL/video work on low-power devices.

## Constraints

- Next.js 16.5 App Router with React 19; `AGENTS.md` requires reading `node_modules/next/dist/docs/` before writing code. Check the client-component, image, and metadata guides during planning.
- Server Components are the default; pages currently use only `framer-motion` in three client files.
- Tailwind CSS v4, theme tokens in `app/globals.css`, Geist fonts in `public/fonts`.
- The repo git index is in a stale state (tracked paths prefixed `mayaverseinfotech/` are reported deleted). Do not reorganise or delete files to "fix" it.
- Generated media must be local files, not external hotlinks, so the site works offline.

## Approaches considered

1. **Thin client motion layer over existing server pages (chosen).** One global provider plus small reusable client primitives; pages opt in with wrappers. Preserves server rendering, class names, content, and API. Slightly more files, but maintainable and consistent.
2. **Rewrite each page as a client component with inline GSAP timelines.** Fewer abstraction layers initially, but larger client bundles, more hydration work, and repeated code on six routes. Rejected.
3. **CSS-only animation layer.** Cheapest and fastest, but cannot deliver scroll pinning, 3D interaction, magnetic cursor, or controlled video playback. Rejected.

## Decided how

### Tooling

- Keep the existing `framer-motion` package (the Motion API) for reveal/UI animations; prefer `motion/react` imports only if the `motion` package installs cleanly — otherwise stay on `framer-motion`. No duplicate motion libraries.
- Add `gsap` + ScrollTrigger for scroll-driven timelines and pinning. Use GSAP's bundled SplitText if the installed version includes it; otherwise implement a small local split component.
- Add `lenis` for smooth scrolling, wired to ScrollTrigger via `lenis.on("scroll", ScrollTrigger.update)` and driven from GSAP's ticker.
- Add `three`, `@react-three/fiber`, and `@react-three/drei` for one lazy-loaded desktop hero scene only.
- New primitives live in `components/motion/`; global providers in `components/providers/`; generated media in `public/images/` and `public/video/`.

### Curated effect set (numbering from the user's list)

| Area | Effects |
| --- | --- |
| Global | Custom cursor + follower (16–18), subtle cursor trail (29), aurora/noise backdrop (138, 140), smooth page transition via `app/template.tsx` (50, 53, 60) |
| Hero | Cinematic reveal + curtain (48, 51), split/blur-to-sharp heading (32, 34, 47), layered 3D scroll parallax (1, 11, 15), lazy R3F floating object + particles (63–65, 69, 73), autoplay ambient video with scroll reveal/parallax (90–92) |
| Text | Animated gradient accent (42), infinite platform marquee (43), staggered section reveals (13, 115) |
| Cards | 3D tilt + spotlight (19, 28), image hover reveal/scale (25, 85), glow border (101–102), light sweep (147) |
| Sections | Scroll scale/perspective/blur/opacity (14, 83, 120–122), one pinned horizontal process strip on desktop (6, 8, 129–130), image mask reveal (81) |
| Gallery | Infinite slider (95), cursor-based image preview (26) |
| UI | Morphing mobile menu (106, 112), magnetic CTAs (22, 109), animated form focus states (110), glassmorphism motion (96–98) |

Effects not listed here are intentionally omitted.

### Content & media

- The existing hero section structure and all its copy, CTAs, and stats are preserved. Photography and video are added as layered backdrops behind the existing text block; the crystal motif becomes a smaller accent. No full-bleed hero redesign.
- New home sections: "Inside the Studio" (photographic strip using existing About language) and "Where We Focus" (four image cards mapped to the existing four services, with captions drawn from existing service descriptions). No new numerical claims, testimonials, or case studies.
- The implementing agent generates the images and video with local generation tools. Each image is visually reviewed; one retry with a revised prompt if it reads as obviously AI-generated or off-brand, otherwise the best result is accepted. No placeholder slots and no external hotlinks.
- Generated images (photoreal, editorial, no embedded text, natural skin tones, subtle grain, no symmetrical AI-looking faces or plastic lighting): studio desk hero, strategy session, fulfilment/packing, creative design desk, modern office interior, product-photography still life.
- One 4–6 second muted ambient loop (slow dolly over a product/lighting setup), Web-ready mp4 with a poster frame; used only in the hero. It autoplays as a loop and is revealed/parallaxed on scroll — there is no frame-accurate scroll scrubbing.
- Existing `base_one/two/three.png` remain as the "Maya" motif, used smaller and alongside photography.
- The pinned horizontal strip maps to the existing Services "Our Process" section; the platform marquee reuses the existing logo files; the custom cursor targets fine-pointer devices only.

### Responsiveness, accessibility, performance

- 3D scene, pinned horizontal scroll, cursor effects, and video autoplay are desktop/tablet enhancements; mobile gets static posters and native scroll.
- `prefers-reduced-motion: reduce` disables Lenis, GSAP scroll effects, 3D, cursor, marquee, video playback, and the existing `Reveal`/`AnimatedWord` animations through one shared preference hook; content remains fully visible.
- No React state updates per animation frame; transforms via refs and GPU-friendly properties (`transform`, `opacity`).
- R3F dynamically imported, `dpr` capped, frameloop paused when out of view; video `preload="metadata"`, lazy-loaded below-fold images.
- Focus styles, keyboard navigation, and form semantics preserved.

### Verification

- `npm run typecheck`, `npm run build`, then a dev-server smoke check of all six routes.
- Manual check of reduced-motion mode and a narrow mobile viewport.

## Left to the builder

- Exact per-section mapping of the curated effects to existing components.
- Exact image crops/compositions and final file names.
- Whether to use GSAP SplitText or a local splitter, based on installed package contents.
- Package versions compatible with React 19 / Next 16, verified at install time.
- Minor timing/easing values, as long as they stay in the premium, unhurried range (0.5–1.2s, custom cubic-bezier easing).
