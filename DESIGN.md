---
name: ProCVX
description: In-browser CV builder whose editor reads as a night transit line toward one destination, the PDF.
colors:
  night-900: "#0b1230"
  night-850: "#0f1739"
  night-800: "#141d47"
  night-700: "#26326b"
  night-600: "#3a4784"
  field-edge: "#5f6ca8"
  line-track: "rgba(244, 246, 251, 0.3)"
  porcelain: "#f4f6fb"
  porcelain-dim: "#b3bcdb"
  porcelain-faint: "#8c96bf"
  ink-scarlet: "#e21d2d"
  ink-scarlet-hover: "#c10f1e"
  ink-cobalt: "#6b93ff"
  ink-cobalt-solid: "#2b59f0"
  ink-amber: "#ffc20e"
  ink-green: "#35c46a"
typography:
  headline:
    fontFamily: "Overpass, Segoe UI, system-ui, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 800
    letterSpacing: "-0.01em"
  title:
    fontFamily: "Overpass, Segoe UI, system-ui, sans-serif"
    fontSize: "1.35rem"
    fontWeight: 800
    letterSpacing: "0em"
  station:
    fontFamily: "Overpass, Segoe UI, system-ui, sans-serif"
    fontSize: "0.86rem"
    fontWeight: 700
    letterSpacing: "0.06em"
  body:
    fontFamily: "Overpass, Segoe UI, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
  helper:
    fontFamily: "Overpass, Segoe UI, system-ui, sans-serif"
    fontSize: "0.9rem"
    fontWeight: 400
  label:
    fontFamily: "Overpass, Segoe UI, system-ui, sans-serif"
    fontSize: "0.72rem"
    fontWeight: 700
    letterSpacing: "0.08em"
  button:
    fontFamily: "Overpass, Segoe UI, system-ui, sans-serif"
    fontSize: "0.78rem"
    fontWeight: 700
    letterSpacing: "0.07em"
rounded:
  inner: "4px"
  ui: "6px"
  dialog: "10px"
  station: "50%"
spacing:
  line-width: "4px"
  gutter-sm: "1rem"
  gutter: "1.5rem"
  section: "1.75rem"
components:
  button-primary:
    backgroundColor: "{colors.ink-scarlet}"
    textColor: "#ffffff"
    typography: "{typography.button}"
    rounded: "{rounded.ui}"
    padding: "0.5rem 0.95rem 0.4rem"
  button-primary-hover:
    backgroundColor: "{colors.ink-scarlet-hover}"
  button-secondary:
    backgroundColor: "transparent"
    textColor: "{colors.porcelain}"
    typography: "{typography.button}"
    rounded: "{rounded.ui}"
    padding: "0.5rem 0.95rem 0.4rem"
  button-secondary-hover:
    backgroundColor: "{colors.night-800}"
  button-outline:
    backgroundColor: "transparent"
    textColor: "{colors.porcelain-dim}"
    rounded: "{rounded.ui}"
  input:
    backgroundColor: "{colors.night-800}"
    textColor: "{colors.porcelain}"
    typography: "{typography.body}"
    rounded: "{rounded.ui}"
    padding: "0.65rem 0.85rem"
    height: "42px"
  dropdown-header:
    backgroundColor: "transparent"
    textColor: "{colors.porcelain}"
    rounded: "{rounded.ui}"
    height: "40px"
  dropdown-menu:
    backgroundColor: "{colors.night-850}"
    textColor: "{colors.porcelain}"
    rounded: "{rounded.ui}"
    padding: "0.35rem"
  dropdown-item-active:
    backgroundColor: "{colors.ink-cobalt-solid}"
    textColor: "#ffffff"
    rounded: "{rounded.inner}"
  dynamic-item:
    backgroundColor: "{colors.night-850}"
    rounded: "{rounded.ui}"
    padding: "1rem"
  dialog:
    backgroundColor: "{colors.night-900}"
    textColor: "{colors.porcelain}"
    rounded: "{rounded.dialog}"
  toast:
    backgroundColor: "{colors.night-850}"
    textColor: "{colors.porcelain}"
    rounded: "{rounded.ui}"
    padding: "0.75rem 1rem 0.75rem 2.1rem"
  mobile-view-btn-active:
    backgroundColor: "{colors.porcelain}"
    textColor: "{colors.night-900}"
    rounded: "{rounded.inner}"
---

# Design System: ProCVX

## Overview

**Creative North Star: "The Midnight Line"**

The editor is a transit diagram printed on midnight-blue enamel. The CV is a journey with one destination, the PDF. Every editor section is a station on one continuous vertical line, so the user reads what is done, empty or hidden without opening anything. Type and rules are porcelain on night; colour appears only as line ink, and each ink has exactly one job.

