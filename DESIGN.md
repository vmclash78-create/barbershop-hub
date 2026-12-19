---
name: "Barbershop Hub — Barbearia Dark Premium"
description: "Graphite black, neon purple, photography-led services: the premium dark barbershop system."
colors:
  graphite-ground: "hsl(240 10% 4%)"
  graphite-band-light: "hsl(240 10% 5%)"
  card-graphite: "hsl(240 12% 8%)"
  popover-graphite: "hsl(240 12% 7%)"
  bone: "hsl(0 0% 96%)"
  bone-dim: "hsl(240 9% 74%)"
  muted-plate: "hsl(240 10% 14%)"
  secondary-plate: "hsl(240 12% 12%)"
  neon-purple: "hsl(265 85% 60%)"
  neon-purple-light: "hsl(265 85% 68%)"
  purple-halo: "hsl(265 85% 60% / 0.10)"
  on-primary: "hsl(0 0% 100%)"
  hairline-border: "hsl(265 15% 19%)"
  input-line: "hsl(240 12% 15%)"
  destructive-red: "hsl(350 80% 62%)"
  scrollbar-thumb: "hsl(265 20% 28%)"
typography:
  display:
    fontFamily: "Archivo Narrow, Archivo, sans-serif"
    fontSize: "5.5rem"
    fontWeight: 600
    lineHeight: 0.98
    letterSpacing: "0.01em"
  display-mobile:
    fontFamily: "Archivo Narrow, Archivo, sans-serif"
    fontSize: "2.9rem"
    fontWeight: 600
    lineHeight: 0.98
    letterSpacing: "0.01em"
  headline:
    fontFamily: "Archivo Narrow, Archivo, sans-serif"
    fontSize: "3.75rem"
    fontWeight: 500
    lineHeight: 1.02
    letterSpacing: "0.02em"
  title:
    fontFamily: "Archivo Narrow, Archivo, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 500
    lineHeight: 1.25
    letterSpacing: "0.03em"
  body:
    fontFamily: "Archivo, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: "0em"
  body-sm:
    fontFamily: "Archivo, sans-serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 1.625
    letterSpacing: "0em"
  label:
    fontFamily: "JetBrains Mono, monospace"
    fontSize: "0.6875rem"
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: "0.14em"
  nav:
    fontFamily: "Archivo, sans-serif"
    fontSize: "13px"
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: "0.18em"
rounded:
  sm: "4px"
  md: "6px"
  lg: "8px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "32px"
  2xl: "48px"
components:
  button-primary:
    backgroundColor: "{colors.neon-purple}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.sm}"
    padding: "8px 16px"
    height: "40px"
  button-primary-hover:
    backgroundColor: "hsl(265 85% 60% / 0.9)"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.sm}"
    padding: "8px 16px"
    height: "40px"
  button-hero:
    backgroundColor: "{colors.neon-purple}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.sm}"
    padding: "12px 40px"
    height: "56px"
  button-outline:
    backgroundColor: "transparent"
    textColor: "{colors.bone}"
    rounded: "{rounded.sm}"
    padding: "8px 16px"
    height: "40px"
  button-secondary:
    backgroundColor: "{colors.secondary-plate}"
    textColor: "{colors.bone}"
    rounded: "{rounded.sm}"
    padding: "8px 16px"
    height: "40px"
  button-destructive:
    backgroundColor: "{colors.destructive-red}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.sm}"
    padding: "8px 16px"
    height: "40px"
  input-field:
    backgroundColor: "{colors.graphite-ground}"
    textColor: "{colors.bone}"
    rounded: "{rounded.md}"
    padding: "8px 12px"
    height: "40px"
  plate-graphite:
    backgroundColor: "{colors.card-graphite}"
    textColor: "{colors.bone}"
    rounded: "{rounded.sm}"
    padding: "16px"
  status-pill:
    backgroundColor: "transparent"
    textColor: "{colors.bone}"
    rounded: "{rounded.sm}"
    padding: "4px 8px"
  price-chip:
    backgroundColor: "hsl(240 10% 4% / 0.7)"
    textColor: "{colors.bone}"
    padding: "6px 12px"
---

# Design System: Barbearia Dark Premium

