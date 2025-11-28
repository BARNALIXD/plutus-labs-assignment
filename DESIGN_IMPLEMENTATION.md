# Design Implementation Guide - MoonEX DEX Platform

## Overview
This document details the implementation of the MoonEX DEX (Decentralized Exchange) Platform design from the provided Figma file.

## Design System

### Color Palette
- **Primary Background**: `#071624` (Dark navy blue)
- **Secondary Background**: `#051422` (Darker navy for footer)
- **Accent Color**: `#FFD700` / `yellow-400` (Bright yellow for CTAs and highlights)
- **Text Colors**:
  - Primary: `white` / `#FFFFFF`
  - Secondary: `gray-300` / `#D1D5DB`
  - Tertiary: `gray-400` / `#9CA3AF`
- **Status Colors**:
  - Success/Check: `green-400` / `#34D399`
  - Error/Cross: `red-400` / `#F87171`
  - Pink (Competitor): `pink-400` / `#F472B6`

### Typography
- **Font Family**: Inter (Google Fonts)
- **Font Sizes**:
  - Hero Heading: `text-4xl` to `text-6xl` (36px - 60px)
  - Section Headings: `text-3xl` to `text-4xl` (30px - 36px)
  - Card Titles: `text-xl` (20px)
  - Body Text: `text-sm` to `text-lg` (14px - 18px)

### Spacing
- **Container**: Max-width with horizontal padding (px-4, md:px-6, lg:px-8)
- **Section Padding**: py-12 md:py-20 (48px - 80px vertical)
- **Component Spacing**: gap-4 to gap-8 (16px - 32px)

## Components Breakdown

### 1. Header / Navigation
**File**: [src/components/Header.tsx](src/components/Header.tsx)

**Features**:
- Sticky positioning (stays at top on scroll)
- MoonEX logo with moon emoji (🌙) in yellow circle
- Desktop navigation menu (Home, About Us, Roadmap, FAQs, Contact Us)
- Yellow "Connect Wallet" button
- Mobile hamburger menu with slide-down navigation
- Dark background with backdrop blur effect

**Responsive Breakpoints**:
- Mobile: Hamburger menu
- Desktop (md+): Full navigation with Connect Wallet button

### 2. Hero Section
**File**: [src/app/page.tsx](src/app/page.tsx) (Lines 26-65)

**Features**:
- **Left Side**:
  - Headline: "Trusted Multi-Chain **DEX** Platform" (DEX in yellow)
  - Subtext about trading and earning crypto
  - Two CTAs: "Connect Wallet" (yellow) and "View API Demo" (outlined)

- **Right Side**:
  - Large circular moon graphic using CSS gradients
  - Glow effect with blur
  - Crater details (small white circles)
  - Decorative stars scattered around

**Layout**: 2-column grid on desktop, stacked on mobile

### 3. Comparison Table
**File**: [src/app/page.tsx](src/app/page.tsx) (Lines 67-133)

**Features**:
- Title: "Why **MoonEX**?" (MoonEX in yellow)
- 3-column table: Comparison | MoonEX | Uniswap
- 5 comparison rows with checkmarks (✓) and crosses (✗)
- Semi-transparent background with glassmorphism effect
- Yellow header for MoonEX, pink for Uniswap
- Green checkmarks, red crosses

**Responsive**: Horizontal scroll on mobile devices

### 4. Features Section
**File**: [src/app/page.tsx](src/app/page.tsx) (Lines 135-196)

**Features**:
- Title: "Our **Features**" (Features in yellow)
- 4 feature cards in grid layout:
  1. **Cheapest TXs**: Dollar icon
  2. **CerTIK**: Shield/security icon
  3. **No Contract Fees**: Lock icon
  4. **CrossDex Support**: Lightning icon

**Card Design**:
- Semi-transparent background (bg-white/5)
- Yellow icon in circular background
- Hover effect (bg-white/10)
- Icon + Title + Description

