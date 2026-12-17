# Accessibility Learning & Assessment Suite

**Built by:** Suresh S (B2B SaaS Product Specialist & Accessibility SME — DHS Section 508 & AODA)

---

## Problem Statement

Accessibility standards (WCAG 2.2 A/AA/AAA) and IAAP CPACC bodies of knowledge are dense, spread across W3C specification pages, and hard for QA testers, designers, and developers to practice systematically.

## Product Solution

A zero-backend, browser-based learning suite combining three interactive tools under one static launcher (`index.html`):

1. **IAAP CPACC Practice App (`/cpacc-practice`):** Exam preparation app featuring domain drills and accessible dark-mode UI.
2. **WCAG 2.2 Explorer (`/wcag-explorer`):** Structured accessibility matrix supporting filtering by Conformance Level (`A`, `AA`, `AAA`), Principle, Guideline, and custom Excel workbook import (`data/WCAG_2.2_Success_Criteria.xlsx`).
3. **WCAG Mastery Assessment (`/wcag-quiz`):** Interactive dual-mode assessment (**Preparation Mode** & **Assessment Mode**) mapped to Principles, Guidelines, and Success Criteria.

## Key Product Decisions

- **Static-first distribution:** Zero server dependency allows instant Netlify / GitHub Pages hosting and offline QA team usage.
- **Data portability:** WCAG Explorer accepts spreadsheet uploads alongside bundled `wcagdata.js` so teams can maintain evolving audit checklists without code edits.
- **Keyboard & contrast hygiene:** Built with semantic landmarks and visible focus states aligned with WCAG 2.2 AA expectations.
