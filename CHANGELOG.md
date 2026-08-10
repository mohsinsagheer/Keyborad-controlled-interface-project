# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.0.0] - Initial Release

### Added
- Created `playground` Vite + React + TypeScript project environment.
- Configured Tailwind CSS v4.
- Implemented accessible `ScratchModal` component with focus trapping, body scroll lock, and return focus logic.
- Implemented accessible `ScratchTabs` component with roving tabIndex and arrow key navigation.
- Implemented accessible `ScratchDisclosure` component with proper ARIA attributes and keyboard toggling.
- Integrated `shadcn/ui` and `@radix-ui` primitives for `Dialog` and `Tabs` components.
- Developed an interactive comparative dashboard (`App.tsx`) to test scratch vs. shadcn components side-by-side.
- Authored comprehensive `NOTES.md` gap analysis identifying structural differences between custom and primitive-based accessible UI.
- Set up foundational software engineering documentation: `README.md`, `REQUIREMENTS.md`, `CONTRIBUTING.md`, `CHANGELOG.md`, and `LICENSE`.