The world is flat, dense and signage-like. Labels, station names and buttons are set in tracked caps from Overpass, a Highway Gothic descendant. Geometry is 4px strokes, rings and dots, at 45 and 90 degrees only, with square-ish 6px corners. Depth comes from tonal steps of night blue, with shadows reserved for things that float above the ground.

The system covers the editor chrome only: header band, editor column, the station line, fields, buttons, dropdowns, dialogs, toasts and the workspace ground. The A4 CV sheet is product output with its own templates, themes and fonts; it sits on the midnight ground untouched.

**Key Characteristics:**
- Midnight enamel ground everywhere on screen; porcelain type and hairline rules.
- Four line inks, one job each: scarlet, cobalt, amber, green.
- One continuous 4px line in the editor gutter; sections are stations.
- Tracked uppercase Overpass for signage; regular Overpass for body.
- Flat at rest; tonal layering, not shadow, separates surfaces.

## Colors

A cold night-blue ramp carries every surface and rule; four saturated transit inks carry all meaning.

### Primary
- **Signal Scarlet** (ink-scarlet): the primary action ("Imprimir PDF"), the open station's line segment, the logo's line, destructive confirmation and error toasts. Hover deepens to **Scarlet Brake** (ink-scarlet-hover).

### Secondary
- **Cobalt Line** (ink-cobalt): focus rings, field focus borders, the caret, toast action links. **Cobalt Plate** (ink-cobalt-solid) is its solid form: text selection, the active dropdown item, section checkboxes.

### Tertiary
- **Warning Amber** (ink-amber): something is missing. The progress line and its terminus ring stay amber until every essential field is in; the dialog warning icon.
- **Arrival Green** (ink-green): complete and success. The progress line turns green at 100 %; success toast dot.

### Neutral
- **Midnight Enamel** (night-900): the ground for header, editor column, workspace and dialogs; also the hollow fill inside station rings.
- **Raised Night** (night-850): floating and nested surfaces: dropdown menus, toasts, repeatable item cards, mobile view switch.
- **Field Night** (night-800): input fills, hover fill on secondary buttons and dropdown headers, section dividers inside the line.
- **Rule Night** (night-700): hairline rules between header, editor, footer; the empty progress track; dropdown item hover.
- **Plate Edge** (night-600): button, dropdown, card-menu, toast and dialog borders; the dashed segment of a hidden section; scrollbar thumb.
- **Field Edge** (field-edge): the border of text fields and selects, light enough to read as a boundary on the field fill (3.24:1 on night-800).
- **Line Track** (line-track): the resting colour of the station line, a 30 % porcelain tint so the line stays neutral and the inks keep their meaning.
- **Porcelain** (porcelain): primary text, station dots and rings, the logo ring.
- **Porcelain Dim** (porcelain-dim): helper text, field labels, header selector labels, footer.
- **Porcelain Faint** (porcelain-faint): placeholders, hidden station names, chevrons at rest, field hover border.

### Named Rules
**The One Job Rule.** Each ink means one thing. Scarlet is go and open; cobalt is focus and selection; amber is missing; green is complete. Never use an ink as decoration or as a second meaning.

**The Single Scarlet Rule.** One scarlet plate per screen: the PDF action. Scarlet elsewhere is only line (the open segment, the logo) or a destructive confirmation inside a dialog.

## Typography

**UI Font:** Overpass (variable 100–900, self-hosted) with Segoe UI, system-ui, sans-serif.

**Character:** Overpass descends from Highway Gothic, so the editor reads like wayfinding signage. Tracked caps do the signage; regular weight does the reading.

### Hierarchy
- **Headline** (800, 1.5rem, -0.01em; 1.25rem on phones): the editor column title.
- **Title** (800, 1.35rem): the ProCVX wordmark; the "CVX" half drops to 400.
- **Station** (700, 0.86rem, 0.06em, uppercase): section names on the line; 800 when the station is open.
- **Body** (400, 1rem): field input text; 1rem keeps iOS from zooming.
- **Helper** (400, 0.9rem; 0.82rem for the progress sentence): explanatory text in porcelain-dim.
- **Label** (600, 0.85rem, sentence case): field labels. Header selector labels use 0.7rem, uppercase.
- **Button** (700, 0.78rem, 0.07em, uppercase): all button plates. The progress percentage uses 800, 0.78rem, 0.08em, uppercase.

### Named Rules
**The Signage Caps Rule.** Uppercase with tracking is only for things a traveller reads at a glance: station names, button plates, selector labels, the percentage, the Oculta tag. Field labels, running text and input stay sentence case.

## Layout

