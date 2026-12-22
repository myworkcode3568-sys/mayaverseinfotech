# Premium Motion Effects — Design

Date: 2026-12-21
Project: MayaVerse Infotech (Next.js 16 App Router)

## Intent

Extend the existing motion layer with all 30 named cinematic effects, built as
individual components, while removing the circular custom cursor and keeping
the site fast, glitch-free, and premium in both light and dark mode. All copy,
links, service data, navigation, contact form, and `/api/contact` stay exactly
as they are. Existing images and the ambient video stay in place.

I take the goal to be: make the site feel like a high-end motion studio piece
without turning it into a demo reel that feels slow or broken.

## Goals

- Each of the 30 effects is a distinct, named, reusable client component.
- Effects are mapped to existing sections; no new marketing copy, clients,
  testimonials, case studies, or numbers are invented.
- All colour comes from existing CSS custom properties so light and dark mode
  both stay legible and classy.
- `prefers-reduced-motion` renders static content for every effect.
- No effect mounts WebGL or a rAF loop while offscreen.
- Keep the contact API and all existing routes untouched.

## Non-goals

- Rewriting pages into giant client components.
- New dependencies beyond the already-installed GSAP, Lenis, Three, R3F,
  Drei, and Motion.
- Inventing a product. The crystal artwork (`base_one.png`, `base_two.png`,
  `base_three.png`) is the site's existing object and is used for all
  product/rotation/sculpture effects.
- Frame-accurate scrubbing of the hero video. It stays a muted ambient loop;
  "Cinematic Scroll Scrubbing" is applied to the studio imagery instead, as
  agreed earlier.

## Anti-goals (what would make this fail)

- Jank on mid-range laptops or phones.
- A custom cursor that hides the native cursor.
- White-on-white glass in light mode or black-on-black text in dark mode.
- Any animation that traps scroll, blocks a click, or delays content.

## Constraints

- Next.js 16.5 App Router, React 19, Tailwind 4, TypeScript strict.
- `AGENTS.md` requires reading the local Next 16 guide in
  `node_modules/next/dist/docs/` before writing code. This will be done before
  implementation.
- Existing class names and section structure stay; effects wrap or decorate
  them rather than replacing them.
- One GSAP ticker, one Lenis instance, and at most one live WebGL canvas per
  page. DPR capped at 1.5.
- Canvas 2D effects capped to low resolution and low particle counts, with
  `IntersectionObserver` gating.

## Approaches considered

1. **Curated shared engine** — one engine, eight primitives, all 30 looks
   expressed through them. Fastest and smoothest, but several named effects
   would only be approximations.
2. **All 30 literally** — a separate component per named effect, with shared
   infrastructure underneath. Highest fidelity to the request; cost controlled
   by lazy mounting, in-view gating, and reduced-motion fallbacks.
3. **Hybrid** — 15 full effects, 15 approximations. Balanced but uneven.

Chosen: **Approach 2**. The user explicitly chose all 30 literally. Shared
infrastructure (one scroll provider, one set of hooks) is retained so that
"literal" does not mean "30 independent animation loops".

## The 30-effect map

Each effect gets its own file in `components/effects/`.

