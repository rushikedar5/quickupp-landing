---
name: Quickupp Softech
description: Healthcare growth agency landing system in forest green and lime on a light grey ground.
colors:
  forest: "#1e3d33"
  forest-deep: "#162e27"
  forest-2: "#29493e"
  forest-line: "#3a5a4f"
  forest-ink: "#b9c9c1"
  lime: "#c5f21d"
  lime-deep: "#a9d40c"
  ground: "#f3f4f1"
  white: "#ffffff"
  carbon: "#15201b"
  carbon-2: "#56615b"
  carbon-3: "#646d68"
  rule: "#e1e4df"
  danger: "#b42318"
typography:
  display:
    fontFamily: "Manrope Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2.5rem, 5vw, 3.75rem)"
    fontWeight: 700
    lineHeight: 1.06
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "Manrope Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2rem, 4vw, 2.875rem)"
    fontWeight: 600
    lineHeight: 1.1
    letterSpacing: "-0.025em"
  stat:
    fontFamily: "Manrope Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2.75rem, 4vw, 3.25rem)"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "-0.04em"
    fontFeature: "\"tnum\", \"lnum\""
  title:
    fontFamily: "Manrope Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 700
    lineHeight: 1.375
    letterSpacing: "-0.02em"
  lead:
    fontFamily: "Manrope Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.625
  body:
    fontFamily: "Manrope Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.625
  label:
    fontFamily: "Manrope Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 600
    lineHeight: 1.25
  caption:
    fontFamily: "Manrope Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 400
    lineHeight: 1.5
rounded:
  field: "12px"
  tile-sm: "16px"
  tile: "22px"
  corner-lg: "56px"
  pill: "9999px"
spacing:
  gutter-mobile: "20px"
  gutter: "32px"
  container: "76rem"
  tile-pad: "28px"
  section-y: "80px"
  section-y-md: "112px"
  band-y: "96px"
  band-y-md: "128px"
components:
  button-primary:
    backgroundColor: "{colors.forest}"
    textColor: "{colors.white}"
    rounded: "{rounded.pill}"
    padding: "14px 24px"
    typography: "{typography.label}"
  button-primary-hover:
    backgroundColor: "{colors.forest-deep}"
  button-on-dark:
    backgroundColor: "{colors.lime}"
    textColor: "{colors.forest-deep}"
    rounded: "{rounded.pill}"
    padding: "14px 24px"
    typography: "{typography.label}"
  button-on-dark-hover:
    backgroundColor: "{colors.lime-deep}"
  button-secondary:
    backgroundColor: "{colors.white}"
    textColor: "{colors.carbon}"
    rounded: "{rounded.pill}"
    padding: "14px 24px"
    typography: "{typography.label}"
  input-field:
    backgroundColor: "{colors.white}"
    textColor: "{colors.carbon}"
    rounded: "{rounded.field}"
    padding: "12px 16px"
  tile-white:
    backgroundColor: "{colors.white}"
    textColor: "{colors.carbon}"
    rounded: "{rounded.tile}"
    padding: "{spacing.tile-pad}"
  tile-forest-raised:
    backgroundColor: "{colors.forest-2}"
    textColor: "{colors.white}"
    rounded: "{rounded.tile}"
    padding: "{spacing.tile-pad}"
  tile-lime-lead:
    backgroundColor: "{colors.lime}"
    textColor: "{colors.forest-deep}"
    rounded: "{rounded.tile}"
    padding: "{spacing.tile-pad}"
---

# Design System: Quickupp Softech

## Overview

**Creative North Star: "The Green Room Ledger"**

A confident agency system in deep forest and electric lime, set on a pale grey ground, that sells a healthcare mechanism rather than a mood. The page alternates white and ground sections with full-bleed forest bands; lime is the single electric note that marks the next action, the leading item, or the proof. Type is one family, Manrope, set bold and tight at display sizes and calm and roomy in running text, so the voice is sure of itself without shouting.

