---
name: "Barbershop Hub — Trilho Espectral"
description: "Calibrated day-rail system: charcoal continuum, bone legends, sodium emission hairlines."
world: "operate-c-emission-line-rail"
colors:
  charcoal-continuum: "hsl(240 4% 9%)"
  charcoal-band-light: "hsl(240 4% 10%)"
  charcoal-band-dark: "hsl(240 4% 8%)"
  ash-plate: "hsl(240 5% 13%)"
  ash-deep: "hsl(240 5% 11%)"
  ash-secondary: "hsl(240 5% 16%)"
  ash-muted: "hsl(240 5% 17%)"
  bone: "hsl(45 14% 88%)"
  bone-dim: "hsl(40 8% 72%)"
  hairline-border: "hsl(240 6% 24%)"
  input-line: "hsl(240 6% 21%)"
  sodium-589: "hsl(47 92% 54%)"
  sodium-on: "hsl(240 6% 9%)"
  destructive-red: "hsl(4 72% 58%)"
  violet-emission: "hsl(265 80% 72%)"
  indigo-emission: "hsl(230 65% 74%)"
  cyan-emission: "hsl(198 85% 62%)"
  green-emission: "hsl(140 60% 58%)"
  orange-emission: "hsl(32 90% 58%)"
  red-emission: "hsl(4 75% 62%)"
typography:
  display:
    fontFamily: "Archivo Narrow, Archivo, sans-serif"
    fontSize: "5.5rem"
    fontWeight: 500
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
    fontSize: "1.875rem"
    fontWeight: 500
    lineHeight: 1.1
    letterSpacing: "0.03em"
  body:
    fontFamily: "Archivo, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: "0em"
  label:
    fontFamily: "JetBrains Mono, monospace"
    fontSize: "0.6875rem"
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: "0.18em"
rounded:
  sm: "0px"
  md: "2px"
  lg: "4px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "32px"
  2xl: "48px"
components:
  button-primary:
    backgroundColor: "{colors.sodium-589}"
    textColor: "{colors.sodium-on}"
    rounded: "{rounded.sm}"
    padding: "8px 16px"
    height: "40px"
  button-primary-hover:
    backgroundColor: "hsl(47 92% 54% / 0.9)"
    textColor: "{colors.sodium-on}"
    rounded: "{rounded.sm}"
    padding: "8px 16px"
    height: "40px"
  button-hero:
    backgroundColor: "{colors.sodium-589}"
    textColor: "{colors.sodium-on}"
    rounded: "{rounded.sm}"
    padding: "12px 32px"
    height: "48px"
  button-outline:
    backgroundColor: "transparent"
    textColor: "{colors.bone}"
    rounded: "{rounded.sm}"
    padding: "8px 16px"
    height: "40px"
  button-ash-plate:
    backgroundColor: "{colors.ash-plate}"
    textColor: "{colors.bone}"
    rounded: "{rounded.sm}"
    padding: "8px 16px"
    height: "40px"
  button-secondary:
    backgroundColor: "{colors.ash-secondary}"
    textColor: "{colors.bone}"
    rounded: "{rounded.sm}"
    padding: "8px 16px"
    height: "40px"
  input-field:
    backgroundColor: "{colors.charcoal-continuum}"
    textColor: "{colors.bone}"
    rounded: "{rounded.md}"
    padding: "8px 12px"
    height: "40px"
  plate-ash:
    backgroundColor: "{colors.ash-plate}"
    textColor: "{colors.bone}"
    rounded: "{rounded.sm}"
    padding: "16px"
  status-pill:
    backgroundColor: "transparent"
    textColor: "{colors.bone}"
    rounded: "{rounded.sm}"
    padding: "4px 8px"
---

# Design System: Barbershop Hub — Trilho Espectral

## Overview

**Creative North Star: "The Calibrated Day Rail"**