## Overview

**Creative North Star: "Graphite & Neon Presence"**

A premium dark barbershop that sells presence and craft through photography: a full-bleed immersive photo hero, services as photo cards with price and duration, and one neon purple doing every accent job. The ground is graphite black (`#0B0B0F`), text is bone white, and neon purple (`#8B5CF6`) appears only as solid buttons, the PRESENÇA word in the hero headline, small rules, and price emphasis. Archivo Narrow carries condensed uppercase display ranked by size; Archivo carries body; JetBrains Mono is reserved for data. Flat charcoal plates carry everything that is not a photograph, and the system is nearly still — the only signature motion is a slow image zoom on card hover.

This world replaces, at the owner's explicit request, the superseded "Trilho Espectral" calibrated-rail system that previously occupied this file: the day rail, ruler ticks, and emission hairlines are retired and must not return on new surfaces. The owner pinned this direction in their own words: graphite black ground with neon purple accents, no rail or ruler graphics, an immersive barbershop visual with a strong headline, services as photo cards with R$ prices and duration, and a clean mobile-first layout. Like its predecessor, this is a white-label demo identity (`PRODUCT.md`): the BARBERSHOP name, prices, and content are demonstration data, and each client barbershop rebrands by swapping the single-source tokens in `src/index.css` (`:root` custom properties) and `tailwind.config.ts` — never by rebuilding components.

**Key Characteristics:**
- Graphite black ground (`#0B0B0F`) with subtle 3px banding and one faint purple radial; bone-white text
- Neon purple (`#8B5CF6`) is the single accent: solid CTAs, selected states, focus, small rules
- Photography leads: full-bleed hero and 4/3 service photo cards; flat graphite plates elsewhere
- Condensed Archivo Narrow display, Archivo body, JetBrains Mono only for prices, times, and figures
- Almost no motion by design: image hover scale only; no entrances required
- No rail or ruler graphics, no eyebrow headings, no gradient text, no glass or blur anywhere

## Colors

Graphite neutrals carry every surface; neon purple is rationed to calls to action and state. Frontmatter hex equivalents: graphite ground `#0B0B0F`, neon purple `#8B5CF6`.

### Primary
- **Neon Purple** (hsl(265 85% 60%)): The single accent. Solid fill for hero/CTA buttons, the selected date and time slot, the featured "Mais pedido" tag, focus ring, text selection, and the hero headline's PRESENÇA word (solid, never gradient text). White text sits on it. Hover is the same purple at 90%.
- **Neon Purple Light** (hsl(265 85% 68%)): The accent token (`--accent`), a lighter step of the same hue reserved for secondary emphasis; never a separate brand color.

### Neutral
- **Graphite Ground** (hsl(240 10% 4%)): Page background, overlaid with a subtle repeating banding (3px graphite band light at hsl(240 10% 5%) over the ground, fixed attachment) and one faint purple radial at top-right (`--purple-halo`, hsl(265 85% 60% / 0.10), 1100px × 520px). The halo is intentional atmosphere — the ground's only tint — not a gradient fill and not a glow on any component.
- **Card Graphite** (hsl(240 12% 8%)): Card and plate fill (`--card`), sidebar field.
- **Popover Graphite** (hsl(240 12% 7%)): Popover fill.
- **Secondary Plate** (hsl(240 12% 12%)): Secondary button fill, active admin sidebar row.
- **Muted Plate** (hsl(240 10% 14%)): Muted fills and the booking/login form input override.
- **Bone** (hsl(0 0% 96%)): Primary text — headings, values, prices.
- **Bone Dim** (hsl(240 9% 74%)): Secondary text (`--muted-foreground`) — descriptions, inactive nav, placeholders.
- **Hairline Border** (hsl(265 15% 19%)): The 1px rule on plates, rows, header, and section dividers.
- **Input Line** (hsl(240 12% 15%)): Base input border.
- **Destructive Red** (hsl(350 80% 62%)): Destructive button fill and the admin cancel hover tint.
- **Scrollbar Thumb** (hsl(265 20% 28%)): 10px scrollbar track in graphite ground; thumb at this purple-grey with 6px radius, brightening to primary at 80% on hover.

