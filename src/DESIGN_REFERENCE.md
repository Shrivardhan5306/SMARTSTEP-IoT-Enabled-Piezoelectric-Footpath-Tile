# 🎨 SMARTSTEP Design Reference Guide

Quick visual reference for SMARTSTEP app design system when running in VS Code.

---

## 🌈 Color Palette

### Primary Colors
```css
--primary-green:   #28a745  /* Success, Energy, Active States */
--secondary-blue:  #007bff  /* Information, Controls */
--accent-teal:     #20c997  /* Highlights, Gradients */
```

### Background Colors
```css
--background:      #ffffff  /* Main background */
--card-bg:         #ffffff  /* Card backgrounds */
--input-bg:        #f8f9fa  /* Input fields */
--muted-bg:        #f8f9fa  /* Muted sections */
```

### Text Colors
```css
--text-primary:    #212529  /* Headings, main content */
--text-secondary:  #6c757d  /* Descriptions, labels */
--text-muted:      #adb5bd  /* Timestamps, helper text */
```

### Border Colors
```css
--border-light:    #e9ecef  /* Card borders, dividers */
--border-gray:     #dee2e6  /* Input borders */
```

### Status Colors
```css
--success:         #28a745  /* Active, completed */
--warning:         #ffc107  /* Battery warnings */
--danger:          #dc3545  /* Errors, offline */
--info:            #17a2b8  /* Information */
```

---

## 📐 Spacing Scale

```css
--spacing-1:  0.25rem  /* 4px  - Tight spacing */
--spacing-2:  0.5rem   /* 8px  - Small gaps */
--spacing-3:  0.75rem  /* 12px - Medium gaps */
--spacing-4:  1rem     /* 16px - Standard spacing */
--spacing-6:  1.5rem   /* 24px - Large spacing */
--spacing-8:  2rem     /* 32px - Extra large */
```

Common Usage:
- `p-4` = 16px padding (standard card padding)
- `gap-4` = 16px gap between elements
- `gap-6` = 24px gap between sections
- `mb-2` = 8px margin bottom (label spacing)
- `mb-4` = 16px margin bottom (section spacing)

---

## 🔤 Typography

### Font Families
```css
font-family: 'Inter', 'Roboto', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
```

### Font Sizes (Controlled by globals.css)
- **Headings (h1)**: 2.5rem (40px) - Splash screen title
- **Headings (h2)**: 1.5rem (24px) - Screen titles
- **Body Text**: 1rem (16px) - Main content
- **Small Text**: 0.875rem (14px) - Descriptions
- **Tiny Text**: 0.75rem (12px) - Timestamps, metadata

### Font Weights
- **400** (Normal): Body text, inputs
- **500** (Medium): Labels, buttons, emphasis
- **700** (Bold): Headings, metrics

---

## 🎯 Component Styles

### Cards
```css
.card {
  background: #ffffff;
  border-radius: 1rem;      /* rounded-2xl */
  border: 1px solid #e9ecef;
  box-shadow: 0 4px 6px rgba(0,0,0,0.1);  /* shadow-md */
  padding: 1rem;            /* p-4 */
}

.card:hover {
  transform: scale(1.05);
  box-shadow: 0 10px 15px rgba(0,0,0,0.15);  /* shadow-lg */
}
```

### Buttons
```css
.button-primary {
  background: linear-gradient(to right, #28a745, #007bff);
  color: #ffffff;
  padding: 0.75rem 1.5rem;
  border-radius: 0.75rem;   /* rounded-xl */
  font-weight: 500;
}

.button-primary:hover {
  background: linear-gradient(to right, #218838, #0056b3);
}
```

### Inputs
```css
.input {
  background: #f8f9fa;
  border: 1px solid #e9ecef;
  border-radius: 0.5rem;    /* rounded-lg */
  padding: 0.75rem 1rem;
  padding-left: 2.5rem;     /* For icon */
  font-size: 1rem;
}

.input:focus {
  outline: 2px solid #28a745;
  outline-offset: 2px;
}
```

### Icons
```css
.icon-circle {
  width: 2.5rem;            /* w-10 h-10 */
  height: 2.5rem;
  border-radius: 9999px;    /* rounded-full */
  display: flex;
  align-items: center;
  justify-content: center;
}

.icon-circle.green {
  background: rgba(40, 167, 69, 0.1);
}

.icon-circle.blue {
  background: rgba(0, 123, 255, 0.1);
}
```