The barbershop day is one calibrated rail, and every surface registers against it. Navigation, section headings, prices, time slots, appointments, and status all sit on the same 1px hairline logic: a tall tick is free or confirmed, a short grey tick is busy or waiting, and a doubled sodium tick is the chosen, next, or pending-live state. The ground is a procedural banded charcoal continuum (`src/index.css`, 3px light band / 3px dark band, fixed attachment), legends are warm bone on flat ash plates, and colour survives only as emission — sodium for the live line, other wavelengths as tiny 2–3px ticks. Nothing floats, nothing glows, and no surface depends on a photograph to mean anything; the rail itself is the hero and the proof that this is the shop's own system, not a WhatsApp queue.

Density is low and operational: wide hairline-ruled rows, one readout plate, generous section padding, and a single accent doing all the signalling. Public pages persuade on the same rail that `/agendar` and the admin dashboard operate on, so the client booking on a phone and the barber scanning the day between cuts read the identical instrument. The world was chosen explicitly against the category and the incumbent defaults: no centred photo hero with floating glass cards, no purple/gold gradients or glow blurs, no Bebas display face. This is demo/white-label status made visual: "BARBERSHOP", the slot grid, prices, testimonials, and contact data are a saleable demonstration identity, tokenised in `src/index.css` and `tailwind.config.ts` so each client barbershop rebrands by swapping tokens, name, and content — never by rebuilding components.

**Key Characteristics:**
- One horizontal rail (1px `foreground/30`) that every tick, heading, and slot registers on
- Charcoal continuum ground, bone ink, flat ash plates — tonal depth only, no shadows on signature surfaces
- Sodium 589 is the live/chosen signal; chosen is doubled, never hue alone
- Other wavelengths exist only as 2–3px ticks under a stable service→wavelength map
- Condensed grotesque ranked by tracking and ink; JetBrains Mono tabular numerals for all data
- Square hairline geometry: 0px signature radius under a 4px (0.25rem) token ceiling

## Colors

A near-black charcoal continuum and warm bone carry every surface; sodium emission is rationed to the live line, and the remaining wavelengths are instrument ticks, not fills.

### Primary
- **Sodium 589** (hsl(47 92% 54%)): The doubled live line. Solid sodium is reserved for the primary/hero CTA, the next/chosen/pending tick pair, focus ring, text selection, and active-nav tick. Text on sodium is charcoal (`sodium-on`, hsl(240 6% 9%)).

### Tertiary
Emission hairlines under a stable service→wavelength map, shipped on service listings (`Servicos.tsx`, `ServicesPreview.tsx`) as a 3px vertical tick at 70% opacity, 100% on hover. They are never plate fills, borders, or large text.
- **Cyan emission** (hsl(198 85% 62%)): Corte tick; also the "Agendamentos hoje" KPI tick.
- **Green emission** (hsl(140 60% 58%)): Barba tick; also paid/confirmed status tick.
- **Violet emission** (hsl(265 80% 72%)): Hidratação tick; also the "Clientes ativos" KPI tick.
- **Orange emission** (hsl(32 90% 58%)): Pigmentação tick.
- **Red emission** (hsl(4 75% 62%)): Infantil tick.
- **Indigo emission** (hsl(230 65% 74%)): Defined token (`--indigo` in `src/index.css`) with no shipped consumer yet; reserved, not assigned to any service.

