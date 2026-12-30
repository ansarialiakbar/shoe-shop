# POLAR — Made By You

A scroll-driven, editorial sneaker launch and customization web application for **POLAR AIR-01**, inspired by flagship Nike and Apple product pages. Five full-viewport color-blocked scroll chapters transform a fixed multi-layer sneaker from an exploded technical study into an assembled, fully customized pair lowered into a tissue-lined royal-blue shoe box ready for checkout.

## Scroll Chapters & Visual System

| Chapter | Anchor | Palette | Highlights |
| --- | --- | --- | --- |
| **1. Intro / Hero** | `#hero` | Studio Off-White `#ECECEE` → Cobalt `#0047D1` | Exploded multi-layer view (tongue/laces, upper, midsole/air unit, outsole pods separated vertically) with animated `SCROLL TO ASSEMBLE` cue. |
| **2. Built For Movement** | `#movement` | Cobalt Blue `#0047D1` · White `#FFFFFF` · Orange `#FF6A00` | Layers snap together flush. Monumental headline sits behind the sneaker with pixel-locked SVG leader lines pointing to the upper mesh (`MATERIAL SPECS`: `White Mesh` / `Cobalt Knit`) and heel Air Unit (`ENERGY FOAM`). |
| **3. Choose Your Energy** | `#customize` | Matte Charcoal `#121212` · White `#FFFFFF` | Pointer/keyboard-accessible conic hue wheel, 3 signature preset dots (`Cobalt Velocity`, `Electric Energy`, `Stealth Carbon`), and live `Accent Intensity` / `Texture Sheen` sliders. |
| **4. The Final Details** | `#details` | Electric Orange `#FF6A00` · Jet Black `#0A0A0A` | Brushed metallic `POLAR` side emblem locks onto the quarter panel with specular glint sweep. Blueprint callout lines point to the laces and emblem, paired with a frosted-white 2×4 swatch dock (`ALL` / `LACES` / `TRIM` / `SOLE`) and `Detail Contrast` / `Finish Gloss` sliders. |
| **5. Yours To Wear** | `#checkout` | Studio Off-White `#ECECEE` · Jet Black `#0A0A0A` | Customized sneaker lowers cleanly between the back and front tissue layers of an open `#0047D1` retail shoe box featuring a live perspective-mapped size/colorway label. Anchored checkout bar with `US 7`–`US 12` size pills, `$220.00` price, and `ADD TO BAG`. |

## Key Features

- **Zero-rerender scroll stage (`SneakerStage` + `SneakerModel`)**: Scroll-linked `MotionValue` bindings animate layer separation, emblem seating, camera transforms, and blueprint leader lines inside a shared `820×440` coordinate frame so callout dots stay aligned across desktop widths. Includes subtle ±4° pointer tilt parallax and an optional `glbUrl` drop-in slot for future React Three Fiber `.glb` rendering.
- **Independent multi-layer vector sneaker**: Recolorable upper mesh / 3D cobalt knit patterns, curved mudguard, toe cap, TPU heel stabilizer, `ENERGY FOAM` midsole, translucent caustic-lit heel Air Unit with internal pillars, 5 fanning outsole tread pods, crossed flat-woven tubular laces & eyelets, and metallic `POLAR` side badge. SVG `<defs>` IDs are prefixed per instance so hero and cart thumbnails never collide.
- **Adaptive chrome & quick jump**: Fixed `Navbar` shifts glass surface, ink, and hairline border across every chapter and includes a `Cmd/Ctrl+K` command search overlay for jumping to chapters or applying materials and presets.
- **Live cart drawer & persistence**: Slide-over `CartDrawer` renders miniature customized `SneakerModel` thumbnails, size/EU conversions, material and finish specs, quantity controls, subtotal, and an editorial order confirmation receipt (`PLR-2026-XXXX`). Saved looks and cart items persist in `localStorage`.
- **Utility pill & accessibility**: Bottom-right `Save` / `Checkout` (`Edit`) floating pill lifts automatically above the `CheckoutBar` on Chapter 5. Supports keyboard slider navigation, `Escape` modal dismissal, and `prefers-reduced-motion`.