Two columns on desktop: a 64px header band across the top, the editor column on the left behind a 1px night-700 rule, and the workspace on the right where the A4 sheet floats. The editor column pads 1.75rem top and 1.5rem sides; its title block sits 1.75rem above the line.

The line lives in a 2.25rem left gutter on each section row. The stroke is centred 13px from the row edge; each station marker sits 1.75rem down the row. Rows are at least 3.5rem tall and separated by 1px night-800 rules. The line starts at the first station and stops at the last.

At 1024px and below, the header wraps with 1rem padding and an Editar / Vista previa switch toggles the two columns. At 1024px and below every header control, selector and the Empezar plate is at least 44px tall. At 640px and below, logo and selectors share one row, selector labels become visually hidden, Guardar copia and Más sit side by side (0.75rem labels), the PDF plate runs full width below them, and the editor pads 1.25rem by 1rem. Long station names wrap rather than truncate.

Above the sheet, a one-line porcelain-dim caption names the template in use; for the two-column templates it also says which sections go in the side column.

## Elevation & Depth

Flat by default. Surfaces separate by tonal step (night-900 ground, night-850 raised, night-800 fields) and 1px borders. Shadows appear only under elements that float over the ground. Backdrop blur is switched off everywhere.

### Shadow Vocabulary
- **Menu drop** (`box-shadow: 0 12px 28px rgba(2, 4, 14, 0.55)`): dropdown menus.
- **Toast drop** (`box-shadow: 0 12px 30px rgba(0, 0, 0, 0.45)`): toasts.
- **Dialog and sheet drop** (`box-shadow: 0 24px 60px rgba(0, 0, 0, 0.5–0.55)`): modal dialogs, and the A4 sheet on the workspace.
- **Field focus halo** (`box-shadow: 0 0 0 3px rgba(107, 147, 255, 0.28)`): focused inputs.

### Named Rules
**The Floating-Only Shadow Rule.** A shadow means "this sits above the line". Buttons, fields, rows and stations never carry a resting shadow; hover never lifts.

## Shapes

Square-ish plates and perfect circles. Controls and cards use 6px corners; small items inside a menu or card use 4px; dialogs alone use 10px. Stations, toast dots, theme swatches and the logo ring are circles. Line strokes are 4px, flat-ended, vertical or horizontal; the progress track is a 4px bar with square ends that terminates in a 12px ring. Scrollbar thumbs are square.

### Named Rules
**The Line Geometry Rule.** Line work is 4px, and runs at 45 or 90 degrees. Station markers are 16px rings with a 3px stroke; the terminus ring is 12px with a 3px stroke.

## Components