| # | Effect | Component | Where it appears | Technique | Static fallback |
|---|--------|-----------|------------------|-----------|-----------------|
| 1 | Scroll-Driven 3D Product Reveal | `ScrollDriven3DReveal` | Home / About crystal | CSS 3D rotate + clip-path scrub | Plain crystal image |
| 2 | Cinematic Scroll Scrubbing | `CinematicScrollScrubbing` | Home / Inside the Studio image | GSAP scrub scale + y + clip | Static image |
| 3 | 3D Z-Axis Depth Parallax | `ZAxisDepthParallax` | Home hero layers | `translateZ` + scale on scroll | Flattened layers |
| 4 | Liquid Morphing Scroll Transition | `LiquidMorphingTransition` | Home / between What We Do and Why Us | SVG path `d` tween / blob border-radius | Straight divider |
| 5 | Immersive WebGL Particle Flow | `WebGLParticleFlow` | Services hero background | R3F points, DPR 1, offscreen pause | Gradient wash |
| 6 | Scroll-Triggered Glass Refraction | `GlassRefraction` | Home / Inside the Studio overlay | `backdrop-filter`, driven by scroll | Solid tinted panel |
| 7 | Magnetic 3D Card Hover | `Magnetic3DCardHover` | Platforms cards | Pointer spring rotate + translateZ | Flat card |
| 8 | Scroll-Controlled 360° Product Rotation | `ScrollControlled360Rotation` | About / base_three | rotateY 0→360 scrub | Upright image |
| 9 | Elastic Image Distortion | `ElasticImageDistortion` | Home / studio image | Non-uniform scale + skew ease | Static image |
| 10 | Infinite Perspective Tunnel | `InfinitePerspectiveTunnel` | CTA background | CSS 3D ring stack loop | Gradient panel |
| 11 | Cinematic Mask Reveal | `CinematicMaskReveal` | About / office image | clip-path polygon + scale | Static image |
| 12 | Scroll-Linked 3D Camera Movement | `ScrollLinked3DCameraMovement` | Home hero R3F scene | Camera z/y lerp on scroll | Fixed camera |
| 13 | Floating Glassmorphism Layers | `FloatingGlassmorphismLayers` | Home / Why Us | Floating blur panels + parallax | Static panels |
| 14 | Kinetic Typography Scroll Reveal | `KineticTypographyReveal` | Page headings | Velocity-driven letter skew/spacing | Plain heading |
| 15 | Scroll-Driven Exploded Product View | `ScrollDrivenExplodedView` | Home / About crystal trio | Three artwork layers separate in X/Y/Z | Stacked artwork |
| 16 | Organic Mesh Gradient Morphing | `OrganicMeshGradientMorphing` | Hero + CTA aurora | Layered radial gradients + border-radius morph | Static gradient |
| 17 | 3D Stacked Card Scroll Transition | `Stacked3DCardScroll` | Platforms page | Pin + perspective fan | Grid of cards |
| 18 | Scroll-Activated Silk Wave Motion | `SilkWaveMotion` | Section dividers | Two SVG sine paths, scroll offset | Flat divider |
| 19 | Chromatic Aberration Transition | `ChromaticAberrationTransition` | CTA heading + route transition | RGB text-shadow split, subtle | Single-colour text |
| 20 | Horizontal Gallery with Depth Parallax | `HorizontalGalleryDepthParallax` | Home / Where We Focus | Existing marquee, layered Z/speed | Wrapped grid |
| 21 | Cursor-Reactive Fluid Simulation | `CursorReactiveFluidSimulation` | Hero 2D canvas | Low-res pointer trail, additive blobs | No canvas |
| 22 | Scroll-Driven Architectural Unfolding | `ArchitecturalUnfolding` | Services sections | rotateX panels, stagger | Flat sections |
| 23 | Cinematic Curtain Reveal | `CinematicCurtainReveal` | Route template | Two panels part on navigation | Instant route |
| 24 | 3D Perspective Accordion Gallery | `PerspectiveAccordionGallery` | Careers positions | Perspective rotateX accordion | Plain list |
| 25 | Scroll-Triggered Particle Disintegration | `ParticleDisintegration` | Home / studio image | Canvas pixel sampling, ~400 particles | Static image |
| 26 | Liquid Chrome Sculpture Morphing | `LiquidChromeSculptureMorphing` | Crystal motif | Metallic gradient + SVG displacement | Static crystal |
| 27 | Seamless Portal Zoom Transition | `SeamlessPortalZoomTransition` | Route template | Scale + blur zoom, ring pulse | Instant route |
| 28 | Scroll-Reactive Lighting and Shadows | `ScrollReactiveLighting` | GlowCard surfaces | `--light-x/y` tokens, moving shadow | Static shadow |
| 29 | Velocity-Based Skew and Motion Blur | `VelocitySkewMotionBlur` | Global `[data-velocity]` | Lenis velocity → skewY + tiny blur | No transform |
| 30 | Immersive 3D Spatial Storytelling | `Immersive3DSpatialStorytelling` | About page section | R3F layered planes, scroll camera | Static image stack |

## Review resolutions (calls made by the designer)

These were raised during builder review and are settled here so no effect has
to guess:

