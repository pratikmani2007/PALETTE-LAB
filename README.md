# PALETTE LAB — Colour Palette Generator & Visual Exploration Workspace

> **Explore Colours. Create Harmony. Design Beautifully.**

PALETTE LAB is a browser-native creative colour utility and visual exploration workspace. I built this application for graphic designers, UI/UX designers, frontend developers, and brand creators who want a fast, distraction-free environment to generate colour combinations, inspect accessibility contrast, and see how a palette behaves on a real website interface in real time.

---

## Links

- **Live Demo:** `[Add your live demo URL here]`
- **GitHub Repository:** `[Add your repository URL here]`
- **Portfolio / Website:** `[Add your portfolio URL here]`
- **Design Notes / Case Study:** `[Add optional link here]`

---

## Why I Built This

When designing user interfaces, picking five nice-looking swatches in isolation is only half the work—the real challenge is testing how those colours hold up across backgrounds, surfaces, buttons, borders, and readable typography. I created PALETTE LAB to bring palette generation, mathematical colour harmony, WCAG contrast auditing, and a live responsive website preview together into a single, offline-capable workspace with zero backend dependencies or account walls.

---

## Key Features

### 1. Random Palette Generator & Custom Creator
- Generate cohesive **2 to 6 colour palettes** instantly (up to **8 colours** when adding manually).
- Lock individual swatches to preserve anchor colours while regenerating the rest.
- Edit any colour inline via validated **HEX** input (`#FFFFFF` or `FFFFFF`), native colour picker, or real-time **RGB / HSL sliders** in the collapsible **Colour Inspector** panel.
- Reorder, add, or remove colours on the fly.

### 2. Colour Harmony Explorer
- Compute mathematical colour relationships around any base hue using local HSL conversions:
  - **Complementary** (`0°, 180°`)
  - **Analogous** (`-30°, 0°, +30°`)
  - **Triadic** (`0°, 120°, 240°`)
  - **Split Complementary** (`0°, 150°, 210°`)
  - **Tetradic** (`0°, 90°, 180°, 270°`)
  - **Monochromatic** (`Same hue, varied saturation & lightness`)
- Interactive **SVG HSL Colour Wheel** plotting active angles and markers.
- Apply any generated harmony directly to the Generator, Live Preview, or Saved Collections.

### 3. Live Website Preview
- Preview your active palette applied dynamically to a complete multi-section SaaS interface (Navigation Bar, Hero Section, Data Visual, Feature Cards, Statistics, Testimonial, and Footer).
- Switch between **Desktop**, **Tablet**, and **Mobile** viewports.
- Toggle between **Light Website Mode** and **Dark Website Mode**.
- Rotate colour role assignments (**Background**, **Surface**, **Primary Accent**, **Secondary Accent**, **Borders & Detail**) and tweak swatches live without leaving the preview.

### 4. WCAG Contrast & Readability Checker
- Calculate exact **WCAG 2.1 relative luminance** and **contrast ratios** locally in the browser.
- Inspect **AA Normal (`≥ 4.5:1`)**, **AA Large (`≥ 3.0:1`)**, and **AAA Normal (`≥ 7.0:1`)** pass/fail results with live typography specimens.
- Automatically detect and inspect accessible foreground/background pairs within your active palette.

### 5. Collections, History & Local Export
- Save named palettes to **My Collections** with search filtering, full colour editing, and confirmation-protected deletion.
- Browse and restore **Recently Generated Palettes** automatically tracked in `LocalStorage` with schema validation.
- Copy individual **HEX**, **RGB**, or **HSL** values, or export entire palettes as **HEX lists**, **RGB lists**, **CSS Custom Properties (`:root`)**, **CSS Linear Gradients**, or downloadable **`.json`** and **`.txt`** files.

---

## Keyboard Shortcuts

| Shortcut | Action |
| :--- | :--- |
| `Space` | Generate a new palette (preserves locked colours) |
| `C` | Copy the complete palette HEX list to clipboard |
| `S` | Open the Save Palette modal |

*(Shortcuts are automatically ignored when typing inside input fields or editable controls.)*

---

## Technical Architecture

I designed PALETTE LAB as a **100% client-side application** with strict privacy and zero external runtime dependencies:

- **Framework:** React 19 + TypeScript
- **Build Tool:** Vite
- **Styling:** Tailwind CSS v4 (Dark & Light workspace themes)
- **Icons:** Lucide React
- **Persistence:** Versioned Browser `LocalStorage` with defensive JSON parsing and validation
- **Colour Engine:** Native JavaScript utilities for RGB/HSL/HEX conversions, harmony math, WCAG luminance, and Blob file downloads—no backend, database, authentication, or external APIs required.

### Project Structure

```text
src/
├── components/         # Reusable UI components (Sidebar, Header, ColourCard, WebsitePreview, modals, etc.)
├── hooks/              # Custom React hooks (usePalette context, useLocalStorage, useClipboard)
├── pages/              # Primary workspace views (Generator, Harmonies, Collections, Preview)
├── types/              # TypeScript interfaces and domain types
├── utils/              # Standalone colour, harmony, contrast, export, and preview theme engines
├── App.tsx             # Application shell and global keyboard shortcut handler
├── index.css           # Global typography, Tailwind CSS config, and theme tokens
└── main.tsx            # Application entry point
```

---

## Getting Started

### Prerequisites
- **Node.js** (v18+ recommended)
- **npm** (or compatible package manager)

### Installation & Local Development

1. **Clone the repository:**
   ```bash
   git clone [your-repository-url]
   cd palette-lab
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```
   The app will be available at `http://localhost:3000`.

4. **Type-check and build for production:**
   ```bash
   npm run lint
   npm run build
   ```
   The production bundle will be output to the `dist/` directory.

---

## License

This project is open source and available under the [MIT License](LICENSE).
