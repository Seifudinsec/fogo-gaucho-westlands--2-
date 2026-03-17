# Fogo Gaucho Westlands — Design Brainstorm

## Three Distinct Stylistic Approaches

<response>
<text>

### Approach 1: Dark Gaucho Noir
**Design Movement:** Art Deco meets South American Gaucho heritage — raw, bold, theatrical

**Core Principles:**
- Darkness as luxury: near-black backgrounds with ember-glow accents
- Asymmetric tension: content blocks offset with diagonal cuts and staggered grids
- Material honesty: wood grain textures and fire-lit photography dominate
- Typographic drama: heavy serif display titles against delicate body copy

**Color Philosophy:**
- Background: near-black charcoal `#0D0B09`
- Primary accent: molten gold `#C9A84C`
- Secondary accent: ember red `#8B1A1A`
- Text: warm off-white `#F5EDD8`
- Emotional intent: the feeling of stepping into a dimly lit, exclusive steakhouse at night

**Layout Paradigm:**
- Full-bleed hero with diagonal text overlay
- Alternating left/right asymmetric content panels
- Menu section uses a horizontal scroll card rail
- Gallery uses a masonry-style grid with hover zoom

**Signature Elements:**
- Thin gold horizontal rule dividers between sections
- Subtle fire/ember particle animation in hero
- Wood-grain texture overlay on card backgrounds

**Interaction Philosophy:**
- Hover states reveal gold underlines and warm glows
- Scroll-triggered fade-in with slight upward drift
- Parallax on hero background image

**Animation:**
- Hero text: staggered letter-by-letter reveal
- Section entries: fade-up with 0.3s delay per element
- Menu cards: subtle scale + shadow on hover

**Typography System:**
- Display: Playfair Display (bold, italic for taglines)
- Body: Lato (light 300, regular 400)
- Accent labels: Cormorant Garamond (small caps)

</text>
<probability>0.08</probability>
</response>

<response>
<text>

### Approach 2: Gaucho Brutalism
**Design Movement:** Neo-Brutalism filtered through Brazilian modernism — raw energy, bold geometry

**Core Principles:**
- Oversized typography as structural element
- High-contrast blocks: black vs. deep red vs. cream
- Exposed grid lines and stark borders
- Photography bleeds edge-to-edge with no padding

**Color Philosophy:**
- Deep charcoal `#1A1008`, blood red `#7A0E0E`, aged parchment `#EDE0C4`
- Emotional intent: the visceral energy of a live fire grill

**Layout Paradigm:**
- Full-width sections with stark color blocks
- Menu items in a dense editorial grid
- Gallery: overlapping frames with rotation

**Signature Elements:**
- Thick red border accents
- Oversized section numbers (01, 02, 03…)
- Stamp/badge motifs for ratings and specials

**Interaction Philosophy:**
- Aggressive hover transforms (skew, scale)
- Snap-scroll between sections

**Animation:**
- Bold slide-in from left/right
- Color block reveals on scroll

**Typography System:**
- Display: Bebas Neue (all caps, massive)
- Body: IBM Plex Serif
- Labels: Courier New (monospace)

</text>
<probability>0.05</probability>
</response>

<response>
<text>

### Approach 3: Ember & Velvet — Chosen Approach
**Design Movement:** Contemporary Luxury Steakhouse — cinematic darkness, velvet richness, golden warmth

**Core Principles:**
- Immersive darkness: deep charcoal and near-black create a sense of intimate exclusivity
- Golden warmth: amber and gold accents evoke candlelight and live fire
- Cinematic photography: full-bleed imagery with dramatic lighting
- Refined restraint: generous whitespace within dark backgrounds, letting content breathe

**Color Philosophy:**
- Background: `oklch(0.10 0.015 45)` — near-black with warm brown undertone
- Gold accent: `oklch(0.72 0.12 75)` — rich amber-gold
- Deep red: `oklch(0.35 0.18 25)` — blood-red for secondary accents
- Warm cream: `oklch(0.92 0.02 80)` — soft off-white for body text
- Emotional intent: the feeling of a candlelit, exclusive churrascaria where every detail is deliberate

**Layout Paradigm:**
- Asymmetric hero with text anchored bottom-left, image bleeding full-right
- About section: split-screen with offset image and text column
- Menu: tabbed category switcher with card grid
- Gallery: masonry grid with lightbox
- Reviews: horizontal scroll carousel with star ratings
- Reservation: full-width dark form with gold input borders

**Signature Elements:**
- Thin gold hairline dividers between sections
- Flame/ember SVG motif in logo and section headers
- Subtle wood-grain texture overlay on dark sections

**Interaction Philosophy:**
- Gold underline reveals on nav hover
- Card lift + warm glow shadow on hover
- Smooth scroll with section snap on desktop

**Animation:**
- Hero: cinematic fade-in with text rising from below
- Section entries: scroll-triggered fade-up (Framer Motion)
- Menu tab switch: crossfade
- Gallery hover: scale 1.05 + brightness increase

**Typography System:**
- Display: Cormorant Garamond (bold, italic for hero tagline) — aristocratic, editorial
- Navigation & UI: Raleway (medium weight) — clean, modern
- Body: Source Serif 4 (regular) — readable, warm
- Price/accent: Playfair Display (italic) — luxurious

</text>
<probability>0.09</probability>
</response>

## Selected Approach: **Ember & Velvet**

The Ember & Velvet approach best captures the premium Brazilian steakhouse experience — cinematic darkness, golden warmth, and refined restraint. It balances the raw energy of churrasco with the elegance expected of a Nairobi fine-dining destination.