### Named Rules
**The Single Neon Rule.** Neon purple is the only accent hue in the system: solid CTAs, selected slot/date, focus, and small emphasis. Graphite and bone do everything else, and purple never appears as gradient text or a gradient brand fill (photographic legibility scrims excluded).

**The Intentional Halo Rule.** The faint purple radial (10% alpha) and the 3px graphite banding on the page ground are the system's only atmosphere. Keep them faint and fixed; never add glows, blurred blobs, or gradient washes to components.

## Typography

**Display Font:** Archivo Narrow (with Archivo, sans-serif fallback)
**Body Font:** Archivo (with sans-serif fallback)
**Label/Mono Font:** JetBrains Mono (with monospace fallback)

**Character:** One condensed grotesque ranks all display by size — sized steps, uppercase, tight tracking — while Archivo carries quiet prose. JetBrains Mono is the data voice: prices, times, durations, and figures, always tabular.

### Hierarchy
- **Display** (Archivo Narrow 600, 2.9rem on mobile → 4.5rem at `sm` → 5.5rem at `lg`, line-height 0.98, tracking 0.01em, uppercase): The hero headline "O CORTE QUE DEFINE SUA PRESENÇA" only, with PRESENÇA set solid in neon purple. (Frontmatter `display-mobile` records the 2.9rem mobile step; `display` records the 5.5rem `lg` step.)
- **Headline** (Archivo Narrow 500, 2.25rem–3.75rem, line-height 1.02, tracking 0.02em, uppercase): Inner-page H1s and section heads ("Serviços e preços.", "Serviços em destaque.") with a solid purple full stop.
- **Title** (Archivo Narrow 500, 1.5rem, tracking 0.03em, uppercase): Service names on photo cards and hairline rows. Base `h1–h6` in `src/index.css` is Archivo Narrow 500 at 0.04em tracking.
- **Body** (Archivo 400, 1rem base line-height 1.5; 15px relaxed step for service descriptions and intro lines; hero subtitle 1rem → 1.125rem at `sm`, capped `max-w-xl`, bone at 85%): Prose in bone-dim, short and operational.
- **Label** (JetBrains Mono 500, 11px, tracking 0.14em–0.18em, uppercase): Tracked data labels only — card duration line, KPI labels, pills, the hero hours line. Navigation is Archivo instead: the 13px nav step (500, tracking 0.18em, uppercase).

### Named Rules
**The Numerals-in-Mono Rule.** Every price, time, duration, date, and figure numeral is JetBrains Mono with `tabular-nums` — price chip `text-sm` semibold, card price `text-xl` semibold, slot times `text-sm`, KPI values `text-3xl` semibold. Tracked mono micro-labels attach to that data (pills, KPI labels, hours line) and never set prose or section eyebrows.

## Layout

Mobile-first, container-led. The Tailwind container is centred with 1rem padding and caps at 1400px (`2xl`). Spacing follows the default 4px Tailwind rhythm (4/8/16/24/32/48px steps in frontmatter `spacing`); sections pad `py-16`/`sm:py-24` on home and `py-12`/`sm:py-16` on inner pages, closed by 1px hairlines (`border-t`/`border-b` on the hairline border colour, or `.section-divider`). The hero (`HeroSection.tsx`) is a full-viewport (`min-h-svh`) photo field with content anchored bottom-left inside the container (`pb-12 pt-40`, `max-w-3xl`). Services grid stacks on mobile, then `md` three columns with 20px gaps (`gap-5`). `/agendar` content centres at `max-w-3xl`. The admin shell fixes a 256px (`w-64`) sidebar at `lg` with main content offset `lg:ml-64` and `p-4 lg:p-8`; KPI plates form a hairline grid (`gap-px` on border colour, 1 column → `sm` 2 → `lg` 4). Breakpoints are the Tailwind defaults — `sm` 640px, `md` 768px, `lg` 1024px, `xl` 1280px, `2xl` 1536px — with the container itself capped at 1400px.

## Elevation & Depth