Density is moderate: generous section padding, rounded tiles with one oversized corner, hairline rules between list rows. Proof is shown through clearly labelled example artifacts (a search ad, an enquiry register). Real photography (Unsplash License, listed with credits in `src/content/photos.js`) places the page in hospitals and clinics: a large consultation photo in the dark forest hero with two floating example cards (enquiry in on a forest-2 card, booking made on white), one photo per speciality, a consultation in Why us. Hospital interiors also sit, tinted into the forest colour at 16 to 24% opacity, behind the forest bands; the hero carries the corridor photo at 60%, softly blurred and darkened behind the copy. Photos sit in rounded tiles that keep the one-oversized-corner signature, served through `next/image` with blur placeholders. The system's recurring signatures are the pill button with an arrow, the two-dot pip marker, the circular audit badge, the services ticker, and the hatched edge strips on forest bands.

The world was pinned by a user-supplied agency reference (forest + lime, pill buttons, rounded tiles, circular badge, ticker, stats row with two-dot dividers, forest services band with one lime card). Future surfaces follow that reference.

**Key Characteristics:**
- Forest + lime on white and ground; lime used as a scarce accent, never as a text color on light surfaces.
- One typeface (Manrope Variable), bold and negatively tracked for display, regular at 1.625 line-height for reading.
- Rounded tiles (22px) with one larger corner on feature tiles; pills for every action.
- Flat surfaces; depth comes from tonal stepping (forest, forest-2) not shadows.
- Hand-drawn inline SVG for every mark: icons, pips, badge, logo, status marks.

## Colors

A two-hue world: a deep evergreen family carries structure and authority, one acid lime carries action and emphasis, and green-tinted greys carry everything else.

### Primary
- **Evergreen Forest** (forest): the brand surface. Full-bleed bands (services, audit form, ticker), the primary button, feature tiles, open FAQ items, the audit badge body, and focus outlines on light surfaces.
- **Deep Forest** (forest-deep): hover state of the primary button, footer ground, and the text color on lime surfaces.
- **Raised Forest** (forest-2): tiles sitting on a forest band (service cards, the audit offer panel).
- **Forest Hairline** (forest-line): dividers inside forest surfaces.
- **Sage Mist** (forest-ink): secondary text on forest surfaces (leads, card copy, FAQ answers).

### Secondary
- **Electric Lime** (lime): the action and emphasis accent. On-dark buttons, the lead service card, the final CTA panel, the hero headline emphasis, icon chips and ticker asterisks on forest, the badge center, text selection, focus outlines on forest.
- **Pressed Lime** (lime-deep): hover state of lime buttons and the audit tab.

### Neutral
- **Deep Forest** also grounds the hero band, the header while it sits over the hero, and the admin sidebar.
- **Pale Ground** (ground): alternating section ground and the admin work area; small tile fill on white (FAQ items, cross chips).
- **White** (white): default page surface and tiles on ground.
- **Carbon** (carbon): primary text, headings.
- **Slate Leaf** (carbon-2): secondary text, section leads, nav links at rest.
- **Moss Grey** (carbon-3): muted captions, example labels, timestamps.
- **Rule** (rule): hairlines inside white tiles. Elsewhere hairlines are carbon at 10-15% opacity.
- **Clinical Red** (danger): field errors and the form error notice only.

### Named Rules
**The One Lime Rule.** Lime marks at most one featured item per group (the first service card, one mosaic tile, the final CTA panel). When everything is lime, nothing is the next step.

**The Lime Is Never Ink Rule.** Lime appears as a fill or as text on forest only. On white or ground it carries a forest-deep label; it is never body text or a link color on light surfaces.

**The Surface-Aware Accent Rule.** Every accent declares the surface it sits on: focus outlines switch from forest to lime inside forest bands, pips switch tone (light, forest, lime) so neither dot disappears.

## Typography

**Display Font:** Manrope Variable (with ui-sans-serif, system-ui)
**Body Font:** Manrope Variable (same family)

**Character:** A single geometric-humanist grotesk carrying all roles; hierarchy comes from weight and tracking, not from a second face. Display is bold and tightly tracked, reading text is open and calm.

