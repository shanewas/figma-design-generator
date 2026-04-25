# Figma Design Generator Plugin — SPEC.md

## Overview

A Figma plugin that generates professional portfolio/landing page designs from structured input. Users provide a design brief → plugin creates a complete Figma layout with frames, typography, colors, and components.

**Target users:** Engineers, designers, founders who want a fast, professional design without hiring a designer.

---

## What it generates

### Design Output
- **5-section landing page:** Hero, About, Skills, Projects, Contact
- **Design system:** Color palette, typography scale, spacing tokens
- **Components:** Section frames, heading/text layers, card components, CTA buttons
- **Layout:** Auto-layout ready, responsive width (1440px canvas)

### Design tokens used
```
Colors:
  Primary:    #1A1A2E (dark navy)
  Accent:     #00D4AA (teal/cyan)
  Background: #0F1117 (near black)
  Surface:    #1A1D27 (card bg)
  Text:       #E0E4EC (light gray)
  Muted:      #6B7280 (gray)

Typography:
  Display: Inter 700, 48px
  H1:      Inter 700, 32px
  H2:      Inter 600, 24px
  Body:    Inter 400, 16px
  Caption: Inter 400, 12px
  Mono:    JetBrains Mono 400, 14px
```

---

## How it works

1. **User opens plugin** → sees design brief input form
2. **User fills in:** Name, title, skills list, project descriptions, contact info
3. **User clicks "Generate Design"** → plugin creates the layout in Figma
4. **User customizes** → edits colors/text directly in Figma

---

## Plugin Structure

```
figma-design-generator/
├── manifest.json      # Plugin config
├── code.ts            # Main plugin logic (TypeScript)
└── ui.html            # Plugin UI (HTML/CSS/JS)
```

---

## Figma API usage

- `figma.createFrame()` — creates section frames
- `figma.createText()` — creates text layers
- `figma.createRectangle()` — creates shape backgrounds
- `figma.createComponent()` — creates reusable components
- `figma.currentPage.appendChild()` — adds nodes to canvas
- `figma.loadFontAsync()` — loads Google Fonts (Inter, JetBrains Mono)

---

## Endpoints used (REST API token for read-only fallback)

- `GET /v1/files/:key` — read existing designs
- `GET /v1/files/:key/components` — get component library

---

*Plugin scope: file creation, node creation, text creation, component creation*