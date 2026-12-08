---
name: Hexatrek Météo
description: La météo jour par jour le long de l'Hexatrek, là où tu seras, lue comme un dictionnaire.
colors:
  soleil: "#fbea5a"
  soleil-pale: "#fdf6c4"
  papier: "#fefefe"
  encre: "#161616"
  encre-2: "#4a4843"
  filet: "#e6e3da"
  bleu: "#1c55c4"
  bleu-pale: "#e3ebfb"
  sur-bleu-2: "#dbe5fa"
  rouge: "#d12a22"
  tente-fond: "#161616"
  tente-carte: "#201f1c"
  tente-soleil-pale: "#2a2714"
  tente-encre: "#f3f1ea"
  tente-encre-2: "#bdbab1"
  tente-filet: "#3a3935"
  tente-bleu: "#1d4291"
  tente-bleu-texte: "#9cbcf5"
  tente-rouge: "#e0473f"
  pied-fond: "#0d0d0d"
typography:
  display:
    fontFamily: "Caprasimo, Cooper Black, Georgia, serif"
    fontSize: "clamp(2rem, 9vw, 2.75rem)"
    fontWeight: 400
    lineHeight: 1.05
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "Caprasimo, Cooper Black, Georgia, serif"
    fontSize: "1.75rem"
    fontWeight: 400
    lineHeight: 1.05
    letterSpacing: "-0.01em"
  headword:
    fontFamily: "Caprasimo, Cooper Black, Georgia, serif"
    fontSize: "1.5rem"
    fontWeight: 400
    lineHeight: 1
  title:
    fontFamily: "Caprasimo, Cooper Black, Georgia, serif"
    fontSize: "clamp(1.125rem, 4.9vw, 1.3125rem)"
    fontWeight: 400
    lineHeight: 1.1
  numeral:
    fontFamily: "Caprasimo, Cooper Black, Georgia, serif"
    fontSize: "2rem"
    fontWeight: 400
    lineHeight: 1
  body:
    fontFamily: "Lexend, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.5
    fontFeature: "tnum"
  label:
    fontFamily: "Lexend, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 600
    lineHeight: 1.3
  pronunciation:
    fontFamily: "Lexend, system-ui, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 400
    letterSpacing: "0.01em"
rounded:
  tag: "0.35rem"
  field: "0.5rem"
  card: "0.7rem"
  sheet: "0.9rem"
  pill: "50%"
spacing:
  xs: "6px"
  sm: "12px"
  md: "16px"
  lg: "24px"
  xl: "36px"
  xxl: "48px"
components:
  button-primary:
    backgroundColor: "{colors.encre}"
    textColor: "{colors.papier}"
    typography: "{typography.label}"
    rounded: "{rounded.card}"
    padding: "0 22px"
    height: "52px"
  button-secondary:
    backgroundColor: "{colors.soleil-pale}"
    textColor: "{colors.encre}"
    rounded: "{rounded.card}"
    padding: "0 22px"
    height: "52px"
  button-small:
    backgroundColor: "{colors.soleil}"
    textColor: "{colors.encre}"
    rounded: "{rounded.card}"
    padding: "0 16px"
    height: "44px"
  input:
    backgroundColor: "{colors.papier}"
    textColor: "{colors.encre}"
    rounded: "{rounded.field}"
    padding: "0 12px"
    height: "50px"
  card-entry:
    backgroundColor: "{colors.papier}"
    textColor: "{colors.encre}"
    rounded: "{rounded.card}"
    padding: "14px 12px"
  panel-jour:
    backgroundColor: "{colors.soleil-pale}"
    textColor: "{colors.encre}"
    padding: "14px 12px"
  panel-nuit:
    backgroundColor: "{colors.bleu}"
    textColor: "{colors.papier}"
    padding: "14px 12px"
  chip-alerte-moyen:
    backgroundColor: "{colors.soleil-pale}"
    textColor: "{colors.encre}"
    rounded: "{rounded.tag}"
    padding: "3px 8px 3px 6px"
  chip-alerte-fort:
    backgroundColor: "{colors.rouge}"
    textColor: "{colors.papier}"
    rounded: "{rounded.tag}"
    padding: "3px 8px 3px 6px"
  tag-map:
    backgroundColor: "{colors.papier}"
    textColor: "{colors.encre}"
    rounded: "{rounded.tag}"
    padding: "0.4em 0.55em"
  tag-map-selected:
    backgroundColor: "{colors.encre}"
    textColor: "{colors.papier}"
    rounded: "{rounded.tag}"
  bottom-bar:
    backgroundColor: "{colors.encre}"
    textColor: "{colors.papier}"
    rounded: "{rounded.sheet}"
    padding: "10px 16px"