Flat, opaque, and shadowless on signature surfaces. Depth is tonal only: graphite ground → card graphite plate → secondary/muted steps, separated by the 1px hairline border, plus photographic scrims where text sits on images. The legacy `.glass` utility survives only as a remapped flat plate (`bg-card` + 1px border — no blur, no translucency), and `.glow-purple`/`.glow-gold` are remapped to `box-shadow: none`. The sole state depth cue is the 2px neon-purple focus ring at 2px offset (`:focus-visible`), with purple caret colour on inputs. Unrestyled stock shadcn overlay primitives retain their library defaults; they are not part of the signature system and new surfaces must not imitate them.

### Named Rules
**The Flat Graphite Plate Rule.** Surfaces are flat graphite plates at rest: no drop shadows, glows, blur, or translucency on plates, buttons, cards, or pills. Legacy class and variant names (`.glass`, `.text-gradient-*`, `gold`/`glow` buttons) are flat remaps to purple and must not regain their original effects.

## Shapes

Gently curved, small-radius geometry under an 8px ceiling. The token `--radius: 0.5rem` (exposed as `lg`, 8px) derives `md` calc(-2px) = 6px and `sm` calc(-4px) = 4px. Buttons and plates sit at `sm` (4px); inputs at `md` (6px); service photo cards are square-edged (no radius utility) so the photograph carries the card. Borders are 1px hairlines everywhere. The scrollbar thumb is 6px-radius purple-grey on the graphite track. Scrim gradients exist only as photographic legibility veils (bottom/left on the hero, bottom-to-card on service photos) — never as brand fills. Selected booking state is a solid purple fill (slot, date, done step) or a primary border with a 10% purple tint (service plate, current step) — never a dashed outline.

### Named Rules
**The 8px Ceiling Rule.** Nothing exceeds the `--radius` 0.5rem (8px) token ceiling: buttons and plates at 4px (`sm`), inputs at 6px (`md`), photo cards square. No pill shapes, no heavy rounding.

## Components

### Buttons
Rectangular solid-purple actions. Base is `rounded-sm` (4px), 14px medium Archivo, `transition-colors` 200ms, focus-visible 2px purple ring at 2px offset, disabled at 50% opacity. Sizes: default `h-10 px-4`, `sm h-9 px-3` (at `md` radius), `lg h-12 px-8`, `xl h-14 px-10`, icon `h-10 w-10`.
- **Primary:** Solid neon purple, white text, hover purple at 90%. The `hero` variant sets Archivo Narrow 18px medium, tracking 0.12em, uppercase — this is the AGENDAR voice. `gold` and `glow` variant names are legacy aliases of the identical primary appearance.
- **Outline:** Transparent fill, bone text, 1px border `foreground/40` strengthening to full bone with a 5% bone wash on hover. On the hero photo it additionally sits on a 50% graphite wash.
- **Secondary / Glass / Ghost / Link:** Secondary is secondary-plate fill at 80% hover. The `glass` variant is a flat card plate with hairline border strengthening on hover — the name is legacy, the treatment opaque. Ghost is transparent with a muted hover wash; link is neon purple with underline offset on hover. Destructive is solid destructive red, white text, 90% hover.

### Photo Hero (signature)
`HeroSection.tsx`: a `min-h-svh` full-bleed barbershop photograph (`object-cover`, centred), darkened by two legibility scrims — bottom-up (`from-background` via 55% to 25%) and left-to-right (70% → 20% → transparent). Content sits bottom-left: the display headline with PRESENÇA solid purple, one subtitle line, then the CTA row — a full-width-on-mobile solid purple AGENDAR HORÁRIO (`hero`/`xl`, arrow icon) beside a hairline outline Ver serviços — and a mono hours/payment line (11px, tracking 0.18em, bone at 70%: "SEG—SÁB · 9H ÀS 18H · PIX · CARTÃO · NO LOCAL"). Nothing else competes in the fold; there is no rail, readout plate, or floating card.