### Hierarchy
- **Display** (700, 2.5rem to 3.75rem, 1.06, -0.035em): the hero headline and the final CTA headline only.
- **Headline** (600, 2rem to 2.875rem, 1.1, -0.025em): every section title, balanced.
- **Stat** (700, 2.75rem to 3.25rem, 1, -0.04em, tabular lining numerals): trust stats.
- **Title** (700, 1.25rem, 1.375, -0.02em): card, step, and list item titles; range 1.125 to 1.5rem with the same tracking. Large list items (specialities, ticker) go to 1.375 to 1.75rem.
- **Lead** (400, 1.0625rem, 1.625): section leads, max width about 36rem.
- **Body** (400, 1rem, 1.625): card and answer copy.
- **Label** (600, 0.9375rem): buttons, nav, form labels (0.875rem), inline proof lines.
- **Caption** (400, 0.6875 to 0.8125rem): example labels, timestamps.

### Named Rules
**The Tight Display Rule.** Anything 1.125rem and up is tracked negative (-0.01em to -0.04em, tighter as it grows). Running text is never tracked.

**The Tabular Figures Rule.** Phone numbers, stats, times, step numbers and budgets use tabular lining numerals.

**The No Uppercase Rule.** No uppercase labels or letterspaced kickers. The only uppercase text is the badge ring, set along a circular path.

## Layout

A centered container of 76rem with 20px gutters on phones and 32px from small screens up. Sections stack vertically and alternate white and ground, punctuated by forest bands. Light sections pad 80px vertically (112px from md); forest bands pad 96px (128px from md) to leave room for their hatched edge strips.

Recurring compositions: an asymmetric two-column split (about 0.85fr / 1.15fr, gap 64 to 80px) where the left column holds the title and goes sticky at top 112px on large screens; card grids at 3 columns (lg) and 2 (sm) with 12 to 16px gaps; hairline-ruled lists bordered top and bottom by carbon at 12%. Content is mobile-first: below lg the header collapses to the logo plus a round three-line menu button that drops a panel with the section links, the audit action and the phone number. Anchor scrolling uses a 5.5rem scroll padding for the sticky header.

## Elevation & Depth

Flat by default. Depth is carried by tonal stepping: ground under white tiles, forest-2 tiles on forest bands, forest-deep for the footer. The header is translucent (95%) with a backdrop blur and a hairline bottom border: forest-deep with white text while it overlaps the hero, white with carbon text once the hero scrolls away and on pages without a hero.

### Shadow Vocabulary
- **Specimen lift** (`box-shadow: 0 1px 2px rgb(21 32 27 / 0.06), 0 16px 32px -20px rgb(21 32 27 / 0.25)`): only on white tiles that depict an illustrative example artifact (the search ad, the enquiry register), lifting them off the ground like a document on a desk.
- **Focus halo** (`box-shadow: 0 0 0 3px rgb(197 242 29 / 0.45)`): form fields on focus, paired with a forest border.

### Named Rules
**The Flat Tile Rule.** Cards and tiles sit flat on a contrasting tone. A shadow means "this is an example document", never "this is important".

## Shapes

Soft but decisive. Tiles round at 22px; small repeated tiles (problem rows, client categories, logo slots) at 16px; form fields at 12px. Feature tiles break symmetry with one oversized corner (56 to 96px) on a single side, pointing the eye toward the content or the gutter. Every action, chip, icon holder, status mark and marker is a full pill or circle. Forest bands carry 28px strips of 45-degree white hatching (7% opacity) on their top and bottom edges. Placeholder slots use a dashed carbon border at 20%.

**The One Big Corner Rule.** A feature tile may enlarge exactly one corner; the other three stay at the tile radius.

## Components

### Buttons
Confident pills with a trailing arrow that nudges right on hover.
- **Shape:** full pill (9999px), 14px by 20 to 24px, gap 10px between label and 16px arrow.
- **Primary:** forest fill, white label; hover forest-deep. The default action on white and ground.
- **On dark:** lime fill, forest-deep label; hover lime-deep. The action inside forest or on forest panels.
- **Secondary:** white fill, carbon label, 1px carbon border at 25%; hover full carbon border. On forest it appears borderless as a white pill.
- **Ghost light:** transparent with a 1px white border at 30%, for forest surfaces.
- **Text link alternative:** a 600-weight label underlined at carbon 40%, darkening on hover; used beside a primary button rather than a second pill.
- **Focus:** 2px outline at 3px offset, forest on light surfaces, lime inside forest. Transitions 150ms ease-out on color only.