---

# Design System: Hexatrek Météo

## Overview

**Creative North Star: "The Sunlit Trail Dictionary"**

A walker's notebook printed on white paper under a sun-yellow masthead, where every day of the trail is a dictionary entry: the date is the headword, the kilometre span is its /pronunciation/, the weather is the definition. The world comes from the Otterly gallery demo the user pinned (sun yellow, ink, paper, Caprasimo with Lexend, 2px ink strokes, blue dotted underline, labeled tags with leader lines), adapted to an Operate tool: no illustration, no marketing sections, just entries to read at a glance on a phone in full sun or under a tent at night.

Density is moderate and mobile-first: a single 600px column, cards stacked 14px apart, large Caprasimo numerals for temperatures, 44 to 52px touch targets on the main controls. Surfaces are flat and outlined; depth comes from ink strokes and colour blocks, never from layered shadows. Motion is short and soft (one ease-out curve), and everything stops under `prefers-reduced-motion`.

Two themes follow `prefers-color-scheme`. Light is "carnet": yellow masthead, white paper, near-black ink. Dark is "tente": ink everywhere, and sun yellow survives only as the accent (masthead rule, day badge rings, jour headwords, buttons, focus ring).

**Key Characteristics:**
- Sun-yellow masthead closed by a 3px ink rule; white paper below.
- Every container, field and tag drawn with a 2px ink stroke; modest radii (0.35 to 0.7rem).
- Dictionary-entry typography: Caprasimo headword + Lexend /pronunciation/ between slashes.
- Blue means night, and a blue dotted underline marks what can be tapped.
- Red is reserved for danger (strong alerts, errors) and the wordmark's period.
- Day and night read side by side: jour on pale yellow, nuit on blue, two halves split by an ink rule.

## Colors

A three-material palette (sun, ink, paper) with one cool voice for night and touch, and one hot voice for danger.

