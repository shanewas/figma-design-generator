# Design Generator — Figma Plugin

Generate a complete portfolio landing page design inside Figma — from a structured brief.

---

## Install

1. Open Figma (figma.com or desktop app)
2. Go to **Plugins > Development > Import plugin**
3. Select the `figma-plugin` folder (containing `manifest.json`, `code.js`, `ui.html`)
4. The plugin "Design Generator" will appear in your Plugins panel

---

## Use

1. Open Figma → Plugins → Design Generator
2. Fill in the form:
   - Name, title, tagline
   - Add skills (type + Enter, click x to remove)
   - Add project details
   - Contact links
3. Click **"Generate Design in Figma"**
4. A 5-section portfolio design appears on your canvas:
   - **Hero** — name, title, tagline, skill tags, CTA button
   - **About** — section label + stat counters
   - **Skills** — 8-column grid of skill pills
   - **Projects** — 3-column card layout
   - **Contact** — email, GitHub, LinkedIn link buttons

---

## Customizing

- All text, colors, and spacing use the dark theme design system
- Edit colors in `code.js` `DESIGN_SYSTEM` object
- Add more skills/projects by editing the form before generating
- After generation, edit directly in Figma as normal

---

## Files

```
figma-plugin/
├── manifest.json   # Plugin config (name, ID, permissions)
├── code.js         # Main plugin logic (JavaScript, Figma API)
├── ui.html         # Plugin popup UI (HTML/CSS/JS)
└── SPEC.md         # Design specification
```

---

## Design System

| Token | Value | Usage |
|-------|-------|-------|
| Primary | #1A1A2E | Dark navy backgrounds |
| Accent | #00D4AA | CTAs, highlights, labels |
| Background | #0F1117 | Canvas bg |
| Surface | #1A1D27 | Card backgrounds |
| Text | #E0E4EC | Primary text |
| Muted | #6B7280 | Secondary text |
| Border | #2A2D3A | Subtle borders |

Font: **Inter** (body) + **JetBrains Mono** (labels/code tags)