### Service Photo Cards (signature)
`ServicesPreview.tsx` and featured services in `Servicos.tsx`: a bordered card-graphite article (hover border strengthens to primary at 60%). The photograph fills a 4/3 frame (`aspect-[4/3]`, `object-cover`); a bottom scrim (80px, card colour fading up) blends the photo into the card body. The price chip sits top-left over the photo: 1px bone-at-25% border on a 70% graphite wash, mono `text-sm` semibold tabular (`R$ 45`). On `/servicos` the Combo VIP also carries a solid-purple top-right tag (mono 11px bold, tracking 0.14em, uppercase). Body padding 20px (`sm:` 24px): display title (`text-2xl`, uppercase), 15px relaxed muted description (flex-1), then a mono duration line (`text-xs`, tracking 0.14em, muted) with a 16px purple clock icon, and a full-width hero Agendar button (`lg`) linking to `/agendar?servico=…`. Non-featured services on `/servicos` are hairline rows instead: title, 15px description, mono `text-xl` semibold price with mono duration under it, and an outline Agendar button (full-width on mobile).

### Cards / Containers
- **Corner Style:** 4px (`rounded-sm`) on form/panel plates; service photo cards square-edged.
- **Background:** Card graphite (hsl(240 12% 8%)) on the graphite ground; popover graphite for popovers; muted plate for form inputs.
- **Shadow Strategy:** None — see Elevation & Depth. The `.glass` utility is exactly this flat plate.
- **Border:** 1px hairline border (hsl(265 15% 19%)) on every plate.
- **Internal Padding:** 16px panels/calendar, 20px KPI cells and card bodies (24px at `sm`), 24px forms, 32px login.
- **KPI plate (admin):** Flat cell in the `gap-px` hairline grid: mono 11px tracked uppercase muted label led by a 2px × 14px tick, mono 30px semibold tabular value, mono 12px muted change line.

### Inputs / Fields
- **Style:** 40px high, 6px radius (`md`), 1px input-line border on graphite ground, 12px horizontal padding, bone text, bone-dim placeholder, 16px (14px at `md`). Shipped booking/login forms override the fill to muted plate with 40px left padding for a 20px muted leading icon; labels are 14px medium.
- **Focus:** 2px neon-purple ring at 2px offset; caret is purple.
- **Error / Disabled:** Disabled at 50% opacity; no error treatment is defined in the shipped system.

### Booking Controls (`/agendar`)
- **Stepper:** Four 40×40px cells in mono tabular numerals joined by 1px connectors (48px, 80px at `sm`). Done: solid purple with white check. Current: primary border and numeral on a 10% purple tint (`bg-primary/10`). The step-4 confirmation check sits in a plain primary-bordered box with the same 10% tint and no outline. Upcoming: card-graphite fill, hairline border, bone-dim numeral. Step captions (Serviço / Data-Hora / Dados / Confirmação) sit below in 12–14px muted Archivo.
- **Service selection:** Flat `.glass` plates (16px padding); selected = primary border on a 10% purple tint (`border-primary bg-primary/10`), unselected = hairline border brightening to bone-at-40% on hover. Price is mono `text-xl` semibold tabular.
- **Date & slots:** Selected day and selected time slot are solid purple with white text (slot time mono `text-sm`, bold when selected); unselected slots are card plates with hairline border brightening to primary-at-60% on hover, in a 4-column mobile / 6-column `sm` grid. Day numbers are mono `text-lg` semibold tabular.

### Navigation
Fixed hairline top bar: solid graphite field, 1px bottom border, no blur or translucency, 16px vertical padding in the centred container. The logo is a 24px purple scissors icon beside the wordmark in Archivo Narrow 24px medium at 0.28em tracking. Desktop links (13px Archivo medium, 0.18em tracking, uppercase, 32px gap) carry no tick marks: inactive is bone-dim, active is bone — colour only. The AGENDAR HORÁRIO hero button (`lg`) closes the row. Below `md`, links collapse into a hairline-topped card-graphite menu reusing the same colour-only active state at 14px, with a full-width hero CTA. The admin login mark is the same scissors in a bordered purple-tint box, and the admin sidebar logo is the same purple scissors icon beside the wordmark (20px, 0.24em tracking).

### Admin Pills & Actions
Square hairline tags: 1px border, 8px/4px padding, mono 11px uppercase at 0.1em tracking, bone text, led by a tiny 2px × 12px tick. Payment: single purple tick for Pago and Pendente, bone-at-40% tick for No local. Status: single bone tick for Confirmado, doubled purple tick (3px gap) for Pendente. The tick, not a fill colour, carries the state — and no pill is ever filled. Row actions are small bordered icon buttons: confirm tints purple on hover (border and icon), cancel tints destructive red on hover. The admin sidebar's active Agenda row is secondary-plate with a solid primary border and a purple calendar icon. Admin has no rail graphic anywhere (owner-ordered removal): the appointments table and KPI plates are the whole day view.