- **Route transitions (#19, #23, #27)** are entrance-only. Next 16 App Router
  remounts `app/template.tsx` on navigation; intercepting outgoing links to
  play an exit would change how links work, which is out of scope. The existing
  generic `PageTransition` is replaced by one composed transition wrapper, not
  stacked with three overlays. Order: portal zoom as the base motion, curtain as
  a brief overlay, chromatic split on the incoming heading. Only one overlay
  timeline runs per navigation, so content is never covered or delayed.
- **Overlapping visuals get separate DOM layers.** One effect owns the base
  transform and the rest decorate sibling layers. Home studio image: #2 owns
  the image transform, #9 wraps it in a distortion layer, #6 is a glass
  overlay, #25 is a canvas overlay. Home CTA: #10 owns the background, #16 is
  a gradient layer, #19 is a heading treatment. Existing `TiltCard`,
  `SplitText`, and `ParallaxImage` keep their current behaviour; new effects
  layer beside them rather than replacing them.
- **R3F canvases (#5, #30) are desktop/fine-pointer only**, matching the
  existing hero scene gate. Touch and mobile get the static gradient/image
  fallback, which keeps phones smooth.
- **Decorative divider nodes are allowed** for #4 and #18. They are empty,
  `aria-hidden`, and add no content.
- **Crystal effects get distinct targets:** #1 on `base_one` in Home / About,
  #8 on `base_three` on the About page, #15 on a small decorative cluster that
  reuses all three existing crystal artwork files in Home / About, and #26 on
  `base_two` in Home / Why Us. No artwork is generated or invented.
- **Careers accordion (#24)** reveals only metadata that already exists —
  the position title, "Full-time", and the existing apply link. No new role
  descriptions or per-role copy.

## Scroll position on navigation

Every navigation to Home, About, Contact, Services, Platforms, or Careers
opens at the very top of the new page. Lenis keeps its own scroll position, so
Next's default restoration is not enough on its own. In `MotionProvider`, the
pathname-change effect will:

1. Check `window.location.hash`. If a hash is present, leave it to Next so
   in-page links such as `/services#ecommerce` still land on their section.
2. With reduced motion, call `window.scrollTo(0, 0)`.
3. Otherwise, call `lenis.scrollTo(0, { immediate: true, force: true })` via a
   ref, then `window.scrollTo(0, 0)` as a fallback, then `ScrollTrigger.refresh()`.

This runs before the entrance transition so the new page never appears partway
down or slides up from a stale offset.

## Cursor change

Delete the `.cursor-ring` and `.cursor-dot` elements from
`components/motion/CustomCursor.tsx`, remove the ring/dot CSS and the
`cursor: none` rules from `app/globals.css`, and keep the native cursor. The
magnetic behaviour on buttons stays; it no longer draws anything at the
pointer. The media-gallery image preview stays because it is a content preview,
not a pointer circle.

Shared infrastructure changes:

- MotionProvider exposes a mutable `scrollVelocity` ref (updated inside the
  Lenis scroll callback, never via React state) for effects 14 and 29.
- Add `components/effects/useEffectInView.ts` — one IntersectionObserver-based
  hook for enabling/disabling rAF loops and canvases.
- Add `components/effects/useScopedGsap.ts` — scoped `gsap.context()` plus
  cleanup, used by all ScrollTrigger effects.
- Keep R3F canvas count to one per page: hero scene on home, particle flow on
  services, spatial storytelling on about. Each uses `frameloop="never"` when
  out of view.

## Theme plan

- No hard-coded `#fff` or `#000` in new effects; use `var(--background)`,
  `var(--foreground)`, `var(--primary)`, `var(--accent)`, `var(--border)`, and
  `color-mix()`.
- Glass effects use a light-mode tint (`background` at 6–10% opacity, dark
  border) and a dark-mode tint via `color-mix` at 5–8% opacity with a light
  border, so text stays readable in both.
- Chromatic and chrome effects keep their saturation low so they do not read as
  neon in light mode.

## Verification

1. Read the Next 16 local docs required by `AGENTS.md`.
2. `npm run typecheck` and `npm run build`.
3. Start the production server and smoke-test all six routes plus every local
   image and the video; expect `200`.
4. Smoke-test `POST /api/contact`; expect `{"ok":true}`.
5. Audit rendered HTML for the absence of `cursor-ring` / `cursor-dot` and
   `cursor: none`.
6. Audit all new styles for hard-coded colours and ensure reduced-motion CSS
   overrides every effect.
7. Confirm no effect creates more than one WebGL canvas per page and that all
   canvas/rAF work is gated by in-view and reduced-motion checks.

## Left to the builder

- Exact component internals and easing values.
- Which existing wrapper element each effect attaches to, following the map
  above and preserving current DOM semantics where possible.
- Minor class names needed for the new effects.
