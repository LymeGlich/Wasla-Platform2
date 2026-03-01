# Design System: Wasla Premium

## 1. Typography System
- **Sans-serif (English/Interface):** 'Plus Jakarta Sans'
- **Sans-serif (Arabic/Interface):** 'Cairo'
- **Scale:**
  - `text-xs`: 0.75rem (12px) - Overline, small captions
  - `text-sm`: 0.875rem (14px) - Secondary text, labels
  - `text-base`: 1rem (16px) - Body text
  - `text-lg`: 1.125rem (18px) - Large body, lead
  - `text-xl`: 1.25rem (20px) - Section headers
  - `text-2xl`: 1.5rem (24px) - Page headers
  - `text-4xl`: 2.25rem (36px) - Hero sub-headers
  - `text-6xl`: 3.75rem (60px) - Hero primary headers

## 2. Color Language
- **Primary (Emerald):** `hsl(161 94% 30%)` - Growth, Trust, Action
- **Background:** `hsl(0 0% 100%)` (Light) / `hsl(240 10% 3.9%)` (Dark)
- **Surface (Card):** `hsl(0 0% 100%)` with subtle borders
- **Accent:** `hsl(161 94% 30% / 0.1)` - Soft highlights

## 3. Spatial Composition
- **Grid:** 12-column responsive grid
- **Spacing Scale:** 4px (1 unit)
  - `p-4`: 16px (Small components)
  - `p-6`: 24px (Standard cards)
  - `p-10`: 40px (Section containers)
- **Alignment:** Optical centering for hero elements, strictly aligned grids for dashboards.

## 4. Depth & Layering
- **Level 0:** Background
- **Level 1 (Surface):** Cards with `border-border/50` and `shadow-sm`
- **Level 2 (Elevated):** Hover states with `shadow-xl` and `translate-y-[-4px]`
- **Level 3 (Overlay):** Modals/Dialogs with `backdrop-blur-md` and `shadow-2xl`

## 5. Component Strategy
- **Buttons:** 2xl rounded (16px), bold tracking, active scale effect.
- **Inputs:** Soft borders, focus rings with 20% opacity primary color.
- **Cards:** Extremely rounded (2.5rem), glassmorphism where appropriate.
