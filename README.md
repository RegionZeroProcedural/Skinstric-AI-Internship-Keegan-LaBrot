# Skinstric AI — Frontend Development Internship

A frontend recreation of the Skinstric AI website, developed as part of a paid frontend development internship through Frontend Simplified. The project focuses on translating the provided Figma designs into a responsive, accessible, and maintainable web experience.

## Project Overview

The objective is to reproduce the visual identity, layouts, and interactions of Skinstric AI with a strong emphasis on design fidelity, responsive behavior, and reusable component architecture.

## Technologies

- **Next.js** — React framework and application routing
- **React** — Component-based user interfaces
- **TypeScript** — Type-safe application development
- **Tailwind CSS** — Styling and responsive layouts
- **SVG** — Custom geometric interface elements
- **Figma** — Design reference

## Development Highlights

- Custom `DottedBorderBox` component with configurable dot size, spacing, color, and corner radius.
- Mathematically calculated dot placement for consistent geometry and corner alignment.
- Responsive diamond positioning using CSS viewport units and relative positioning.
- Dynamic container measurement using `ResizeObserver`, with geometry derived from component dimensions.

## Getting Started

### Prerequisites

- Node.js
- npm

### Installation

From the project root, install the dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build

```bash
npm run build
npm start
```

## Project Structure

```text
src/
├── app/                  # Application routes and layouts
└── components/
    └── ui/               # Reusable interface components
        └── DottedBorderBox.tsx
```

## Project Status

**In active development.** The implementation is being developed iteratively, with continued work on design fidelity, responsive layouts, animations, and interaction behavior.

## Acknowledgments

- **Skinstric AI** — Original website and visual design reference.
- **Frontend Simplified** — Internship facilitation.

This repository contains the internship implementation. Original branding, design assets, and third-party fonts remain subject to their respective ownership and licensing terms.
