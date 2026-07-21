# Wyze Frontend Take-Home: Bundle Builder

This is a multi-step bundle builder application designed to match the provided Figma mockup. It allows users to configure a custom security system bundle, selecting cameras, plans, sensors, and accessories.

## Features implemented

- **Left Builder Pane:** A 4-step vertical accordion.
  - Automatically handles step expansion, tracking the "N selected" products.
  - A "Next: ..." button to advance steps.
- **Product Cards:** Supports variations, badges, "Learn More", and quantity steppers that sync globally.
- **Live Review Panel:** A sticky panel that updates in real-time. Automatically groups selections by category and recalculates the original total, discounted subtotal, and total savings.
- **Variant Selection Logic:** 
  - Products with color variations maintain independent quantities per color variant.
  - Selecting a color variant updates the card's quantity stepper to reflect that specific variant's count.
- **Persistence (Save for Later):**
  - Manually clicking the "Save my system for later" button persists the current state (active step and quantities) to `localStorage`.
  - Reloading or returning to the app retrieves the last *manually saved* state, fulfilling the precise behavior requested in the instructions (changes are not saved automatically on every click).
- **Responsiveness:** Implemented a tailored mobile viewport experience that stacks the panes and redesigns the review panel header and footers to exactly match the provided mobile layout screenshot.

## Tradeoffs and Decisions

- **State Management:** Used `zustand` to create a globally accessible `useBundleStore`. This allowed deep components (like nested product cards and review lines) to effortlessly access and mutate the quantities without messy prop-drilling from `App.tsx`.
- **CSS / Styling:** TailwindCSS was used for styling and layout. I manually customized the `tailwind.config.js` and `index.css` to load Google Fonts (Manrope) and inject custom CSS variables for easy typography swapping. 
- **Icons & Components:** Integrated `lucide-react` for standard iconography and `radix-ui` primitives (via shadcn patterns) for accessible, keyboard-navigable components like the Accordion.
- **SVG Generation:** Created custom SVG React components for the "100% Satisfaction Guarantee" scalloped badge instead of relying on external image assets.
- **Testing environment:** The app is completely driven by a local `src/data/products.json` file. It does not hit a live backend, which allows the frontend app to be tested and deployed fully statically out of the box.

## Run Instructions

This project was bootstrapped with Vite and React (TypeScript).

### 1. Install dependencies
```bash
npm install
```

### 2. Start the development server
```bash
npm run dev
```

### 3. Build for production
```bash
npm run build
```
