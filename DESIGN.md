---
name: Obsidian Agency
colors:
  surface: '#131315'
  surface-dim: '#131315'
  surface-bright: '#39393b'
  surface-container-lowest: '#0e0e10'
  surface-container-low: '#1c1b1d'
  surface-container: '#201f22'
  surface-container-high: '#2a2a2c'
  surface-container-highest: '#353437'
  on-surface: '#e5e1e4'
  on-surface-variant: '#d0c5af'
  inverse-surface: '#e5e1e4'
  inverse-on-surface: '#313032'
  outline: '#99907c'
  outline-variant: '#4d4635'
  surface-tint: '#e9c349'
  primary: '#f2ca50'
  on-primary: '#3c2f00'
  primary-container: '#d4af37'
  on-primary-container: '#554300'
  inverse-primary: '#735c00'
  secondary: '#c8c5ca'
  on-secondary: '#303033'
  secondary-container: '#47464a'
  on-secondary-container: '#b6b4b8'
  tertiary: '#d0cdd1'
  on-tertiary: '#303033'
  tertiary-container: '#b4b2b6'
  on-tertiary-container: '#454548'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#ffe088'
  primary-fixed-dim: '#e9c349'
  on-primary-fixed: '#241a00'
  on-primary-fixed-variant: '#574500'
  secondary-fixed: '#e4e1e6'
  secondary-fixed-dim: '#c8c5ca'
  on-secondary-fixed: '#1b1b1e'
  on-secondary-fixed-variant: '#47464a'
  tertiary-fixed: '#e4e1e5'
  tertiary-fixed-dim: '#c8c6c9'
  on-tertiary-fixed: '#1b1b1e'
  on-tertiary-fixed-variant: '#47464a'
  background: '#131315'
  on-background: '#e5e1e4'
  surface-variant: '#353437'
typography:
  display:
    fontFamily: Geist
    fontSize: 48px
    fontWeight: '600'
    lineHeight: '1.1'
    letterSpacing: -0.04em
  headline-lg:
    fontFamily: Geist
    fontSize: 32px
    fontWeight: '600'
    lineHeight: '1.2'
    letterSpacing: -0.03em
  headline-lg-mobile:
    fontFamily: Geist
    fontSize: 24px
    fontWeight: '600'
    lineHeight: '1.2'
    letterSpacing: -0.02em
  headline-md:
    fontFamily: Geist
    fontSize: 20px
    fontWeight: '500'
    lineHeight: '1.4'
    letterSpacing: -0.02em
  body-lg:
    fontFamily: Geist
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.6'
    letterSpacing: -0.01em
  body-md:
    fontFamily: Geist
    fontSize: 14px
    fontWeight: '400'
    lineHeight: '1.5'
    letterSpacing: '0'
  label-md:
    fontFamily: Geist
    fontSize: 12px
    fontWeight: '500'
    lineHeight: '1'
    letterSpacing: 0.05em
  mono:
    fontFamily: Geist
    fontSize: 13px
    fontWeight: '400'
    lineHeight: '1.5'
    letterSpacing: '0'
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  unit: 4px
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 40px
  2xl: 64px
  gutter: 24px
  margin: 32px
---

## Brand & Style

The design system is engineered for high-performance agency environments where clarity, speed, and executive-level polish are paramount. The brand personality is authoritative yet invisible, serving as a sophisticated canvas for complex data and creative workflows.

The design style is **Hyper-Minimalist Glassmorphism**. It draws inspiration from modern developer tools and high-end productivity software, prioritizing structural integrity and subtle depth over decorative flourishes. The interface relies on ultra-thin geometry, precise alignment, and a strict monochrome foundation, punctuated by a singular metallic accent to signify intelligence and high-value actions.

**Emotional Response:**
- **Calculated:** Every element feels intentional and precisely placed.
- **Quiet:** The UI recedes to let the user's work take center stage.
- **Elite:** The materials and finishes evoke the feel of premium hardware or luxury horology.

## Colors

The palette is rooted in a deep matte ecosystem to minimize eye strain and maximize focus. 

