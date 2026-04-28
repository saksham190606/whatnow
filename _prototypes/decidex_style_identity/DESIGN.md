---
name: DecideX Style Identity
colors:
  surface: '#10131a'
  surface-dim: '#10131a'
  surface-bright: '#363940'
  surface-container-lowest: '#0b0e14'
  surface-container-low: '#191c22'
  surface-container: '#1d2026'
  surface-container-high: '#272a31'
  surface-container-highest: '#32353c'
  on-surface: '#e1e2eb'
  on-surface-variant: '#d4c0d7'
  inverse-surface: '#e1e2eb'
  inverse-on-surface: '#2e3037'
  outline: '#9d8ba0'
  outline-variant: '#504254'
  surface-tint: '#ebb2ff'
  primary: '#ebb2ff'
  on-primary: '#520072'
  primary-container: '#bc13fe'
  on-primary-container: '#ffffff'
  inverse-primary: '#9800d0'
  secondary: '#e6feff'
  on-secondary: '#003739'
  secondary-container: '#00f4fe'
  on-secondary-container: '#006c71'
  tertiary: '#abd600'
  on-tertiary: '#283500'
  tertiary-container: '#658000'
  on-tertiary-container: '#ffffff'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#f8d8ff'
  primary-fixed-dim: '#ebb2ff'
  on-primary-fixed: '#320047'
  on-primary-fixed-variant: '#74009f'
  secondary-fixed: '#63f7ff'
  secondary-fixed-dim: '#00dce5'
  on-secondary-fixed: '#002021'
  on-secondary-fixed-variant: '#004f53'
  tertiary-fixed: '#c3f400'
  tertiary-fixed-dim: '#abd600'
  on-tertiary-fixed: '#161e00'
  on-tertiary-fixed-variant: '#3c4d00'
  background: '#10131a'
  on-background: '#e1e2eb'
  surface-variant: '#32353c'
typography:
  h1:
    fontFamily: Space Grotesk
    fontSize: 40px
    fontWeight: '700'
    lineHeight: 48px
    letterSpacing: -0.02em
  h2:
    fontFamily: Space Grotesk
    fontSize: 32px
    fontWeight: '700'
    lineHeight: 40px
    letterSpacing: -0.01em
  h3:
    fontFamily: Space Grotesk
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
  body-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  label-caps:
    fontFamily: Space Grotesk
    fontSize: 12px
    fontWeight: '700'
    lineHeight: 16px
    letterSpacing: 0.1em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  base: 8px
  container-padding: 24px
  element-gap: 16px
  section-margin: 40px
---

## Brand & Style

The visual identity of the design system is anchored in "Electric Decision-Making." It targets a Gen Z audience that values speed, clarity, and a "digital-first" aesthetic. The brand personality is high-energy, confident, and slightly futuristic.

The design system utilizes a **Glassmorphism** style mixed with **High-Contrast** accents. This approach creates a sense of depth and hierarchy without relying on traditional skeuomorphism. It leverages frosted-glass surfaces to maintain a lightweight feel against a deep, immersive background, ensuring that the interface feels like a high-end digital tool rather than a static document.

## Colors

The design system is natively designed for **Dark Mode**. The palette is built on a "Deep Space" foundation to allow neon accents to pop with maximum vibrance.

- **Backgrounds:** Use the Deep Navy (#0B0E14) for the base layer. Surface layers use a slightly lighter navy with transparency for glass effects.
- **Accents:** 
    - **Electric Purple** is the primary action color, used for main buttons and brand moments.
    - **Neon Teal** acts as the secondary color, ideal for success states, secondary interactive elements, and progress indicators.
    - **Bright Lime** is the tertiary highlight, used sparingly for critical alerts, high-priority notifications, or specific "winner" states in decision logic.
- **Contrast:** Ensure all text on neon backgrounds uses the neutral dark color to maintain high legibility.

## Typography

This design system uses a dual-font strategy to balance technical edge with human approachability.

- **Headings:** **Space Grotesk** provides a geometric, futuristic feel. Use heavy weights (Bold/700) for headlines to create a strong visual anchor. The slight "ink-trap" aesthetic of this font appeals to the technical sensibilities of a younger audience.
- **Body & UI:** **Plus Jakarta Sans** is used for all functional text. It is highly legible at small sizes and maintains a friendly, soft tone that balances the sharpness of the headings.
- **Hierarchy:** Use uppercase Space Grotesk for small labels and utility text to create a "dashboard" look.

## Layout & Spacing

The design system follows a **Fluid Grid** model optimized for mobile-first experiences. It uses an 8px rhythmic scale to ensure mathematical consistency across all components.

- **Margins:** Standard side margins are set to 24px to provide "breathing room" against the vibrant UI elements.
- **Stacking:** Use 16px gaps for related items (like a list of chips) and 40px margins between major functional sections.
- **Safe Areas:** Ensure all glassmorphic overlays respect hardware safe areas (notches/home indicators) with a minimum 16px buffer.

## Elevation & Depth

Depth in this design system is achieved through **Glassmorphism** and **Luminescence** rather than standard drop shadows.

- **Glass Layers:** Use a backdrop blur (20px to 40px) combined with a low-opacity white or navy fill (10-15%). 
- **Edges:** Every glass element must have a 1px "inner glow" or "sheen" border on its top and left edges to simulate light hitting the glass.
- **Glows:** High-priority elements (like an active slider handle or a primary button) should use an outer glow (diffusion) matching their neon color instead of a black shadow. This creates the "Neon" effect.

## Shapes

The shape language is defined by **Large Radius** geometry. This design system avoids sharp corners to maintain a playful and modern feel.

- **Standard Containers:** Use 1rem (16px) for cards and main UI blocks.
- **Interactive Elements:** Buttons, chips, and input fields should use a 1.5rem (24px) radius or be fully pill-shaped.
- **Glass Sheets:** Modals and bottom sheets should feature a large 2rem (32px) radius on the top corners to emphasize the soft, premium glass aesthetic.

## Components

Components in the design system are built to be tactile and visually reactive.

- **Interactive Chips:** These should be pill-shaped with a semi-transparent glass background. When selected, the chip should transition to a solid neon fill (Electric Purple) with a slight outer glow.
- **Elegant Sliders:** The track should be a thin, dark line with a high-contrast background. The handle (thumb) is a large, glowing circle in Neon Teal. As the user slides, the "filled" portion of the track should pulse with color.
- **Sleek Progress Bars:** These utilize a "neon tube" look. The container is a dark, recessed track, while the progress indicator is a vibrant gradient (Purple to Teal) with a blurred "glow" layer underneath it to simulate light emission.
- **Glass Cards:** The primary container for content. Features a subtle 1px border and a backdrop blur. All cards must have high-contrast typography to ensure readability against dynamic backgrounds.
- **Decision Buttons:** Main CTAs should use a "stacked" approach—a solid neon color background with a bold, dark label for maximum punch.