---
name: WealthGuard AI
colors:
  surface: '#101415'
  surface-dim: '#101415'
  surface-bright: '#363a3b'
  surface-container-lowest: '#0b0f10'
  surface-container-low: '#191c1e'
  surface-container: '#1d2022'
  surface-container-high: '#272a2c'
  surface-container-highest: '#323537'
  on-surface: '#e0e3e5'
  on-surface-variant: '#c5c6cd'
  inverse-surface: '#e0e3e5'
  inverse-on-surface: '#2d3133'
  outline: '#8f9097'
  outline-variant: '#44474d'
  surface-tint: '#b9c7e4'
  primary: '#b9c7e4'
  on-primary: '#233148'
  primary-container: '#0a192f'
  on-primary-container: '#74829d'
  inverse-primary: '#515f78'
  secondary: '#40e56c'
  on-secondary: '#003912'
  secondary-container: '#02c953'
  on-secondary-container: '#004d1b'
  tertiary: '#38debb'
  on-tertiary: '#00382d'
  tertiary-container: '#001e17'
  on-tertiary-container: '#00937a'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#d6e3ff'
  primary-fixed-dim: '#b9c7e4'
  on-primary-fixed: '#0d1c32'
  on-primary-fixed-variant: '#39475f'
  secondary-fixed: '#69ff87'
  secondary-fixed-dim: '#3ce36a'
  on-secondary-fixed: '#002108'
  on-secondary-fixed-variant: '#00531e'
  tertiary-fixed: '#5ffbd6'
  tertiary-fixed-dim: '#38debb'
  on-tertiary-fixed: '#002019'
  on-tertiary-fixed-variant: '#005142'
  background: '#101415'
  on-background: '#e0e3e5'
  surface-variant: '#323537'
typography:
  display-lg:
    fontFamily: Inter
    fontSize: 48px
    fontWeight: '700'
    lineHeight: 56px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Inter
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 40px
    letterSpacing: -0.01em
  headline-lg-mobile:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
  title-md:
    fontFamily: Inter
    fontSize: 20px
    fontWeight: '500'
    lineHeight: 28px
  body-lg:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  body-sm:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  label-mono:
    fontFamily: JetBrains Mono
    fontSize: 12px
    fontWeight: '500'
    lineHeight: 16px
    letterSpacing: 0.05em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  base: 4px
  xs: 8px
  sm: 16px
  md: 24px
  lg: 40px
  xl: 64px
  gutter: 16px
  margin-mobile: 20px
  margin-desktop: 120px
---

## Brand & Style
The design system is engineered for a premium AI-driven financial experience, blending institutional trust with high-tech precision. It targets high-net-worth individuals and tech-savvy investors who demand clarity and sophisticated automation.

The style is **Modern Minimalism** with a focus on high-density information presented through a clean, mobile-first lens. Drawing inspiration from top-tier fintech platforms, the interface utilizes generous whitespace, microscopic attention to detail, and a "living" UI that reacts to market changes. The emotional response is one of calm authority and proactive intelligence.

## Colors
This design system uses a sophisticated dark-mode default to emphasize the "WealthGuard" security aspect.

- **Primary (Deep Navy):** Used for the core background and branding elements to establish depth and stability.
- **Secondary (Vibrant Green):** Reserved exclusively for growth indicators, primary action buttons, and successful AI confirmations.
- **Tertiary (Teal/Cyan):** Used for data visualization accents and highlighting AI-driven insights.
- **Surface Tiers:** Backgrounds transition from `#0A192F` (base) to `#112240` (cards) to provide structural hierarchy without heavy borders.

## Typography
The system relies on **Inter** for its neutral, highly legible characteristics, ensuring financial data is the hero. We introduce **JetBrains Mono** for secondary labels and technical data points (tickers, timestamps, crisis levels) to evoke a sense of algorithmic precision.

Hierarchy is established through weight and scale rather than decorative fonts. On mobile, headlines are tightened to prevent excessive scrolling while maintaining a "bold" editorial feel for portfolio totals.

## Layout & Spacing
This design system follows a **Fixed-Fluid hybrid grid**. 
- **Mobile:** A single-column layout with 20px side margins. Cards utilize the full width to maximize data real estate.
- **Desktop:** A 12-column grid centered in the viewport, maxing at 1440px. 
- **Rhythm:** An 8pt grid system governs all spacing. Vertical rhythm is strictly enforced to keep data-heavy dashboards feeling organized and intentional.

## Elevation & Depth
Depth is achieved through **Tonal Layering** and **Micro-Borders**. 
- **Level 0 (Background):** Deep Navy `#0A192F`.
- **Level 1 (Cards):** Surface `#112240` with a 1px inner border of `rgba(255, 255, 255, 0.05)` to define edges against the dark background.
- **Floating Elements:** Modals and tooltips use a soft, 20% opacity black shadow with a 32px blur to separate them from the dashboard.
- **Glassmorphism:** Bottom navigation bars and top headers use a subtle backdrop-blur (12px) with a semi-transparent Navy tint to maintain context while scrolling.

## Shapes
The design system utilizes **Rounded** geometry (8px / 0.5rem) to soften the "cold" nature of financial data. 
- **Standard Cards:** 16px (rounded-lg) for a modern, mobile-friendly container feel.
- **Buttons:** 8px (standard) for a professional, sturdy appearance.
- **Crisis Meter:** Uses a semi-circular track with perfectly rounded caps to feel more like a physical instrument.

## Components
- **Primary Buttons:** High-contrast Vibrant Green with Deep Navy text. Use `fontWeight: 600` for clarity.
- **Sleek Cards:** Interactive containers with no external shadows; use subtle hover states that lighten the background hex by 5%.
- **Interactive Charts:** Line charts use the Tertiary Teal with a gradient fill (10% opacity) beneath the stroke. Points should glow on hover.
- **Crisis Meter:** A radial or linear gauge tracking risk. Transitions from Vibrant Green (Safe) to Warning Orange to Crisis Red. Labels for the meter must use `label-mono`.
- **Status Indicators:** Small, pulsing dots for "Live" data feeds. Use Green for active and Gray for offline.
- **Input Fields:** Darker than the card background, using a 1px border that glows Vibrant Green when focused.