---

## 📱 Screen Templates

### Splash Screen
```
┌─────────────────────────┐
│                         │
│   [Gradient Background] │
│     (Green → Blue)      │
│                         │
│    ●  [Pulse Rings]     │
│   ⚡  [Logo Circle]      │
│    ●  [White]           │
│                         │
│    SMARTSTEP            │
│    [White, 2.5rem]      │
│    ───────              │
│   Energy Harvesting     │
│   [White, 1.125rem]     │
│                         │
│    🌱 Harvesting...     │
│    [Badge]              │
│                         │
│    ◐  Loading...        │
│    [Spinner]            │
│                         │
└─────────────────────────┘
```

### Login Screen
```
┌─────────────────────────┐
│  [White Background]     │
│                         │
│    ⚡  [Logo Circle]     │
│   [Gradient Green/Blue] │
│                         │
│    SMARTSTEP            │
│    [Green, large]       │
│   Energy Harvesting IoT │
│   [Gray, small]         │
│                         │
│  ╔═══════════════════╗  │
│  ║ [White Card]      ║  │
│  ║                   ║  │
│  ║  Welcome Back     ║  │
│  ║                   ║  │
│  ║  📧 Email         ║  │
│  ║  [Input]          ║  │
│  ║                   ║  │
│  ║  🔒 Password      ║  │
│  ║  [Input]     👁   ║  │
│  ║                   ║  │
│  ║  [Sign In Button] ║  │
│  ║  [Green Gradient] ║  │
│  ║                   ║  │
│  ║  ─── Or ───       ║  │
│  ║                   ║  │
│  ║  [Google Button]  ║  │
│  ║                   ║  │
│  ║  Create account → ║  │
│  ║                   ║  │
│  ╚═══════════════════╝  │
│                         │
│  © 2025 SMARTSTEP       │
│                         │
└─────────────────────────┘
```

### Dashboard Screen
```
┌─────────────────────────┐
│  [White Background]     │
│                         │
│    SMARTSTEP Dashboard  │
│    [Green, large]  🔄   │
│   Main Tile - Hall      │
│   [Gray, small]         │
│   ● System Active       │
│   [Green dot, pulse]    │
│                         │
│  ╔═══╗ ╔═══╗ ╔═══╗     │
│  ║ 🦶 ║ ║ 🔋 ║ ║ ⚡ ║     │
│  ║Steps║ ║Batt║ ║Enrg║     │
│  ║     ║ ║    ║ ║    ║     │
│  ║1,234║ ║3.8V║ ║45.2J    │
│  ╚═══╝ ╚═══╝ ╚═══╝     │
│                         │
│  ╔═════════════════╗    │
│  ║ Device Status   ║    │
│  ║ [Info Card]     ║    │
│  ╚═════════════════╝    │
│                         │
│  ╔═════════════════╗    │
│  ║ Energy Chart    ║    │
│  ║ [Line Chart]    ║    │
│  ║ [Green Line]    ║    │
│  ╚═════════════════╝    │
│                         │
│ ─────────────────────   │
│ [Bottom Navigation]     │
│  🏠  📊  🎛  ⚙        │
└─────────────────────────┘
```

### Analytics Screen
```
┌─────────────────────────┐
│  [White Background]     │
│                         │
│  Energy Analytics  🔄   │
│  [Green, large]         │
│  Performance Insights   │
│  [Gray, small]          │
│                         │
│    🍃        🔋         │
│  [Green]   [Blue]       │
│ Eco-Friendly Energy Smart│
│                         │
│   [Dropdown: Week ▼]    │
│                         │
│  ╔═════════════════╗    │
│  ║ ● Energy vs Time║    │
│  ║ [Bar Chart]     ║    │
│  ║ [Green Bars]    ║    │
│  ╚═════════════════╝    │
│                         │
│  ╔═════════════════╗    │
│  ║ ● Correlation   ║    │
│  ║ [Scatter Chart] ║    │
│  ║ [Blue Dots]     ║    │
│  ╚═════════════════╝    │
│                         │
│  ╔═══════╗ ╔═══════╗   │
│  ║145.2J ║ ║ 20.7J ║   │
│  ║Weekly ║ ║ Daily ║   │
│  ╚═══════╝ ╚═══════╝   │
│                         │
│ ─────────────────────   │
│  🏠  📊  🎛  ⚙        │
└─────────────────────────┘
```

