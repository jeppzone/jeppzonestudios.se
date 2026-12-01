---
name: Jeppzone Studios
description: One developer's career drawn as a tram line on a network diagram.
colors:
  ground: "#F3F4F0"
  ink: "#16181B"
  ink-soft: "#4A4F55"
  signal-white: "#FFFFFF"
  line-red: "#D91F16"
  line-green: "#007A4D"
  line-purple: "#73378F"
  line-blue: "#0A5FCC"
  line-yellow: "#FFC20E"
typography:
  display:
    fontFamily: "Overpass, system-ui, sans-serif"
    fontSize: "8.5rem"
    fontWeight: 900
    lineHeight: 0.88
    letterSpacing: "-0.04em"
  headline:
    fontFamily: "Overpass, system-ui, sans-serif"
    fontSize: "1.875rem"
    fontWeight: 900
    lineHeight: 1.2
    letterSpacing: "-0.025em"
  title:
    fontFamily: "Overpass, system-ui, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 900
    lineHeight: 1.333
    letterSpacing: "-0.025em"
  station:
    fontFamily: "Overpass, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 800
    lineHeight: 1.25
  lede:
    fontFamily: "Overpass, system-ui, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 400
    lineHeight: 1.375
  body:
    fontFamily: "Overpass, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.625
    fontFeature: "'tnum' 1"
  label:
    fontFamily: "Overpass, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 600
    lineHeight: 1.5
  date:
    fontFamily: "'Overpass Mono', ui-monospace, monospace"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.43
rounded:
  focus: "4px"
  badge: "6px"
  sign: "8px"
  terminus: "12px"
  bend: "28px"
  full: "9999px"
spacing:
  gutter-sm: "16px"
  gutter-md: "32px"
  gutter-lg: "48px"
  container: "1280px"
  header: "64px"
  section-sm: "96px"
  section: "128px"
  sign-to-route: "48px"
  route-indent: "56px"
  route-gap: "40px"
  route-gap-wide: "56px"
  stroke: "12px"
  stroke-trunk: "16px"
components:
  line-badge:
    backgroundColor: "{colors.line-red}"
    textColor: "{colors.signal-white}"
    typography: "{typography.label}"
    rounded: "{rounded.badge}"
    size: "28px"
  line-badge-yellow:
    backgroundColor: "{colors.line-yellow}"
    textColor: "{colors.ink}"
    rounded: "{rounded.badge}"
    size: "28px"
  line-sign-green:
    backgroundColor: "{colors.line-green}"
    textColor: "{colors.signal-white}"
    typography: "{typography.headline}"
    rounded: "{rounded.sign}"
    padding: "4px 16px 4px 4px"
  line-sign-red:
    backgroundColor: "{colors.line-red}"
    textColor: "{colors.signal-white}"
    typography: "{typography.headline}"
    rounded: "{rounded.sign}"
    padding: "4px 16px 4px 4px"
  line-sign-purple:
    backgroundColor: "{colors.line-purple}"
    textColor: "{colors.signal-white}"
    typography: "{typography.headline}"
    rounded: "{rounded.sign}"
    padding: "4px 16px 4px 4px"
  line-sign-blue:
    backgroundColor: "{colors.line-blue}"
    textColor: "{colors.signal-white}"
    typography: "{typography.headline}"
    rounded: "{rounded.sign}"
    padding: "4px 16px 4px 4px"
  line-sign-yellow:
    backgroundColor: "{colors.line-yellow}"
    textColor: "{colors.ink}"
    typography: "{typography.headline}"
    rounded: "{rounded.sign}"
    padding: "4px 16px 4px 4px"
  sign-badge:
    backgroundColor: "{colors.signal-white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.badge}"
    size: "32px"
  terminus-sign:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.signal-white}"
    rounded: "{rounded.terminus}"
    padding: "16px 24px"
  route-stop:
    backgroundColor: "{colors.signal-white}"
    rounded: "{rounded.full}"
    size: "40px"
  route-stop-trunk:
    backgroundColor: "{colors.signal-white}"
    rounded: "{rounded.full}"
    size: "44px"
  nav-header:
    backgroundColor: "{colors.ground}"
    textColor: "{colors.ink}"
    height: "64px"
---

# Design System: Jeppzone Studios

## Overview

**Creative North Star: "The Tram Line"**

The whole page is one transit network diagram printed on cool signage white. A career reads as a route: dates are stops, employers are stations, side projects split off as a branch line, and the route ends at a solid ink terminus sign that is always the email action. Every section is a line with its own colour and number, announced by a route sign and carried down the page by a thick rounded stroke with identical white stops ringed in ink.