### Neutral
- **Charcoal continuum** (hsl(240 4% 9%)): Page ground and header field, overlaid with the 3px/3px repeating banding of **Charcoal band light** (hsl(240 4% 10%)) and **Charcoal band dark** (hsl(240 4% 8%)).
- **Ash plate** (hsl(240 5% 13%)): Flat card/plate fill (`--card`, the remapped `.glass` utility, KPI cells, readout plate).
- **Ash deep** (hsl(240 5% 11%)): Popover and sidebar fields.
- **Ash secondary** (hsl(240 5% 16%)): Secondary buttons and the active sidebar row fill.
- **Ash muted** (hsl(240 5% 17%)): Muted fills, hover fields, and booking-form input override.
- **Bone** (hsl(45 14% 88%)): Primary legend ink — headings, values, free-tick colour at reduced opacity steps (`foreground/80`, `/70`, `/50`, `/30`).
- **Bone dim** (hsl(40 8% 72%)): Secondary ink (`--muted-foreground`) for descriptions, inactive nav, busy labels.
- **Hairline border** (hsl(240 6% 24%)): The 1px rule everything registers on — section dividers, plate borders, table rows, the KPI grid (`gap-px` over this colour).
- **Input line** (hsl(240 6% 21%)): Input border.
- **Destructive red** (hsl(4 72% 58%)): Destructive button fill only; distinct from the red emission tick above.

### Named Rules
**The Doubled Sodium Rule.** Chosen, next, or pending-live is two parallel sodium bars (3px hero/dashboard ticks, 2px slot/pill ticks) plus a dashed inner outline on bordered controls — never a fill or hue change alone. Single sodium is reserved for the solid CTA, focus, and the active tick.

**The Hairline-Only Colour Rule.** Non-sodium wavelengths appear only as 2–3px ticks (service rows, KPI plates, login mark, status pills). They never fill a plate, border a whole component, or set heading text.

## Typography

**Display Font:** Archivo Narrow (with Archivo, sans-serif fallback)
**Body Font:** Archivo (with sans-serif fallback)
**Label/Mono Font:** JetBrains Mono (with monospace fallback)

**Character:** One condensed grotesque does all display ranking — weight fixed at 500, hierarchy comes from size, uppercase, tracking, and ink. Archivo carries prose at a quieter weight, and JetBrains Mono is the instrument voice reserved exclusively for data: times, prices, values, dates, and tracked micro-labels.

### Hierarchy
- **Display** (Archivo Narrow 500, 2.8rem → 4.5rem at `sm` → 5.5rem at `lg`, line-height 0.98, tracking 0.01em, uppercase): The hero headline only ("O dia num trilho só."), with the sodium word set in `text-primary`, never gradient text.
- **Headline** (Archivo Narrow 500, 3rem–3.75rem, line-height 1.02, tracking 0.02em, uppercase): Inner-page H1s and major section heads ("Serviços e preços.", "Serviços, com etiqueta.").
- **Title** (Archivo Narrow 500, 1.875rem–3rem, tracking 0.03em, uppercase): Service names, card/step titles, admin page title. Base `h1–h6` in `src/index.css` is Archivo Narrow 500 at 0.04em tracking; components tighten it per above.
- **Body** (Archivo 400, 1rem base; 15px/relaxed for service descriptions, 1.125rem/relaxed capped at `max-w-xl` for the hero intro): Prose in bone-dim. Body copy stays short and operational.
- **Label** (JetBrains Mono 500, 11px, tracking 0.18em–0.24em, uppercase): Readout labels ("PRÓXIMO SLOT LIVRE"), KPI labels, rail legends, table pills (tracking 0.1em). Nav labels are Archivo instead: 13px medium, tracking 0.18em, uppercase.

### Named Rules
**The Numerals-in-Mono Rule.** Every price, time, value, and date numeral is JetBrains Mono with `tabular-nums` — readout 5xl semibold, KPI 3xl semibold, service prices 2xl semibold, slot times `text-xs`–`text-sm`. Display and body faces never carry data numerals.

## Layout