### Buttons
Signage plates: tracked caps, flat colour, no lift.
- **Shape:** 6px corners; padding 0.5rem 0.95rem 0.4rem (slightly less below to optically centre the caps).
- **Primary:** scarlet plate with white text. Hover deepens to scarlet-hover. No gradient, glow, filter or translate.
- **Secondary:** transparent with a 1px night-600 border and porcelain text. Hover fills night-800 and lightens the border to porcelain-dim.
- **Phone action row (≤640px):** Guardar copia and Más side by side, 44px tall, 0.75rem caps labels; labels are never hidden.
- **Secondary danger:** hover tints scarlet at 14 %, scarlet border, pink text (#ff8a92).
- **Outline (add item):** 1px dashed night-600 border, porcelain-dim text; hover turns the border solid porcelain-dim and fills night-800. The dash echoes the "not yet on the line" state.
- **Transitions:** background, border and colour over 0.15s ease; none under reduced motion.

### Inputs / Fields
- **Style:** night-800 fill, 1px field-edge border, 6px corners, porcelain text, porcelain-faint placeholder.
- **Hover:** border goes porcelain-faint.
- **Focus:** cobalt border plus the 3px cobalt halo; caret is cobalt.
- **Labels:** porcelain-dim, 0.85rem, 600, sentence case.
- **Empty-field hints on the sheet:** grey italic `.cv-placeholder` text; hidden when printing, so the PDF only carries what the user wrote.

### Dropdowns (theme, template, language)
- **Header:** transparent, 1px night-600 border, 6px corners, min 40px tall (44px on touch widths); hover fills night-800.
- **Menu:** night-850, 1px night-600 border, 6px corners, 0.35rem padding, menu drop shadow.
- **Item:** 4px corners, 0.9rem; hover night-700; active is a cobalt-solid plate with white text.

### Cards / Containers
- **Repeatable item (experience, project...):** night-850 fill, 1px night-700 border, 6px corners, 1rem padding.
- **Item controls:** porcelain-dim icons on 4px squares; hover night-700. Remove is pink, and turns into a scarlet square with white icon on hover.

### Navigation (header band)
- Night-900 band, 64px, 1px night-700 bottom rule.
- Mark: a porcelain 22px ring (4px stroke) on a 4px scarlet line, the interchange.
- Selectors, Guardar copia and Más as porcelain outline plates; the scarlet PDF plate sits rightmost.
- **Más menu:** a disclosure under its button with Abrir copia, Ejemplo and Limpiar; same surface as dropdown menus, 44px rows, Limpiar in pink. Closes on choice, Escape or an outside click; focus returns to Más.
- **While the sample shows:** Empezar mi CV takes the scarlet plate and the PDF plate drops to a secondary outline, so there is only one scarlet action.
- Mobile switch (≤1024px): Editar / Vista previa tabs pinned under the header; the active tab has a scarlet underline.

### The Station Line (signature)
Each editor section row is a station. `data-station` is set by script from the section's own fields.
- **Track:** 4px line-track segment per row, joined across rows into one line.
- **Filled:** solid porcelain dot (16px).
- **Empty:** hollow porcelain ring, night fill.
- **Hidden (section disabled):** the segment becomes a 4px dashed night-600 line, the ring turns night-600, the station name drops to porcelain-faint and may wrap, and a dashed "Oculta" tag follows the name (desktop and tablet).
- **Legend:** one helper line under the privacy note shows the three marks (dot = has content, ring = empty, dashed = hidden from the CV).
- **Open:** the row's segment turns scarlet and the ring scales to 1.5x as an interchange (0.2s, cubic-bezier(0.16, 1, 0.3, 1)); the name goes to 800.
- **Station name:** porcelain, tracked caps; hover goes to white. Section icons are hidden; the station marker replaces them.

### Progress
A short 9rem stretch of 4px line on a night-700 track, filled amber, ending in a 12px amber terminus ring. At 100 % the fill and terminus turn solid green. The percentage sits beside it in tracked caps, with the missing items in a helper sentence below.

### Sample banner and save status
While the sample CV shows, a night-850 card explains it and offers Empezar mi CV; the progress meter hides. Under it, a helper line with a green lock says the CV is stored only in this browser.

### Print card
Before printing, one dialog combines the review and the tips. The review is an amber advice box (amber border at 45 %, 8 % fill) listing what is missing and how many job or study details are empty; the primary plate then reads Imprimir igualmente. The numbered print steps show the first time and on request. With nothing to review and the tips already seen, the PDF button prints directly.

### Dialogs
Night-900 box, 1px night-600 border, 10px corners, dialog drop shadow, over a rgba(4, 7, 20, 0.78) overlay without blur. Headline in Overpass 800; body text porcelain-dim; warning icon amber. Enters with a 0.25s cubic-bezier(0.16, 1, 0.3, 1) transform.

### Toasts
Night-850, 1px night-600 border, 6px corners, toast drop shadow. Status is a 10px station dot at the left: porcelain-dim for neutral, green for success, scarlet for error. The Undo action is a cobalt text link. Undo toasts last 12s and pause while hovered or focused; toasts with actions close only through their buttons or the timer.

### Boundary: the A4 sheet
The CV sheet, its three templates, four colour themes, the `--cv-*` tokens and its fonts (Outfit, Plus Jakarta Sans, JetBrains Mono) are product output, not part of this system. The editor only supplies the midnight ground and the sheet's drop shadow; selection inside the sheet uses a pale blue (#c9d6ff) instead of cobalt-solid.

## Do's and Don'ts

### Do:
- **Do** keep every screen surface on the night ramp, with porcelain text and hairline night rules.
- **Do** give each ink its single job: scarlet for the main action and the open station, cobalt for focus and selection, amber for missing and for advice before printing, green for complete.
- **Do** show section state on the line (dot, ring, dashed segment, scarlet interchange) before anything else.
- **Do** draw line work at 4px, at 45 or 90 degrees, ending in rings or dots.
- **Do** set signage (station names, button plates, selector labels) in tracked uppercase Overpass 700–800.
- **Do** use 6px corners for plates, fields and cards; 4px inside menus and cards; 10px for dialogs only.
- **Do** show focus as a 2px cobalt outline with a 2px offset, or the cobalt border plus halo on fields.

### Don't:
- **Don't** restyle the A4 sheet, its templates, themes or fonts from the editor's tokens.
- **Don't** add gradients, glows, glass blur or hover lifts to buttons or the header.
- **Don't** use a coloured side stripe for status; status reads as a station dot.
- **Don't** show two scarlet plates at once: while the sample shows, Empezar mi CV is the scarlet one.
- **Don't** put section icons back in front of station names; the marker is the icon.
- **Don't** use amber or green for anything except missing/advice and complete.
