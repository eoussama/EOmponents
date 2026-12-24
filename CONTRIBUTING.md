# Contributing to EOmponents

Thank you for your interest in contributing to **EOmponents**! We appreciate your help in making the project better.

Before you start contributing, please take a moment to review this guide, which outlines the process for contributing and the community guidelines we follow.

## Code of Conduct

We have a [Code of Conduct](CODE_OF_CONDUCT.md) that we expect all contributors to adhere to. Please read it and make sure you understand and follow it in all your interactions within our project.

## Getting Started

- If you are new to our project, please review our [README](README.md) for an overview of the project and how to get started.

- Check our [Issues](https://github.com/eoussama/eomponents/issues) to find tasks that need assistance or to report any bugs or feature requests.

- For security vulnerabilities, do **not** open an issue. Follow the [Security Policy](SECURITY.md) instead.

## How to Contribute

1. Fork the repository to your GitHub account.

2. Create a new branch for your contribution:

   ```bash
   git checkout -b feat/your-feature-name
   ```

3. Make your changes, keeping each commit focused on a single concern.

4. Check them. This audits, lints, builds, type-checks and tests the npm packages, and builds Storybook and the docs:

   ```bash
   pnpm install
   pnpm check
   ```

   Changes to the Blazor library also need `pnpm test:blazor`, and the .NET 10 SDK. The [README](README.md#scripts) lists the other scripts.

   Tests cover all of the code. When you change or add some, run `pnpm mutate`, or `pnpm mutate:blazor`, as well: it changes the code in small ways and lists the changes no test notices. It takes minutes, so it is not part of `pnpm check`.

5. Commit your changes with a clear, descriptive message:

   ```bash
   git commit -m "feat: add your feature"
   ```

6. Push the branch to your fork:

   ```bash
   git push origin feat/your-feature-name
   ```

7. Open a pull request against the `master` branch and fill out the pull request template.

## Pull Request Guidelines

- Link the issue your pull request addresses, if any.
- Keep pull requests small and focused; split unrelated changes into separate pull requests.
- Update the documentation when your change affects behavior or usage.
- Be responsive to review feedback.