### Imagery & Provenance
Photography is the system's persuasion layer, so every shipping raster carries embedded provenance (JPEG COM credit via embed-prompt; embedded-provenance scan clean, 4/0):
- `hero-barbershop.jpg`: pre-existing repository asset behind the full-bleed hero, provenance embedded at ingest.
- `service-degrade.jpg`: Pexels, Rahib Hamidov (photo 18503633), free license — Corte Degradê card.
- `service-barba.jpg`: Pexels, Aarón Lares (photo 16553361, "Customer at Barber", hot-towel foam shave, w=1200), free license, provenance re-embedded — Barba com Toalha Quente card, shown at `object-[center_30%]` in both service previews.
- `service-combo.jpg`: Pexels, Gustavo Fring (photo 7447152), free license — Combo VIP card.

AI image generation was requested for these service photos but failed (empty balance); the Pexels substitution above is owner-disclosed. New photography must ship with embedded credit the same way, and demo imagery must never be presented as real shop photography.

### Motion
Almost none, by design. The only signature motion is the service photo hover: a 1.04 scale over 500ms (`group-hover:scale-[1.04]`, `transition-transform duration-500`). Button and control state changes crossfade colour over 200ms (`transition-colors`). No entrances are required for new surfaces; legacy Framer step transitions and the disabled `.animate-float`/`.animate-pulse-glow` utilities (`animation: none`) remain in code but carry no system requirement.

## Do's and Don'ts

### Do:
- **Do** lead with photography: full-bleed hero with bottom/left scrims and solid-purple PRESENÇA, service photo cards at 4/3 with price chip top-left, bottom scrim into the card, and a full-width Agendar button.
- **Do** make the primary action unmissable: solid neon purple hero buttons, full-width on mobile, white text, hover at 90%.
- **Do** set every price, time, duration, date, and figure in JetBrains Mono `tabular-nums` at the sizes in Typography; mono tracked labels attach only to that data.
- **Do** build plates as flat card graphite on the graphite ground with 1px hairline borders — 4px radius on buttons/plates, 6px on inputs, square photo cards, 8px token ceiling.
- **Do** keep the ground's banding and faint 10% purple radial as the only atmosphere; depth stays tonal (ground → card → secondary/muted) with the purple focus ring as the only state cue.
- **Do** select booking state by solid purple fill (slot, date, done step) and by primary border plus 10% purple tint (service plate, current step); admin state by bone text plus a tiny leading tick, never a filled pill.
- **Do** swap white-label identity through the single-source tokens (`--background`, `--primary`, `--accent`, `--border`, `--radius` in `src/index.css`, mapped in `tailwind.config.ts`) and keep demo names, prices, and content labelled as demonstration.
- **Do** ship every raster with embedded JPEG COM provenance credit and a clean provenance scan, as the four current photographs do.

### Don't:
- **Don't** add rail, ruler, or calibrated tick-chart graphics anywhere — the retired Trilho Espectral device. New surfaces go straight to headline, photograph, and plate.
- **Don't** add eyebrow/kicker headings above display headlines; shipped surfaces go straight to the H1/H2. Mono micro-labels belong on data (pills, KPI labels, hours line), not as section kickers.
- **Don't** use gradient text, gradient brand fills, glassmorphism, blur, glow shadows, or translucency on plates; legacy names (`.glass`, `.text-gradient-*`, `gold`/`glow` buttons, `--sodium`/`gold`/`purple` config aliases) are flat remaps to neon purple and must not regain their old effects.
- **Don't** convey admin payment/status by filled pills or large colour fields; state is bone text plus the tiny leading tick (doubled purple only for pending status).
- **Don't** round beyond the 8px token ceiling, pill-shape tags, or shadow plates.
- **Don't** present demo content (the BARBERSHOP name, prices, testimonials, contacts) as real business facts, invent new business data to fill the white-label shell, or ship photography without embedded provenance.