The system is flat, bright and typographic. Overpass, a highway-signage grotesk, does all the speaking at heavy weights; Overpass Mono marks dates like a timetable. Density is generous between sections and tight inside a stop, so the diagram reads at a glance and the facts read up close. Colour is never decoration: a line colour only appears on its own line, its sign, its legend badge and its hover. The world rejects the dark developer portfolio with neon glow, gradients and glass, the centred SaaS hero over an icon-tile grid, pill badges, and motion that competes with reading.

(Qualitative language derived from the direction contract and the shipped build; no user confirmation round was available in this pass.)

**Key Characteristics:**
- Cool signage-white ground with near-black ink; no tints, no gradients, no shadows.
- Five saturated line colours, one per section, numbered 1 to 5 in the nav legend.
- Thick rounded strokes with identical white stops ringed in ink.
- Route signs as section headings: a coloured rounded rectangle with a white number badge.
- One solid ink object, the terminus sign, always a mailto.
- Overpass at 800 to 900 for names and headings, Overpass Mono for dates.

## Colors

A transit-authority palette: one neutral ground, one ink, and five fully saturated line colours that each belong to exactly one section.

### Primary
- **Experience Red** (line-red): Line 2, Experience, and the hero trunk line that carries the whole career from off-page left to the terminus. The colour the visitor meets first.

### Secondary
- **Stack Green** (line-green): Line 1, Stack. Its route sign, legend badge and vertical stroke.
- **Education Purple** (line-purple): Line 3, Education. Its route sign, legend badge and vertical stroke.
- **Projects Blue** (line-blue): Line 4, Projects, plus the hero branch line that rises from the 2023 stop, its "Side projects" label, and the hover colour of project titles.

### Tertiary
- **Contact Yellow** (line-yellow): Line 5, Contact. Its sign, badge and short drop into the terminus, plus three supporting signals tied to contact: the terminus arrow, the terminus hover underline, and the email address underline. Also the text-selection colour.

### Neutral
- **Signage White Ground** (ground): Page background and fixed header background.
- **Terminus Ink** (ink): All primary text, 2px structural rules, stop rings, focus outline, and the terminus sign fill.
- **Timetable Grey** (ink-soft): Dates, stack categories, "via" agency notes, the sub-lede and footer. Secondary information only.
- **Signal White** (signal-white): Stop fills, number badges inside route signs, and text on red, green, purple, blue and ink.

### Named Rules
**The Own Line Rule.** Each line colour belongs to one section. It appears only on that section's sign, legend badge, stroke and hover; it never tints a background or decorates another section.

**The Yellow Carries Ink Rule.** Text and badges on Contact Yellow are always ink, never white. Every other line colour carries white text.

**The One Solid Ink Rule.** The only solid ink fill on the page is the terminus sign. Ink otherwise appears as text, 2px rules and stop rings.

## Typography

**Display Font:** Overpass (with system-ui, sans-serif)
**Body Font:** Overpass (with system-ui, sans-serif)
**Label/Mono Font:** Overpass Mono (with ui-monospace, monospace)

**Character:** One signage grotesk at every level, pushed to 800 and 900 for names so it reads like a station board; the mono face is reserved for dates, the timetable layer. Tabular numerals are on site-wide.

### Hierarchy
- **Display** (900, 3.4rem on phones, 6rem from 640px, 8.5rem from 1280px, line-height 0.88, -0.04em): The person's name in the hero, left-aligned on two lines. Used once.
- **Headline** (900, 1.5rem on phones, 1.875rem from 640px, -0.025em): Route-sign section headings. The email address in Contact uses the same voice at 1.6rem / 3rem with -0.03em.
- **Title** (900, 1.5rem, -0.025em): Employer, degree and project names at each stop. Employer names step to 1.875rem from 640px.
- **Station** (800, 1.125rem): Station names on the hero route, the brand wordmark, contact links. Stack items use the same weight at 1.25rem / 1.5rem with tight tracking.
- **Lede** (400, 1.25rem on phones, 1.5rem from 640px, line-height 1.375, max 36rem): The hero introduction only.
- **Body** (400, 1.125rem, line-height 1.625, max 65ch): Role summaries and project descriptions.
- **Label** (600, 1rem): Nav legend items, role titles, institutions, stack categories (in Timetable Grey).
- **Date** (Overpass Mono 400, 0.875rem, Timetable Grey): Year and date ranges, always directly above the item they date.

### Named Rules
**The Timetable Rule.** Overpass Mono is only for dates. Nothing else is set in mono.

**The Heavy Names Rule.** Proper names (people, employers, stations, projects) are set at 800 or 900. Descriptions stay at 400.

## Layout

A single left-aligned column inside a 1280px container with 16px / 32px / 48px gutters (phones / 640px / 1024px). The fixed header is 64px tall; `scroll-padding-top` is 5rem so anchors land below it.

