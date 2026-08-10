# Project Requirements Specification

This document outlines the core requirements established for the W3C ARIA Component Playground project and details how each requirement was satisfied.

## 1. Core Objectives

### 1.1 Custom Accessible Components
**Requirement:** Build three interactive components from scratch in a `playground/` folder using React + TypeScript: a modal dialog, tabs, and a disclosure.
**Constraint:** Do not use any component libraries for these three components.
**Implementation:**
- `ScratchModal.tsx`
- `ScratchTabs.tsx`
- `ScratchDisclosure.tsx`

### 1.2 W3C ARIA APG Adherence
**Requirement:** Implement each component strictly against its W3C ARIA Authoring Practices pattern, ensuring correct roles, keyboard interaction, and focus management.
**Implementation:**
- **Modal:** `role="dialog"`, `aria-modal="true"`. Traps focus on `Tab` / `Shift+Tab`. Restores focus on close. Supports `Escape` dismissal.
- **Tabs:** `role="tablist"`, `role="tab"`, `role="tabpanel"`. Utilizes roving `tabIndex`. Navigable via `Arrow Keys`, `Home`, and `End`.
- **Disclosure:** Trigger button toggles `aria-expanded` and targets `aria-controls`. Actionable via `Enter` and `Space`.

### 1.3 Shadcn UI Integration & Gap Analysis
**Requirement:** Install `shadcn/ui`, add its dialog and tabs components, and write a `NOTES.md` documenting at least two concrete gaps between the scratch implementation and shadcn's.
**Implementation:**
- `shadcn/ui` installed and configured with Tailwind CSS.
- Dialog and Tabs components generated in `src/components/ui`.
- Comprehensive `NOTES.md` generated detailing 5 major technical gaps (scrollbar layout shifts, focus scope guards, dismissable layer stacking, presence animations, and extended ARIA configuration).

### 1.4 Strict TypeScript Configuration
**Requirement:** TypeScript must compile with no `any` escapes in component props.
**Implementation:** Fully typed interfaces (`ScratchModalProps`, `ScratchTabsProps`, `ScratchDisclosureProps`, `TabItem`) utilizing native React types (`ReactNode`, `RefObject`, `KeyboardEvent`). Project successfully compiles via `tsc --noEmit`.

## 2. Evaluation Criteria Checklist

- [x] All three components operate fully by keyboard (Tab, Escape, arrows where the pattern requires).
- [x] Modal traps focus and returns it on close.
- [x] `NOTES.md` names at least two concrete gaps between the scratch version and shadcn's version.
- [x] TypeScript compiles with zero errors and no `any` escapes in component props.