### Primary
- **Sun Yellow** (#fbea5a): the masthead band (`.bandeau`), day badges, the "Départ / Tu es ici" map tag, the small button on the ink bar, and in tent mode the accent for rules, rings, focus and buttons. Never used for text on white.
- **Pale Sun** (#fdf6c4): the jour panel, medium alerts, the map glose, input and row hover wash, text selection, secondary button fill.

### Secondary
- **Night Blue** (#1c55c4): the nuit panel, the dotted "tappable" underline, the night minimum, the highlighted portion of the trail, focus ring in light mode, the whole background of the "Comment ça marche" page.
- **Pale Night** (#dbe5fa): secondary text on Night Blue (pronunciations, infos).

### Tertiary
- **Alarm Red** (#d12a22; tent #e0473f): strong alerts (`.puce-fort`), invalid fields, error messages, and the period of the wordmark "hexatrek météo." Nothing else.

### Neutral
- **Ink** (#161616): all text, all 2px strokes, the primary button, the bottom bar, the footer, the open-entry chevron, the selected map tag.
- **Soft Ink** (#4a4843): secondary text (summaries, help text, pronunciations, infos).
- **Paper** (#fefefe): page and card ground; text on blue and on ink.
- **Rule** (#e6e3da): skeleton bars, dashed list dividers.
- **Tent ground / card / ink** (#161616 / #201f1c / #f3f1ea, soft #bdbab1, rule #3a3935, night #1d4291 with text blue #9cbcf5): the dark theme set, swapped wholesale on the same custom properties.

### Named Rules
**The Three Materials Rule.** Sun, ink, paper carry every screen. Blue and red each have one job; neither becomes decoration.

**The Blue Is Night Or Touch Rule.** Blue appears only for night data (panel, minimum, trail portion) and for the dotted underline of interactive text. The one sanctioned extra is the dotted underline on the key phrase of a page's H1.

**The Sun Survives The Tent Rule.** In dark mode the yellow band disappears, but sun yellow stays as the single accent: masthead rule, day badge ring and icon, jour headword and icon, buttons, focus ring, dotted underline on blue and ink grounds.

## Typography

**Display Font:** Caprasimo (with Cooper Black, Georgia, serif), self-hosted, weight 400 only.
**Body Font:** Lexend (with system-ui, sans-serif), self-hosted variable 300 to 700.

**Character:** a round, heavy, friendly display serif for words you read first (headwords, dates, temperatures) against a wide, very legible sans for everything you scan. Tabular figures on the body; proportional figures on the big temperatures.

### Hierarchy
- **Display** (Caprasimo 400, clamp(2rem, 9vw, 2.75rem), 1.05, -0.02em): the one H1 sentence in the masthead, with a key phrase dotted-underlined.
- **Headline** (Caprasimo 400, 1.75rem, 1.05): section titles ("Tes prochains jours", "Toute la trace").
- **Headword** (Caprasimo 400, 1.5rem, 1): dictionary headwords "jour" / "nuit"; 2.125rem on the explainer page, 1.75rem in the footer.
- **Title** (Caprasimo 400, clamp(1.125rem, 4.9vw, 1.3125rem), 1.1): the date of each day entry and of the map glose.
- **Numeral** (Caprasimo 400, 2rem, 1; panel temps 1.875rem): max temperatures.
- **Body** (Lexend 400, 1rem, 1.5): running text; 1.0625rem for ledes and explainer definitions (line-height 1.6, max 62ch).
- **Label** (Lexend 600, 0.875rem): field labels, links, tags; weather state in 500/600 at 0.9375rem.
- **Pronunciation** (Lexend 400, 0.8125 to 0.9375rem, +0.01em, Soft Ink): kilometre spans and hours, wrapped in slashes by CSS `::before/::after`.

### Named Rules
**The Headword Rule.** An entry is a Caprasimo headword followed by a Lexend pronunciation between slashes (`/km 25 → 50/`, `/8 h → 18 h/`), optionally a grammatical tag in italics (`n.f.`). The slashes come from CSS, never typed in the copy.

**The One Display Weight Rule.** Caprasimo is set at 400 only and never for running text or labels.

## Layout

One centred column: masthead content and form at max 600px, results at max 632px with 16px gutters. Day entries stack in a grid with a 14px gap; sections open 36px below the form. The input sheet is a 2-column grid on mobile (date full width, then km and rhythm), 1.6fr / 1fr / 1fr from 560px. The footer splits into two entries side by side from 560px. Below 360px the jour/nuit halves stack.

Spacing rhythm is small and practical: 6 / 12 / 16 / 24 / 36 / 48px, with 2 to 4px nudges inside chips and entries. The bottom bar is fixed, max 600px, and the footer reserves 96px plus safe area so it never hides content.

## Elevation & Depth

Flat by default. Depth is conveyed by 2px ink strokes, colour blocks (yellow band, blue panels, ink footer) and the 3px masthead rule. Shadows only answer state or a floating layer.

### Shadow Vocabulary
- **Lift** (`box-shadow: 0 8px 18px -8px rgba(22, 22, 22, 0.55)`; tent `rgba(0,0,0,0.8)`): button hover, paired with translateY(-2px).
- **Sheet** (`box-shadow: 0 -8px 24px -10px rgba(22, 22, 22, 0.5)`): the fixed bottom bar only.
- **Focus ring** (`box-shadow: 0 0 0 3px` focus colour on inputs; `outline: 3px solid` with 3px offset elsewhere): blue in light, yellow in tent.

### Named Rules
**The Stroke Not Shadow Rule.** A surface earns its edge from a 2px ink line. Shadows appear only on hover lift and on the floating bar.

## Shapes

Outlined, gently rounded rectangles: 0.35rem for tags and chips, 0.5rem for fields, error boxes and the glose, 0.7rem for cards, buttons and map scenes, 0.9rem top corners on the bottom sheet. Circles for the day badge (48px), the chevron (32px) and map markers. Dashed strokes mean "not yet": pending forecast badges, skeleton cards, loading map tags, the empty-map prompt. Inside an open card, the jour and nuit halves are square, bleed to the card edge, and are separated by a 2px ink rule; no nested boxes.

## Components

### Buttons
- **Shape:** rounded rectangle (0.7rem), no border, min-height 52px.
- **Primary:** Ink fill, Paper text, Lexend 600 1.0625rem, 0 22px. In tent mode the fill becomes sun yellow with ink text; on the blue explainer page it is yellow in both themes.
- **Hover / Focus:** lifts 2px with the Lift shadow over 0.3s; active drops back; focus outline 3px.
- **Secondary:** Pale Sun fill, Ink text, 2px ink stroke ("Réessayer").
- **Small:** 44px high, 0 16px, 0.9375rem; on the ink bar it is sun yellow with ink text.

### Chips (alert tags)
- **Style:** 2px ink stroke, 0.35rem, Lexend 600 0.8125rem, 14px icon. Medium = Pale Sun; strong = Alarm Red fill and stroke with white text. Max two per day.

### Cards / Containers (day entry)
- **Corner Style:** 0.7rem, 2px ink stroke, overflow hidden.
- **Background:** Paper (tent card #201f1c); summary row washes to Pale Sun on hover.
- **Summary row:** 48px badge / text / temperatures / 32px chevron, 12px gap, 14px 12px padding.
- **Shadow Strategy:** none.

### Inputs / Fields
- **Style:** 2px ink stroke, 0.5rem, 50px high, Lexend 500 1.0625rem, blue caret; label above in Lexend 600 0.875rem.
- **Focus:** 3px focus ring via box-shadow; hover washes Pale Sun.
- **Error:** red stroke plus 1px red ring; message in a red-stroked box, red 600 text.

### Navigation
- **Style:** Lexend 500 0.9375rem links in the masthead, 44px targets, no dotted underline. Hover and current page draw a 2px solid underline that slides up from 0.35em to 0.22em offset; current page is 600 (yellow underline in tent). Scrolls horizontally full width under 560px.

### Day Entry Gloss (signature)
The open `<details>` reveals two halves: **jour** on Pale Sun (headword, /km/, icon, max, state, wind, rain, altitude, "Sur la carte" link) and **nuit** on Night Blue with Paper text and yellow dotted link. They unfold with a top-down clip-path over 0.5s, nuit 70ms after jour, while the card height animates; the chevron turns 180° and fills with ink. In tent mode jour sits on the card colour with yellow headword and icon.

### Map Tags with Leader Lines (signature)
On the SVG trail, labels are ink-stroked paper tags joined to a marker dot by a 2px ink leader line. Bivouac tags (J1 to J10, icon, night minimum in blue) are buttons: hover lifts and tilts -1.5°, pressed inverts to ink. The start tag is sun yellow. The trail is a 2px ink line (dotted soft ink in the zoom view), the walker's portion a 5px blue stroke that draws itself in over 1.2s, tags dropping in with a 60ms stagger.

### Dictionary Entries on Colour
The explainer page and the footer reuse entries as a `<dl>`: each entry opens with a 2px near-white rule, then headword, pronunciation, definition. Explainer sits on full-bleed Night Blue with key terms in yellow; footer on Ink.

### Bottom Bar
Fixed ink sheet (tent #2a2925), 0.9rem top corners, recalls position and rhythm with a yellow "Modifier" button; slides up in 0.45s once results exist.

## Do's and Don'ts

### Do:
- **Do** draw every container, field, chip and tag with a 2px ink stroke (`--trait`).
- **Do** write entries as headword in Caprasimo + /pronunciation/ in Lexend, slashes added by CSS.
- **Do** mark tappable inline text with the blue dotted underline (`radial-gradient` dots, 0.32em by 0.16em); switch the dots to sun yellow on blue or ink grounds.
- **Do** keep night data blue and day data on pale yellow, side by side.
- **Do** use dashed strokes for "not yet forecast" or loading states, and say so in words.
- **Do** keep sun yellow as the one accent in tent mode.
- **Do** use the house SVG icons (24px grid, 2px round stroke, `currentColor`) with a text equivalent.

### Don't:
- **Don't** use sky gradients or a single giant temperature hero; the product reads by day entries.
- **Don't** use red for anything but danger and the wordmark period.
- **Don't** add drop shadows to cards or tags; shadows are for hover lift and the bottom bar only.
- **Don't** set Caprasimo in a weight other than 400 or for body copy.
- **Don't** reuse the Hexatrek logo or identity; the site is unofficial.
- **Don't** nest boxes inside an open entry; the jour/nuit halves bleed to the card edge.