**Layout**:
- 1 column on mobile
- 2 columns on tablet
- 4 columns on desktop

### 5. FAQ Section
**File**: [src/app/page.tsx](src/app/page.tsx) (Lines 198-229)

**Features**:
- Title: "FAQs" (in yellow)
- Accordion-style expandable questions
- Click to expand/collapse
- Arrow icon rotates 180° when expanded
- 3 sample questions included

**Interaction**:
- State management with `useState`
- Smooth transitions
- Only one question open at a time

### 6. Footer
**File**: [src/components/Footer.tsx](src/components/Footer.tsx)

**Features**:
- MoonEX logo
- 4-column grid layout:
  1. Logo
  2. About Us (Roadmap, Changelog, About)
  3. Resources (FAQs, API Demo)
  4. Contact Us (Social media icons)

**Social Icons**:
- Telegram
- Reddit
- Twitter/X
- Circular backgrounds with hover effects

**Responsive**: Stacks to single column on mobile

### 7. API Demo Page
**File**: [src/app/api-demo/page.tsx](src/app/api-demo/page.tsx)

**Features**:
- Data fetching from JSONPlaceholder API
- Loading state with spinner
- Error state with retry button
- Empty state when no results
- Search and filter functionality
- Grid display of posts

**States**:
1. `idle` - Initial state
2. `loading` - Showing spinner
3. `success` - Displaying data
4. `error` - Showing error message

## Responsive Design

### Breakpoints
- **Mobile**: `< 640px` (base styles)
- **Tablet**: `640px - 1024px` (md: prefix)
- **Desktop**: `> 1024px` (lg: prefix)

### Mobile Optimizations
- Stacked layouts instead of side-by-side
- Hamburger navigation menu
- Smaller moon graphic
- Single column feature cards
- Horizontal scroll for comparison table
- Touch-friendly button sizes (py-3, px-8)

### Desktop Enhancements
- Full navigation in header
- 2-column hero layout
- Larger moon graphic with decorative elements
- Multi-column grids for features and footer
- Hover effects on interactive elements

## Interactive Elements

### Hover States
- **Buttons**: Color brightness changes
- **Links**: Text color changes to yellow
- **Feature Cards**: Background opacity increases
- **Social Icons**: Background color changes

### Click Interactions
- **FAQ Accordion**: Expand/collapse with arrow rotation
- **Mobile Menu**: Slide down/up animation
- **Filters**: Real-time data filtering

### Animations
- Smooth transitions (transition-colors, transition-all)
- Rotate animations for arrows and menu icons
- Blur effects for glassmorphism

## Code Quality

### TypeScript
- Full type safety for all components
- Interface definitions for data structures
- Props typing for components

### Accessibility
- Semantic HTML (header, main, footer, section)
- ARIA labels for icon buttons
- Keyboard navigation support
- Focus states on interactive elements
- Alt text for icons (via aria-label)

### Performance
- `useCallback` for memoized functions
- Client-side components only where needed
- Optimized re-renders with proper dependencies
- Static generation where possible

## File Structure
```
src/
├── app/
│   ├── layout.tsx          # Root layout with Header/Footer
│   ├── page.tsx            # MoonEX home page
│   ├── api-demo/
│   │   └── page.tsx        # API demonstration page
│   └── globals.css         # Global styles
└── components/
    ├── Header.tsx          # Navigation header
    ├── Footer.tsx          # Site footer
    ├── Card.tsx            # Reusable card (legacy)
    └── Button.tsx          # Reusable button (legacy)
```

## Build & Deploy

### Build Command
```bash
npm run build
```

### Lint Command
```bash
npm run lint
```

### Dev Server
```bash
npm run dev
```

## Browser Support
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Notes
- The moon graphic is created purely with CSS (no images)
- All colors match the Figma design specifications
- Backdrop blur effects require browser support
- Social media links are placeholders