### Cards / Containers
- **Corner Style:** 22px, one oversized corner on feature tiles.
- **Background:** white on ground, forest-2 on forest, lime for the single lead item, forest for a statement panel on ground.
- **Shadow Strategy:** flat (see Elevation).
- **Internal Padding:** 28px (20 to 24px on phones, up to 40px for the form panel).
- **Icon chip:** 44px forest circle with a lime 20px stroke icon at the top of service cards.

### Inputs / Fields
- **Style:** white, 1px carbon border at 20%, 12px radius, 12px by 16px, 16px text; label 0.875rem semibold above with an asterisk.
- **Focus:** border turns forest plus a 3px lime halo.
- **Error:** border and message in danger; form-level notice in a pale red panel.
- **Radio options:** 20px circles, carbon at 30% border, filling forest with a lime tick when checked.

### Navigation
- **Header:** sticky, 72px, adaptive (see Elevation). Over the hero: white logo text, nav links in forest-ink with a lime current-section underline, a white pill CTA. Light state: carbon-2 links with a forest underline, a forest pill CTA. Mobile (below lg): round bordered three-line button that folds into a cross; the dropdown panel follows the header's tone.

### Admin
The signed-in admin lives in the same world. A forest-deep sidebar (18rem, collapsible to 5.5rem icons; the choice persists and is restored before paint) with the logo and a panel-icon toggle on top, grouped nav items as icon chips (lime chip and forest-2 row when current), and View website / Sign out at the foot over a hatch strip. Below lg a forest-deep top bar with the same three-line menu pattern as the website. The work area is ground with white tiles: stats (the first tile forest with one big corner), a pill filter bar with counts, the leads table from lg (cards below, two across on tablets), status as tinted pills, and the content editor with counters, inline errors and a sticky save bar. Sign-in is a white card on forest-deep.

### Pips (signature)
The two-dot marker: a 16px disc followed by two half-discs (30 by 16px). Used as a bullet for reasons and assurances, as the centered divider between trust stats, and as a hover reveal on list rows. Tones: lime + forest on light, lime + white on forest, forest + white on lime.

### Audit Badge (signature)
A scalloped forest seal (104 to 148px) with "FREE GROWTH AUDIT" running round a dotted ring and a lime center disc holding a forest arrow; links to the audit form. The ring turns 120 degrees over 900ms (expo-out) on hover or focus. Placed in gutters and on CTA panels, overlapping a tile edge.

### Ticker (signature)
A forest band of service names at 1.375 to 1.75rem semibold separated by lime asterisk marks, scrolling left over 48s, pausing on hover, static under reduced motion, hidden from assistive tech.

### FAQ Accordion
Native details elements as 18px-rounded ground tiles; the open item inverts to forest with a lime minus chip, closed items show a white plus chip.

### Step Track
Numbered steps on a 3px forest track; each node is a 36px circle with a 3px lime ring, white with forest numerals, the final node filled forest with lime numerals.

## Do's and Don'ts

### Do:
- **Do** alternate white and ground sections and reserve forest for full bands, statement panels and the open state.
- **Do** give every forest band its hatched top and bottom edge strip.
- **Do** end each section group with a pill action pointing to the audit form.
- **Do** label any illustrative artifact as "Example" in a caption and keep it free of real-looking clinic names or result figures.
- **Do** draw icons and marks as inline stroke SVG at 1.6 to 2px stroke, inheriting currentColor.
- **Do** honor reduced motion: the ticker stops, transitions collapse.

### Don't:
- **Don't** use lime as text on white or ground, or as a link color.
- **Don't** feature more than one lime item in a card group.
- **Don't** add a second typeface; hierarchy comes from Manrope weight and tracking.
- **Don't** put drop shadows on ordinary cards or buttons; shadows belong to example artifacts and the focus halo.
- **Don't** add uppercase kickers or eyebrow labels above section titles.
- **Don't** use square or slightly rounded buttons; every action is a pill.
- **Don't** use photos with visible hospital names, logos or signage, or posed thumbs-up and gallery-style stock shots. Prefer clinical settings and consultations that read as ordinary care.