## Tech Stack

- **Framework**: React 18, TypeScript 5.6, Vite 6
- **Styling**: Tailwind CSS 3.4 with custom POLAR brand tokens (`Inter Tight` + `Inter` via Google Fonts)
- **Animation**: Framer Motion 11 (`useScroll`, `useTransform`, `useSpring`, `AnimatePresence`, `MotionConfig`)
- **Icons**: Lucide React

## Project Structure

```text
public/
└── favicon.svg
src/
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx            # Adaptive chapter header + quick-search modal
│   │   ├── CartDrawer.tsx        # Slide-over bag with live sneaker thumbnails
│   │   └── FloatingPill.tsx      # Save / Checkout utility pill + toast notifications
│   ├── sneaker/
│   │   ├── SneakerStage.tsx      # Sticky scroll stage, leader lines, optional glbUrl slot
│   │   ├── SneakerModel.tsx      # Multi-layer vector sneaker (hero + compact thumbnails)
│   │   ├── CalloutLine.tsx       # Reusable animated SVG blueprint leader line
│   │   └── ShoeBox.tsx           # Split ShoeBoxBack / ShoeBoxFront + live retail label
│   ├── controls/
│   │   ├── ColorWheel.tsx        # Conic-gradient hue slider
│   │   ├── SwatchGrid.tsx        # Frosted-white 2x4 detail swatch dock + target toggles
│   │   ├── RangeSlider.tsx       # Minimal 1px editorial slider
│   │   └── CheckoutBar.tsx       # Size selector pills, summary, price, ADD TO BAG
│   └── sections/
│       ├── HeroBuiltForMovement.tsx
│       ├── ChooseYourEnergy.tsx
│       ├── FinalDetails.tsx
│       └── YoursToWear.tsx
├── context/
│   └── ConfiguratorContext.tsx   # Shared state, localStorage persistence, cart actions
├── data/
│   └── presets.ts                # Brand tokens, swatches, presets, color resolution
├── App.tsx                       # 620vh scroll track + full-bleed color transitions
├── index.css                     # Font helpers, custom slider styling, sheen keyframes
└── main.tsx
vercel.json                       # Vercel Vite build config, SPA rewrite, headers
```

## Local Development

Requires Node.js 18+ (tested with Node 22).

```bash
# Install dependencies
npm install

# Start local dev server (http://localhost:5173)
npm run dev

# Typecheck only
npm run typecheck

# Typecheck and build production bundle into dist/
npm run build

# Preview production build locally
npm run preview
```

## Deploying to Vercel

This repository is pre-configured with [`vercel.json`](./vercel.json) (`framework: "vite"`, `buildCommand: "npm run build"`, `outputDirectory: "dist"`, SPA rewrite fallback, immutable caching for `/assets/*`, and standard security headers).

### Option 1: Deploy via Git (Recommended)
1. Push this project to GitHub, GitLab, or Bitbucket.
2. In the Vercel dashboard, select **Add New → Project** and import the repository.
3. Vercel automatically detects Vite and reads `vercel.json`:
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
4. No environment variables are required. Click **Deploy**.

### Option 2: Deploy via Vercel CLI
```bash
npx vercel
# After verifying the preview URL:
npx vercel --prod
```

## Optional 3D (`.glb`) Drop-In Slot

`SneakerStage` accepts an optional `glbUrl` prop (`<SneakerStage scrollYProgress={scrollYProgress} glbUrl="/models/polar.glb" />`). When omitted, it renders the layered vector `SneakerModel`. To plug in a React Three Fiber viewer, replace the fallback inside the `glbUrl` branch of `src/components/sneaker/SneakerStage.tsx`.