### Control Screen
```
┌─────────────────────────┐
│  [White Background]     │
│                         │
│   Remote Control        │
│   [Gray, large]         │
│   ESP32 Management      │
│   [Gray, small]         │
│                         │
│  ╔═════════════════╗    │
│  ║ 📡 Connection   ║    │
│  ║ ESP32_001    ●  ║    │
│  ╚═════════════════╝    │
│                         │
│  ╔═════════════════╗    │
│  ║ 💡 LED Control  ║    │
│  ║                 ║    │
│  ║ LED Mode    ⚪  ║    │
│  ║ [Switch]        ║    │
│  ║                 ║    │
│  ║ [On][Blink]     ║    │
│  ║ [Pulse][Rainbow]║    │
│  ║                 ║    │
│  ║ Brightness: 75% ║    │
│  ║ ▬▬▬▬▬▬▬○▬▬      ║    │
│  ║                 ║    │
│  ║ Color RGB:      ║    │
│  ║  R ▬○▬  128     ║    │
│  ║  G ▬▬○▬ 255     ║    │
│  ║  B ○▬▬▬   0     ║    │
│  ║                 ║    │
│  ║ Preview: ⬤      ║    │
│  ╚═════════════════╝    │
│                         │
│  ╔═════════════════╗    │
│  ║ 🔄 Sync Data    ║    │
│  ║ [Button]        ║    │
│  ╚═════════════════╝    │
│                         │
│ ─────────────────────   │
│  🏠  📊  🎛  ⚙        │
└─────────────────────────┘
```

### Settings Screen
```
┌─────────────────────────┐
│  [White Background]     │
│                         │
│      Settings           │
│      [Gray, large]      │
│   App Configuration     │
│   [Gray, small]         │
│                         │
│  ╔═════════════════╗    │
│  ║ 👤 User Profile ║    │
│  ║                 ║    │
│  ║  ⬤  John Doe    ║    │
│  ║ [Avatar Circle] ║    │
│  ║  john@email.com ║    │
│  ║  ID: SMART-001  ║    │
│  ╚═════════════════╝    │
│                         │
│  ╔═════════════════╗    │
│  ║ ⚙ Device        ║    │
│  ║                 ║    │
│  ║ 📡 WiFi     ●   ║    │
│  ║ Connected       ║    │
│  ║                 ║    │
│  ║ 🔔 Notifications║    │
│  ║ [Toggle] ON     ║    │
│  ╚═════════════════╝    │
│                         │
│  ╔═════════════════╗    │
│  ║ ℹ App Info      ║    │
│  ║ Version: 1.0.0  ║    │
│  ╚═════════════════╝    │
│                         │
│  [Logout Button]        │
│  [Red, outlined]        │
│                         │
│ ─────────────────────   │
│  🏠  📊  🎛  ⚙        │
└─────────────────────────┘
```

---

## 🎨 Component Visual Examples

### Metric Card
```
╔═══════════════════╗
║  ⚡               ║  ← Icon in colored circle (10% opacity bg)
║ [Green Circle]    ║
║                   ║
║ Steps Today       ║  ← Title (gray)
║                   ║
║   1,234           ║  ← Value (large, dark)
║                   ║
║ Steps today       ║  ← Subtitle (gray, small)
╚═══════════════════╝
   White background
   Rounded-2xl
   Shadow-md
   Hover: scale(1.05)
```

### Status Indicator
```
● System Active
↑           ↑
Green dot   Text (medium gray)
(pulse)     Font-weight: 500
```

### Button States
```
┌──────────────────┐
│   Sign In        │  ← Normal (Green gradient)
└──────────────────┘

┌──────────────────┐
│   Sign In        │  ← Hover (Darker gradient)
└──────────────────┘

┌──────────────────┐
│ ◐ Signing in...  │  ← Loading (Spinner, disabled)
└──────────────────┘
```

### Input Field
```
┌──────────────────────────┐
│ 📧  your@email.com       │
└──────────────────────────┘
  ↑            ↑
 Icon      Placeholder
(Gray)     (Light gray)

Background: #f8f9fa
Border: #e9ecef
Focus ring: #28a745
```

