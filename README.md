# W3C ARIA Component Playground

An interactive, accessible UI component playground built from scratch with React and TypeScript, demonstrating strict adherence to W3C ARIA Authoring Practices Guide (APG). The project contrasts fully custom, zero-dependency components with industry-standard implementations powered by Shadcn UI and Radix primitives.

## 🚀 Overview

This repository showcases the implementation of three critical, interactive accessible UI patterns:
- **Modal Dialog**: Focus trapping, Escape-key dismissal, and scroll-locking.
- **Tabs**: Roving `tabIndex` focus management and keyboard navigation.
- **Disclosure (Accordion)**: Accessible toggling mechanisms.

It compares these "scratch" implementations directly against **Shadcn UI** primitives (Dialog and Tabs) to highlight the advanced edge-case handling (e.g., body scrollbar layout shifts, focus scope guards) required for robust, production-ready components.

## 🛠️ Technology Stack

- **Framework**: React 19 + TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS v4, Lucide React (Icons)
- **Component Libraries**: Custom (Scratch), Shadcn UI, Radix UI Primitives
- **Linting & Formatting**: Oxlint, TypeScript (Strict Mode)

## 📦 Installation & Setup

1. **Clone the repository:**
   ```bash
   git clone <repository-url>
   cd FlyRank-Assignment-7thweek
   ```

2. **Install dependencies:**
   *(Ensure you are in the project root directory)*
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```
   The application will be available at `http://localhost:5173`.

4. **Build for production:**
   ```bash
   npm run build
   ```

## 🧠 Architectural Insights

For a deep dive into the technical differences between building accessible components from scratch versus using Radix UI primitives, please read our gap analysis:
👉 **[NOTES.md](./NOTES.md)**

## 🤝 Contributing
Please see the [CONTRIBUTING.md](./CONTRIBUTING.md) for guidelines on how to contribute to this project.

## 📄 License
This project is licensed under the MIT License - see the [LICENSE](./LICENSE) file for details.
