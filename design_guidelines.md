# Design Guidelines: AI Image Generation Studio

## Design Approach

**Selected Approach**: Design System + Industry Reference Hybrid
- **Primary System**: Modern utility-first approach inspired by Linear's clean aesthetics
- **Visual References**: Midjourney, DALL-E, and Canva for image generation UX patterns
- **Justification**: This is a utility-focused creative tool requiring both functional clarity and visual sophistication to showcase generated imagery

**Core Design Principles**:
1. Canvas-first layout that prioritizes the generated image as the hero element
2. Tool-focused UI with clear provider controls and generation parameters
3. Immediate visual feedback for size selection and generation status
4. Professional, studio-quality presentation with dark theme optimized for creative work

---

## Color Palette

**Dark Mode Primary** (Default):
- Background Base: 220 15% 8%
- Surface: 220 15% 12%
- Surface Elevated: 220 15% 16%
- Border: 220 15% 24%
- Text Primary: 220 15% 95%
- Text Secondary: 220 10% 65%

**Brand & Accent Colors**:
- Primary Brand: 255 85% 60% (vibrant coral-pink for AI/creative energy)
- Primary Hover: 255 85% 55%
- Secondary: 200 95% 65% (electric cyan for contrast)
- Success: 142 76% 45%
- Warning: 38 92% 50%
- Error: 0 84% 60%

**Provider-Specific Colors**:
- Gemini: 210 100% 60% (Google blue)
- OpenAI: 160 75% 50% (teal green)
- Custom Key: 280 65% 60% (purple)

---

## Typography

**Font Stack**:
- Primary: 'Inter', system-ui, sans-serif (via Google Fonts CDN)
- Monospace: 'JetBrains Mono', monospace (for API keys, technical data)

**Type Scale**:
- Hero/Title: text-4xl font-bold (36px)
- Section Headers: text-2xl font-semibold (24px)
- Body Large: text-base font-medium (16px)
- Body: text-sm (14px)
- Caption: text-xs font-medium (12px)
- Technical: text-xs font-mono (12px monospace)

---

## Layout System

**Spacing Primitives**: Use Tailwind units of 2, 4, 6, 8, 12, 16, 24
- Tight spacing: p-2, gap-2 (component internals)
- Standard spacing: p-4, gap-4, m-6 (cards, sections)
- Generous spacing: p-8, gap-8, my-12 (major sections)
- Large spacing: py-16, px-24 (container padding)

**Grid Structure**:
- Container: max-w-7xl mx-auto
- Two-column layout: Left sidebar (320px) + Main canvas (flex-1)
- Sidebar sticky positioning for controls while canvas scrolls

---

## Component Library

### Navigation & Header
- Top bar with app logo/name, provider status indicator, settings menu
- Height: h-16
- Background: bg-surface with border-b
- Fixed positioning with backdrop blur

### Provider Selection Panel
- Three large button cards (grid-cols-1 gap-4)
- Each card shows provider logo, name, key status (server/user), active state
- Active provider: ring-2 ring-primary with elevated shadow
- Icon integration: Use Heroicons for UI controls

### Size Selection Toggle
- Segmented control with two options (1500×500 and 512×512)
- Visual representation: Small icons showing aspect ratio
- Active state: bg-primary text-white
- Inactive: bg-surface-elevated text-secondary

### Image Preview Canvas
**Dynamic Preview Container**:
- 1500×500 mode: Wide rectangular preview (aspect-[3/1] max-w-full)
- 512×512 mode: Square preview (aspect-square max-w-md mx-auto)
- Border: border-2 border-dashed border-border
- Background: Checkered pattern for transparency indication
- Drop shadow: shadow-2xl for depth
- Empty state: Centered placeholder icon with "Generate or upload to begin"

### Prompt Input Area
- Large textarea: min-h-32 with auto-resize
- Floating label design
- Character counter (bottom-right)
- Background: bg-surface-elevated
- Focus state: ring-2 ring-primary

### Action Buttons
**Primary Generate Button**:
- Full-width rounded-lg py-4
- Gradient background using brand colors
- Loading state: Animated gradient shimmer
- Icon: Sparkles/wand from Heroicons

**Secondary Actions**:
- Upload Image: Outlined button with upload icon
- Remove Background: Brand-colored with scissors icon
- Download: Icon-only button (download icon)

### API Key Input Modal
- Centered overlay modal (max-w-md)
- Dark overlay: bg-black/60 backdrop-blur
- Input field with show/hide toggle (eye icon)
- Provider selection dropdown
- Save button: Primary styling

### Status & Feedback
**Generation Status Indicator**:
- Progress bar with gradient animation
- Status text: "Generating with [Provider]..." 
- Estimated time remaining
- Success/Error toast notifications (top-right)

---

## Animations

**Minimal, Purposeful Motion**:
- Fade-in for generated images: opacity 0→1 (300ms ease-out)
- Size preview transition: transform scale (200ms ease-in-out)
- Button hover: subtle scale(1.02) (150ms)
- Modal appearance: fade + scale from 95% (200ms)
- Loading spinner: Smooth rotation for generate button

---

## Images & Visual Assets

**Icons**: Heroicons via CDN
- Interface icons: outline variant
- Action buttons: solid variant for emphasis

**Generated Image Display**:
- Main canvas always shows latest generation
- Previous generations in a thumbnail strip below (horizontal scroll)
- Thumbnail size: 80×80 with 2px border
- Active thumbnail: border-primary

**Empty States**:
- Upload icon centered in preview canvas
- Subtle background gradient in canvas area
- Instructional text: "Select size and provider to generate"

---

## Interaction Patterns

**Provider Flow**:
1. User selects provider → Card highlights with ring
2. If server key missing → Show "Use your own key" prompt
3. User enters key → Modal appears → Save → Return to canvas

**Generation Flow**:
1. User enters prompt + selects size
2. Preview canvas adjusts dimensions instantly
3. Click generate → Button shows loading state
4. Image fades in when ready
5. Previous image moves to thumbnail strip

**Upload Flow**:
1. Click upload or drag-drop to canvas
2. Image loads into preview at selected size
3. Prompt field pre-fills with "Edit this image: "
4. User can modify prompt or change size (stretches image)

**Background Removal**:
1. Generated/uploaded image visible in canvas
2. Click "Turn into Sticker" button
3. Processing indicator overlay
4. Result shows checkered background through transparent areas

---

## Responsive Behavior

**Desktop (lg+)**: Full two-column layout
**Tablet (md)**: Sidebar collapses to drawer, canvas full-width
**Mobile (base)**: Stacked vertical layout, simplified controls

Maintain dark theme across all breakpoints with consistent spacing rhythm.