Mobile-first, container-led. The Tailwind container is centred with 1rem padding and caps at 1400px (`2xl`). Spacing follows the default 4px Tailwind rhythm (4/8/16/24/32/48px steps in frontmatter `spacing`); sections pad `py-16` on inner pages and `py-24` on the home page, always closed by a 1px hairline (`border-t border-border` or `.section-divider`). The hero is a 12-column grid at `lg` (8 columns headline, 4 columns readout plate) over a full-measure rail anchored in the bottom third; below `lg` the readout stacks under the headline. `/agendar` content centres at `max-w-3xl`. The admin shell fixes a 256px (`w-64`) hairline sidebar at `lg` with main content offset `lg:ml-64` and `p-4 lg:p-8`. KPI plates form a hairline grid (`gap-px` on border colour, 1 column → `sm` 2 → `lg` 4). Service rows grid `[tick_1fr_price_action]` at `sm` and stack on mobile. Responsive rail behaviour is structural: on mobile the hero rail hides alternate ticks (`hidden md:flex`) rather than shrinking labels, and the rail legend is `hidden md:flex`. Breakpoints are the Tailwind defaults — `sm` 640px, `md` 768px, `lg` 1024px, `xl` 1280px, `2xl` 1536px — with the container itself capped at 1400px.

## Elevation & Depth

Flat by default. There is no shadow vocabulary for signature surfaces: depth is tonal layering only — charcoal continuum ground, ash plate lifted one step, ash-deep/secondary steps beneath, with 1px hairline borders separating every plane. The legacy `.glass` utility name survives only as a remapped flat plate (`bg-card border border-border`, no blur, no translucency), and `.glow-purple`/`.glow-gold` are remapped to `box-shadow: none`. Focus depth is a 2px sodium ring with 2px offset (`:focus-visible`), a state outline rather than a shadow. Unrestyled stock shadcn overlay primitives (dialog, popover, toast, menus) still carry their library `shadow-md`/`shadow-lg`; those are not part of the signature system and new surfaces must not imitate them.

### Named Rules
**The Flat-By-Default Rule.** Surfaces are flat at rest: no drop shadows, glows, or blur on plates, buttons, rails, or pills. Depth comes from the charcoal→ash tonal steps and the 1px hairline, never from elevation.

## Shapes

Rectangular, hairline geometry. The token ceiling is `--radius: 0.25rem` (4px, exposed as `lg`); the derived scale is `md` calc(-2px) = 2px and `sm` calc(-4px) = 0px, and signature components live at `sm` — square buttons, plates, slot buttons, pills, and stepper cells with crisp corners. Inputs sit at `md` (2px). Borders are 1px everywhere; the rail itself is a 1px horizontal line. The recurring silhouette is the vertical tick: a 2–3px wide rectangle of varying height (logo cluster 8–20px, nav tick 8px inactive / 16px active, service tick 40px, hero free tick 56px, next tick 72px, busy tick 16px, KPI tick 14px, status tick 12px). Selection on bordered controls adds a 1px dashed inner outline at -5px offset — a registered inner line, never rounded.

### Named Rules
**The Tick Rule.** State is drawn, not coloured: height (tall/short), doubling (single/paired), and dash (solid/dashed inner outline) carry free, busy, chosen, and pending before any hue is consulted.

## Components

### Buttons
Hairline rectangles whose identity is a left-edge tick. Base is `rounded-sm` (0px), 14px medium Archivo, `transition-colors` 200ms, focus-visible 2px sodium ring at 2px offset, disabled at 50% opacity. Sizes: default `h-10 px-4`, `sm h-9`, `lg h-12 px-8`, `xl h-14 px-10`, icon `h-10 w-10`.
- **Primary / Hero:** Solid sodium fill, charcoal text, hover sodium at 90%. The `hero` variant sets Archivo Narrow 18px medium, tracking 0.12em, uppercase — this is the AGENDAR/RESERVAR voice. `gold` and `glow` variant names are legacy aliases of the identical primary appearance.
- **Outline:** Transparent fill, bone text, 1px border `foreground/40` strengthening to full bone with a 5% bone wash on hover, plus a full-height 3px sodium bar flush at the left edge (`before:` pseudo-element).
- **Ash plate (`glass` variant):** Flat ash-plate fill, 1px hairline border strengthening on hover, same 3px sodium left-edge tick. The variant name is legacy; the treatment is opaque flat, never glassmorphic.
- **Secondary / Ghost / Link:** Ash-secondary fill with 80% hover; ghost transparent with muted hover wash; link sodium with underline offset on hover.