### Chart Tooltip
```
╔═════════════╗
║ Mon         ║  ← White background
║             ║    Green border
║ Energy: 25.3J   
║ Steps: 156  ║
╚═════════════╝
```

### Bottom Nav Item (Active)
```
┌─────────┐
│   🏠    │  ← Green icon
│         │
│Dashboard│  ← Green text
└─────────┘
  Green bg (bg-green-50)
  Rounded-xl
```

### Bottom Nav Item (Inactive)
```
┌─────────┐
│   📊    │  ← Gray icon
│         │
│Analytics│  ← Gray text
└─────────┘
  Transparent bg
  Hover: Light gray
```

---

## 🎯 Quick Color Reference

### When to use Green (#28a745)
- ✅ Primary actions (Sign In button)
- ✅ Success states
- ✅ Energy indicators
- ✅ Active status dots
- ✅ Step counters
- ✅ Chart lines (energy)
- ✅ Active navigation items

### When to use Blue (#007bff)
- ✅ Secondary actions (Sync button)
- ✅ Information states
- ✅ Battery indicators
- ✅ Control buttons
- ✅ Chart elements (correlation)
- ✅ Links

### When to use Teal (#20c997)
- ✅ Gradient accents
- ✅ Hover effects
- ✅ Highlights

### When to use Red (#dc3545)
- ✅ Error messages
- ✅ Offline status
- ✅ Logout button
- ✅ Danger actions

### When to use Yellow (#ffc107)
- ✅ Warning states
- ✅ Battery warnings
- ✅ LED active state

---

## ✨ Animation Timing

```css
/* Fast animations */
transition: 0.2s ease;  /* Button hovers, toggles */

/* Medium animations */
transition: 0.3s ease;  /* Card hovers, nav changes */

/* Slow animations */
transition: 0.5s ease;  /* Page transitions */

/* Very slow animations */
transition: 1s ease;    /* Splash screen fade */

/* Continuous animations */
animation: spin 1s linear infinite;  /* Loading spinners */
animation: pulse 2s ease infinite;   /* Status indicators */
```

---

## 📏 Sizing Quick Reference

### Icons
- Small: `w-4 h-4` (16px) - Inline icons
- Medium: `w-5 h-5` (20px) - Standard icons
- Large: `w-6 h-6` (24px) - Prominent icons
- Extra Large: `w-8 h-8` (32px) - Logo icons

### Buttons
- Height: `py-2` or `py-3` (8-12px vertical)
- Width: Full width or auto
- Font: Medium weight (500)

### Cards
- Padding: `p-4` (16px) standard
- Padding: `p-6` (24px) for headers
- Border Radius: `rounded-2xl` (1rem)
- Shadow: `shadow-md` (medium)

### Bottom Navigation
- Height: 64px (fixed)
- Icon size: `w-5 h-5` (20px)
- Text size: 0.75rem (12px)
- Padding: `py-2` (8px vertical)

---

## 🌟 Visual Hierarchy

### Priority 1 (Most Important)
- Screen titles (Green, large)
- Metric values (Large numbers)
- Primary action buttons (Gradient)
- Status indicators (Green/Red dots)

### Priority 2 (Important)
- Card titles (Medium gray)
- Icon indicators
- Secondary buttons
- Chart data

### Priority 3 (Supporting)
- Descriptions (Light gray)
- Metadata (Small text)
- Helper text
- Timestamps

---

## ✅ Design Validation Checklist

Run `npm run dev` and check:

- [ ] **Colors match exactly** (Green #28a745, Blue #007bff)
- [ ] **Fonts load** (Inter/Roboto from Google Fonts)
- [ ] **Cards have rounded corners** (rounded-2xl)
- [ ] **Shadows visible** (soft, not harsh)
- [ ] **Icons correct size** (w-5 h-5 standard)
- [ ] **White backgrounds** (no gray or dark themes)
- [ ] **Proper spacing** (not cramped)
- [ ] **Animations smooth** (no jank)
- [ ] **Hover effects work** (scale, color changes)
- [ ] **Bottom nav fixed** (stays at bottom)
- [ ] **Responsive** (works on mobile sizes)
- [ ] **No console errors** (F12 check)

---

**Design Guide Version**: 1.0.0  
**Last Updated**: November 28, 2025  
**Status**: Ready for VS Code Development

---

This guide ensures consistent design implementation across all components of the SMARTSTEP app.
