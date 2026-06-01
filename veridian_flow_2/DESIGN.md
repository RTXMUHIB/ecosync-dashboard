---
name: Veridian Flow
colors:
  surface: '#0e1322'
  surface-dim: '#0e1322'
  surface-bright: '#343949'
  surface-container-lowest: '#090e1c'
  surface-container-low: '#161b2b'
  surface-container: '#1a1f2f'
  surface-container-high: '#25293a'
  surface-container-highest: '#2f3445'
  on-surface: '#dee1f7'
  on-surface-variant: '#b9cbb9'
  inverse-surface: '#dee1f7'
  inverse-on-surface: '#2b3040'
  outline: '#849585'
  outline-variant: '#3b4b3d'
  surface-tint: '#00e479'
  primary: '#f1ffef'
  on-primary: '#003919'
  primary-container: '#00ff88'
  on-primary-container: '#007139'
  inverse-primary: '#006d37'
  secondary: '#98cbff'
  on-secondary: '#003354'
  secondary-container: '#00a2fd'
  on-secondary-container: '#003558'
  tertiary: '#fffaf9'
  on-tertiary: '#68000b'
  tertiary-container: '#ffd5d1'
  on-tertiary-container: '#c01c27'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#60ff99'
  primary-fixed-dim: '#00e479'
  on-primary-fixed: '#00210c'
  on-primary-fixed-variant: '#005228'
  secondary-fixed: '#cfe5ff'
  secondary-fixed-dim: '#98cbff'
  on-secondary-fixed: '#001d33'
  on-secondary-fixed-variant: '#004a77'
  tertiary-fixed: '#ffdad7'
  tertiary-fixed-dim: '#ffb3ae'
  on-tertiary-fixed: '#410004'
  on-tertiary-fixed-variant: '#930014'
  background: '#0e1322'
  on-background: '#dee1f7'
  surface-variant: '#2f3445'
typography:
  display-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 48px
    fontWeight: '700'
    lineHeight: '1.1'
    letterSpacing: 0.02em
  headline-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 32px
    fontWeight: '600'
    lineHeight: '1.2'
    letterSpacing: 0.01em
  headline-lg-mobile:
    fontFamily: Plus Jakarta Sans
    fontSize: 24px
    fontWeight: '600'
    lineHeight: '1.2'
    letterSpacing: 0.01em
  headline-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 24px
    fontWeight: '500'
    lineHeight: '1.3'
    letterSpacing: 0.01em
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
    letterSpacing: '0'
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.6'
    letterSpacing: '0'
  label-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '600'
    lineHeight: '1.2'
    letterSpacing: 0.05em
  label-sm:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '500'
    lineHeight: '1.2'
    letterSpacing: 0.05em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  unit: 8px
  container-padding-desktop: 40px
  container-padding-mobile: 20px
  gutter: 24px
  card-gap: 24px
---

## Brand & Style

The design system embodies a "Luxury Tech" aesthetic, tailored for high-end resource management and environmental monitoring. It targets a sophisticated audience that values precision, exclusivity, and a futuristic outlook.

The style is a disciplined hybrid of **Glassmorphism** and **Neomorphism**. It moves away from flat layouts toward a dimensional, tactile environment where data feels suspended in a liquid, high-tech space. The emotional response should be one of calm control, clarity through depth, and premium technical excellence.

Key characteristics include:
- **Optical Depth:** Extensive use of background blurs (20px-30px) to simulate thick, crystalline surfaces.
- **Micro-Detail:** 0.5px "hairline" borders and subtle inner shadows to define edges.
- **Luminosity:** Accent colors are treated as light sources, casting soft glows onto the deep navy environment.

## Colors

The palette is anchored by a deep, expansive navy (#0A0F1E), providing a void-like canvas for luminous elements.

- **Primary (Luminous Emerald):** Used for energy metrics and positive states. It should always be accompanied by a soft green glow (`drop-shadow` or `box-shadow`) to emphasize its "active" nature.
- **Secondary (Crystal Cerulean):** Represents fluid systems and water management, utilized for secondary actions and data visualizations.
- **Alert (Sunset Ember):** Reserved for critical warnings and errors, providing a high-contrast tension against the cool background.
- **Neutral:** A range of semi-transparent whites are used to create the "Glass" effect, ensuring the background color remains the dominant visual foundation.

## Typography

This design system utilizes **Plus Jakarta Sans** for headlines to provide a modern, high-contrast personality, while **Inter** is used for body copy and data labels to maintain utilitarian precision.

Generous letter spacing is applied to all heading levels and uppercase labels to evoke a sense of premium "breathing room." Typography hierarchy is driven by weight shifts—use Bold and Semi-Bold for structural titles, and Regular for descriptions. For data-heavy views, use `label-md` for headers to distinguish them from interactive content.

## Layout & Spacing

The layout follows a 12-column fluid grid for desktop and a 4-column grid for mobile. To maintain the luxury feel, the system favors generous margins and substantial white space (or "empty navy space") between glass components.

Spacing is based on an 8px modular scale. Components should be grouped within glass containers with internal padding of 24px or 32px to allow the background blur effect to be visible around the content. On mobile, margins are reduced, but the 24px corner radius of cards is maintained to keep the shape language consistent.

## Elevation & Depth

Hierarchy is established through transparency and blur rather than traditional drop shadows.

- **Level 1 (Base):** The #0A0F1E navy background.
- **Level 2 (Glass Cards):** Surfaces with `backdrop-filter: blur(25px)`, a 0.5px white border at 12% opacity, and a subtle inner shadow (white, 5% opacity) at the top edge to simulate light hitting the thickness of the glass.
- **Level 3 (Interactive/Floating):** Higher transparency and a soft "glow" (using `box-shadow: 0 0 20px rgba(0, 255, 136, 0.2)`) to indicate active or primary elements.

Shadows are rarely black; they are instead "deep navy" or "tinted" by the primary accent colors.

## Shapes

The design system uses a sophisticated **Rounded** language. 

- **Primary Cards:** 24px (`rounded-xl` / 1.5rem equivalent) to emphasize the soft, premium nature of the glass.
- **Buttons & Inputs:** 12px to 16px to maintain a distinction between the container and the control.
- **Icons:** Use thin-stroke (1px - 1.5px) line art with subtle rounded caps to match the UI's geometry.

## Components

### Buttons
Primary buttons feature a glass-like gradient (Primary Color to a slightly darker shade) with a `1px` inner glow and a soft outer drop-shadow of the same color. Secondary buttons use the standard glass card treatment with high-contrast text.

### Cards
All cards must implement `backdrop-filter: blur(20px)`. The borders are strictly 0.5px width. For data visualization cards, ensure the charts also use the Primary and Secondary accent colors with subtle glow effects on the lines/points.

### Input Fields
Inputs are "hollow" glass frames. When focused, the 0.5px border transitions from 12% white to 100% Primary Emerald, accompanied by a micro-glow.

### Chips & Tags
Small, pill-shaped elements with high-transparency backgrounds. They serve as secondary indicators without breaking the visual flow of the glass surfaces.

### Icons
High-detail, thin-stroke line art. Icons should be monochrome (White/Grey) by default, turning into the Primary Emerald color only when indicating an active state or success.