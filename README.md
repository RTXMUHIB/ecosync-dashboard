# EcoSync Dashboard (Stitch Remix)

Static HTML/CSS UI exported from Google Stitch. Each screen lives in its own folder with `code.html` (source) and `index.html` (local-ready copy with navigation wired).

## Requirements

- [Node.js](https://nodejs.org/) 18+ (for the local dev server)
- Internet connection (pages load Tailwind CSS and Google Fonts from CDNs)

## Quick start

```bash
npm install
npm start
```

Then open **http://localhost:3000** in your browser.

- The **root page** lists all screen flows.
- **Recommended entry:** [main_dashboard](main_dashboard/) — classic EcoSync light theme with working bottom navigation.

## Alternative (no Node.js)

1. Run `node scripts/prepare-local.js` once (or open `code.html` files directly).
2. Open `index.html` in the project root with a browser, or open any folder’s `index.html`.

> Opening HTML via `file://` may block some CDN features in strict browsers. Using `npm start` is preferred.

## Screen flows

| Flow | Entry folder | Pages |
|------|--------------|-------|
| **Classic (light)** | `main_dashboard/` | Dashboard → Usage → Automations → Settings; bell icon → Alerts |
| **Premium (dark)** | `premium_dashboard/` | Dashboard → Usage → Automations → Settings |
| **Animated v1** | `animated_premium_dashboard_1/` | Same 4-tab pattern |
| **Animated v2** | `animated_premium_dashboard_2/` | Alternate animated set |
| **Ultra premium** | `ecosync_ultra_premium_automations_judge_s_refinement/` | Grid → Lab → Automations → Economics → Settings |
| **Labs** | `premium_resource_analytics_lab/` | Analytics ↔ Economics lab |

## Project structure

```
├── index.html              # Launcher hub
├── main_dashboard/         # Classic screens
├── usage_history/
├── automations/
├── settings/
├── system_alerts/
├── premium_*/              # Dark premium variants
├── animated_premium_*/     # Animated variants
├── ecosync_ultra_premium_*/# Ultra premium + judge refinements
├── scripts/prepare-local.js
├── veridian_flow_*/DESIGN.md
└── package.json
```

## Regenerate navigation

After editing any `code.html`:

```bash
npm run prepare
```

This copies each `code.html` to `index.html` and re-applies navigation links.

## Assets

- Images and avatars load from Google-hosted URLs (included in the export).
- Icons: Material Symbols (Google Fonts).
- Styles: Tailwind CSS CDN with per-page theme config.

## Design docs

- `veridian_flow_1/DESIGN.md` — Veridian Flow (dark luxury) tokens
- `veridian_flow_2/DESIGN.md` — Digital Fluidity / Luminous Engine (light) guidelines