The hero fills the small viewport height: name and lede centred vertically in the upper area, the career route pinned to the bottom. From 768px the route is one horizontal red trunk in a five-column grid (four equal stops plus the terminus), entering from off the left edge of the page and ending at the terminus sign; the blue branch line rises from the 2023 stop with a 28px rounded bend. Below 768px the same route runs vertically down the left edge with stops stacked 28px apart and the terminus at the end.

Every section below follows the same rhythm: 96px (phones) or 128px top spacing, a route sign, 48px down to the first stop, then a vertical stroke at the left with each item indented 56px. Gaps between stops are 36px to 40px, widening to 56px for the longer experience entries. Stack rows switch from stacked to a 160px category column at 640px. The nav legend shows from 1024px; below that it collapses into a menu that lists the same numbered badges.

## Elevation & Depth

Fully flat. There are no box shadows anywhere. Depth comes only from drawing order: stops sit above the stroke they mark, and structure comes from 2px ink rules (header bottom, mobile menu top, contact divider, footer top).

### Named Rules
**The Printed Map Rule.** Surfaces never lift. If something needs emphasis it gets a line colour, weight or the terminus sign, not a shadow.

## Shapes

Everything is rounded the way transit signage is: strokes and stops are fully round (9999px), number badges are gently rounded squares (6px), route signs are 8px, and the terminus sign is the softest rectangle at 12px. Lines are thick: section strokes are 12px, the hero trunk is 16px. Stops are white discs with heavy ink rings, 40px with a 7px ring on section routes and 44px with an 8px ring on the hero trunk. Line bends use a 28px radius. The focus outline is a 3px ink ring with 3px offset and 4px corners.

## Components

### Navigation (line legend)
Reads as a map legend. A fixed bar on the ground colour with a 2px ink bottom rule: logo and "Jeppzone Studios" wordmark (800, 1.125rem) at left, and from 1024px five legend items at right, each a 28px line badge followed by the section name (600). Hover underlines the label. Below 1024px a 40px menu button opens a list of the same items under a 2px ink rule.

### Line badge
A 28px rounded square (6px) in the line colour with the line number in white (ink on yellow), weight 900. Inside a route sign it inverts to a 32px white badge with an ink number.

### Route sign (section heading)
The heading for every section and the place its line leaves from. A rounded rectangle (8px) in the line colour, headline type in white (ink on yellow), with the white number badge inset at left and 4px / 16px padding. The section's vertical stroke starts directly beneath it.

### Route (stop list)
An ordered list with a 12px rounded stroke in the section's line colour, set 14px from the left edge. Each item is indented 56px and marked by an identical white stop with a 7px ink ring, aligned to the item's top. Content order inside a stop: date (mono), name (title), role or institution (label), then body text.

### Terminus sign (primary action)
The one solid ink object and always a mailto. Ink fill, white 800-weight 1.25rem text, 12px corners, 16px / 24px padding, 20px gap to a 24px yellow arrow drawn as an inline stroke icon. Hover: the text gains a 3px yellow underline and the arrow shifts 4px right. It ends the hero route and is repeated at the bottom of Contact under a short yellow drop line.

### Project link
The whole stop is the link. Title in 900 with a 20px north-east arrow; on hover the title turns Projects Blue and underlines, and the arrow nudges 2px up and right.

### Email address
The contact address set large (900, -0.03em) with a 5px Contact Yellow underline offset 0.15em; on hover the underline turns ink.

### Logo
A J drawn as a line: a stop with an ink ring at the top, then a rounded stroke that runs down and bends left. On the page (`static/logo.svg`) it is a red line straight on the ground, so it never reads as a legend badge. As the favicon and app icon (`static/favicon.svg`, `favicon.ico`, `apple-touch-icon.png`) the line is white on a red rounded square, because browser tabs and home screens need their own background.

## Do's and Don'ts

### Do:
- **Do** give every new section its own line: a numbered route sign, a legend badge, and a 12px stroke with 40px ink-ringed stops.
- **Do** keep white text on red, green, purple, blue and ink, and ink text on yellow.
- **Do** set dates in Overpass Mono 0.875rem in Timetable Grey, above the item they date.
- **Do** make the terminus sign the only solid ink fill, and always point it at the email address.
- **Do** keep motion to the line drawing in (1.1s, ease-out) and small hover shifts, and honour reduced motion.
- **Do** separate structural regions with 2px ink rules rather than tinted panels.

### Don't:
- **Don't** use a dark ground with neon glow, gradients or glass.
- **Don't** use a centred hero over a card grid, icon-tile grids, pill badges or stock CTAs.
- **Don't** add box shadows; the map is printed flat.
- **Don't** use a line colour outside its own section, or as a background tint.
- **Don't** use motion that loops, bounces or competes with reading.