### Day Rail (signature)
The system's instrument and its recurring proof object. A 1px line (`foreground/30`) spans the measure; ticks rise from it, bottom-aligned, each labelled underneath in mono `tabular-nums`. **Free:** single 2px tick, 56px high (hero) / full slot height (booking), bone at 80%. **Busy:** single 2px tick, 16px high, bone at 30%, label dimmed to 70%. **Next / chosen / pending:** doubled 3px sodium bars (5px gap on the hero, 4px on the admin rail), 72px high on the hero, label bold sodium. The admin variant compresses the same grammar into an 80px rail (09:00–17:00): bone tick = confirmed, doubled sodium = pending, with the legend "duplo sódio = pendente" set in mono. Landing motion is `.rail-land`: `scaleY` from 0 anchored at bottom over 0.7s on `cubic-bezier(0.22, 1, 0.36, 1)`, staggered 70ms per tick on the hero; `@media (prefers-reduced-motion: reduce)` disables it entirely.

### Slot buttons (booking)
Time slots are small tick instruments, not chips: bordered cells (`bg-background`, 8px horizontal / 12px vertical padding) in a 4-column mobile / 6-column `sm` grid. Each carries a 20px tick row — single 2px bone tick at 50% (brightening to 80% on group hover) unselected, doubled 2px sodium ticks when selected — over a mono 14px tabular time (bold sodium when selected). Selection is completed by the sodium border plus 1px dashed inner outline at -5px offset; `aria-pressed` mirrors state.

### Stepper
Four 40×40px square cells in mono tabular numerals joined by 1px connectors (48px, 80px at `sm`). Done: solid sodium fill, charcoal check. Current: transparent, sodium border and numeral, dashed inner outline at -5px. Upcoming: ash-plate fill, hairline border, bone-dim numeral. Step captions (Serviço / Data-Hora / Dados / Confirmação) sit below in 12–14px muted Archivo.

### Cards / Containers
- **Corner Style:** Square (0px, `rounded-sm`) on all signature plates.
- **Background:** Ash plate (hsl(240 5% 13%)) on the charcoal continuum; ash-deep for popover/sidebar planes.
- **Shadow Strategy:** None — see Elevation & Depth.
- **Border:** 1px hairline border (hsl(240 6% 24%)) on every plate; the `.glass` utility is exactly this flat plate.
- **Internal Padding:** 16px standard, 20px KPI cells, 24px readout/forms, 32px login.
- **KPI plate:** Mono 11px tracked label preceded by a 2px × 14px wavelength tick, mono 30px semibold tabular value, mono 12px muted change line. Plates butt into a `gap-px` hairline grid so the border itself draws the table.
- **Readout plate (hero):** Ash plate, 24px padding; mono label ("PRÓXIMO SLOT LIVRE"), mono 48px semibold time with the colon in sodium, 14px muted context line, and a hairline-topped mono footer ("GRADE DE DEMONSTRAÇÃO") that marks the grid as demo content.

### Inputs / Fields
- **Style:** 40px high, 2px radius, 1px input-line border on charcoal (booking form overrides to ash-muted fill), 12px horizontal padding, bone text, bone-dim placeholder, 16px (14px at `md`).
- **Focus:** 2px sodium ring at 2px offset; caret is sodium (`caret-color` on input/textarea/select).
- **Error / Disabled:** Disabled at 50% opacity; no error treatment is defined in the shipped system.