- **Surface Primary (#09090b):** The foundation of the interface. A true deep matte black.
- **Surface Secondary (#18181b):** Used for elevated containers, sidebars, and card backgrounds.
- **Border/Stroke (rgba(255, 255, 255, 0.1)):** The primary separator. It should be a 1px solid line that provides structure without visual weight.
- **Luxury Accent (#D4AF37):** A muted gold reserved for AI-driven insights, primary calls to action, and premium status indicators. This color should never glow; it should be applied as a solid or a subtle brushed-metal gradient.
- **Typography:** Primary text uses White (#FFFFFF) at 90% opacity, Secondary text at 50% opacity, and Tertiary/Disabled at 30%.

## Typography

This design system utilizes **Geist** for its technical precision and humanist readability. The typographic hierarchy is built on generous vertical rhythm and tight letter-spacing for large displays to maintain a "locked-in" professional aesthetic.

- **Scale:** Use a modular scale where the body-md (14px) is the workhorse for all data entry and density-heavy views.
- **Weight:** Reserve 600 (Semi-bold) for headlines and 500 (Medium) for UI labels. Regular (400) is used for all long-form body text.
- **Micro-copy:** Use the `label-md` for small metadata, applying a slight tracking increase (5%) to ensure legibility in all-caps scenarios.

## Layout & Spacing

The layout philosophy is based on a **strict 4px grid system** ensuring every element is mathematically aligned. 

- **Grid Model:** Use a 12-column fluid grid for main content areas with 24px gutters.
- **Sidebars:** Fixed-width sidebars (default 240px or 64px collapsed) provide a stable anchor for navigation.
- **Whitespace:** Use "Generous Padding" (24px - 40px) between major functional sections to prevent the dark interface from feeling cramped or claustrophobic.
- **Mobile:** Transition to a single-column layout with 16px side margins. Horizontal scrolling "ribbons" are preferred over long vertical lists for dashboard widgets.

## Elevation & Depth

Depth in this design system is created through **Transparency and Refraction** rather than traditional shadows.

- **The Glass Layer:** Use `backdrop-blur(12px)` with a `rgba(255, 255, 255, 0.03)` fill for floating elements like dropdowns, modals, and navigation bars.
- **Stacking:** 
    - **Base:** #09090b (Matte foundation).
    - **Surface:** #18181b (Cards, containers).
    - **Overlay:** Glassmorphic layers with a 1px white/10 border.
- **Shadows:** Only use shadows for high-level overlays (Modals). Use a singular, ultra-diffused black shadow: `0 20px 40px rgba(0,0,0,0.4)`. No shadows on standard buttons or cards; use border-color changes to indicate focus or elevation.

## Shapes

The shape language is **Soft (0.25rem / 4px)**. This creates a crisp, architectural feel that aligns with the professional nature of agency work.

- **Small Components:** Checkboxes, tags, and small buttons use a 4px radius.
- **Medium Components:** Cards and input fields use a 8px radius (`rounded-lg`).
- **Large Components:** Modals and main dashboard panels use a 12px radius (`rounded-xl`).
- **Icons:** Use linear, 2px stroke icons with slightly rounded caps to match the UI's geometry.

## Components

### Buttons
- **Primary:** Subtle linear gradient (Top: #D4AF37 to Bottom: #B8962E). White text for high contrast. 
- **Secondary:** Transparent background with a 1px White/10 border. On hover, background shifts to White/5.
- **Ghost:** No border or background. Only text/icon. Used for low-priority actions in toolbars.

### Input Fields
- **Default:** Background of #18181b, 1px White/10 border. 
- **Focus:** Border color shifts to White/20 or Muted Gold (#D4AF37) for AI-specific inputs. No "glow" effect—just a clean border transition.

### Cards
- **Structure:** 1px White/10 border, #18181b background. 
- **Interactive:** On hover, the border-color should subtly brighten to White/20.

### Chips & Tags
- **Style:** Compact, 12px font, uppercase. Use a solid #27272a background or a subtle Gold tint for "AI-Generated" status.

### Progress & Loading
- **Style:** Use thin 2px lines. Avoid circular "spinners" where possible; use horizontal indeterminate "shimmer" lines across the top of containers to maintain the system's linear aesthetic.

### AI Operations
- Components performing AI tasks should feature the **Light Bronze** accent as a 1px border or a subtle top-edge highlight to distinguish them from standard CRUD operations.