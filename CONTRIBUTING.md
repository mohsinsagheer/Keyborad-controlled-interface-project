# Contributing to the W3C ARIA Component Playground

We love your input! We want to make contributing to this project as easy and transparent as possible, whether it's:

- Reporting a bug
- Discussing the current state of the code
- Submitting a fix
- Proposing new features

## Development Process

1. **Fork the repo and create your branch from `main`.**
2. **Install dependencies:** Run `npm install` in the project root.
3. **Verify Types:** Ensure your TypeScript compiles cleanly by running `npx tsc --noEmit` inside the `playground` directory. No `any` types are permitted in component props.
4. **Follow W3C APG:** Any new component must strictly adhere to the [W3C ARIA Authoring Practices Guide](https://www.w3.org/WAI/ARIA/apg/).
5. **Keyboard Accessibility:** All interactive elements must be fully operable via keyboard.
6. **Submit a PR:** Ensure your PR description clearly describes the problem and solution.

## Reporting Bugs

Please use the issue tracker to report bugs. Describe the issue in detail, including steps to reproduce, expected behavior, and actual behavior. Specifically note if the issue relates to screen reader compatibility or keyboard navigation failures.

## License
By contributing, you agree that your contributions will be licensed under its MIT License.