### Navigation
Fixed hairline top bar: solid charcoal field, 1px bottom border, no blur or translucency, 16px vertical padding in the centred container. The logo is the system in miniature — five rising ticks (2px/8px bone-40, 2px/14px bone-70, 3px/20px sodium, 3px/20px sodium-60, 2px/12px bone-50) beside the wordmark in Archivo Narrow 24px medium at 0.28em tracking. Desktop links (13px Archivo medium, 0.18em tracking, uppercase, 32px gap) each carry a leading tick: 2px × 8px bone-25 with bone-dim text at rest, growing to 2px × 16px sodium with bone text when active. The AGENDAR HORÁRIO hero button closes the row at `lg`. Below `md`, links collapse into a hairline-topped ash-panel menu reusing the same tick/active grammar, with a full-width hero CTA. The admin sidebar reuses the grammar vertically: active row is ash-secondary with sodium icon and dashed inner outline.

### Status Pills
Square (0px) bordered tags: 1px hairline border, 8px/4px padding, mono 11px uppercase at 0.1em tracking, bone text, led by a 2px × 12px tick. Paid/confirmed = single green tick; payment pending = single sodium tick; status pending = doubled sodium tick (3px gap); pay-on-site = bone-40 tick. The tick, not a fill colour, carries the state. Service rows use the same grammar at larger scale: 3px × 40px wavelength tick, Archivo Narrow 30px uppercase title, mono 24px semibold price, mono 12px tracked duration, and an outlined sodium "MAIS PEDIDO" tag (mono 10px bold, 0.18em tracking) on the combo — never a filled badge.

### Motion
Rail landing is the signature motion (above): 0.7s `cubic-bezier(0.22, 1, 0.36, 1)` `scaleY` from bottom, 70ms stagger, disabled under `prefers-reduced-motion`. Supporting entrances are restrained fades/slides at 0.5s ease-out (`slide-up`, Framer `opacity/y/x` entrances on step changes), button state changes transition colours over 200ms, and hairline ticks crossfade via `transition-all`/`transition-colors`/`transition-opacity`. `.animate-float` and `.animate-pulse-glow` are disabled (`animation: none`) legacy utilities.

## Do's and Don'ts

### Do:
- **Do** register every heading, row, slot, and nav item on the 1px hairline/rail grammar — a border-t row or a tick rising from the line, never a floating card.
- **Do** mark chosen, next, or pending with doubled sodium (plus the dashed inner outline on bordered controls); single sodium is for the solid CTA, focus ring, and active tick only.
- **Do** set every price, time, value, and date in JetBrains Mono `tabular-nums` at the sizes in Typography.
- **Do** build plates as flat ash on charcoal with 1px hairline borders and square (0px) corners; inputs may use 2px.
- **Do** use the stable service→wavelength map (Corte cyan, Barba green, Combo sodium, Hidratação violet, Pigmentação orange, Infantil red) as 2–3px ticks only.
- **Do** swap white-label identity through the tokens in `src/index.css` / `tailwind.config.ts` (name, charcoal/bone/sodium values, emission map) and keep demo grids labelled as demonstration.
- **Do** land rail ticks with `.rail-land` (0.7s `cubic-bezier(0.22, 1, 0.36, 1)`, bottom-anchored, reduced-motion guarded).

### Don't:
- **Don't** add eyebrow/kicker headings above display headlines; shipped surfaces go straight to the H1/H2. Mono micro-labels belong on plates, readouts, and legends as data labels, not as section kickers.
- **Don't** use gradient text, gradient fills (except the charcoal banding ground), glow shadows, or glassmorphism/blur; legacy class and variant names (`.glass`, `.text-gradient-*`, `gold`/`glow` buttons) are flat remaps and must not regain their effects.
- **Don't** use purple/gold brand gradients, glow blurs, or Bebas-style display faces — the retired incumbent identity, explicitly an anti-reference.
- **Don't** convey selection by fill or hue alone, and don't fill plates or pills with emission wavelengths; state is height, doubling, and dash on a tick.
- **Don't** round signature components beyond the 4px token ceiling, pill-shape tags, or shadow plates.
- **Don't** present demo content (slot grids, testimonials, contacts, the provisional BARBERSHOP name) as real business facts, and don't invent new business data to fill the white-label shell.
