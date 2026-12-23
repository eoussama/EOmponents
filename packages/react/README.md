<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://github.com/eoussama/eomponents/blob/master/assets/logo-dark.png?raw=true">
    <img width="180" alt="EOmponents logo" src="https://github.com/eoussama/eomponents/blob/master/assets/logo.png?raw=true">
  </picture>
</p>

<p align="center">React bindings for <a href="https://eomponents.ouss.es">EOmponents</a>, the vivid lightweight stylesheet.</p>

<p align="center">
    <a href="https://github.com/eoussama/eomponents/blob/master/LICENSE" target="_blank"><img alt="License" src="https://img.shields.io/github/license/eoussama/eomponents" /></a>
    <a href="https://github.com/eoussama/eomponents/actions/workflows/ci.yml" target="_blank"><img alt="CI status" src="https://github.com/eoussama/eomponents/actions/workflows/ci.yml/badge.svg" /></a>
    <a href="https://www.npmjs.com/package/@eoussama/eomponents-react" target="_blank"><img alt="npm version" src="https://img.shields.io/npm/v/%40eoussama%2Feomponents-react" /></a>
</p>

## Description

Thin wrappers over the markup and class names of [`@eoussama/eomponents`](https://www.npmjs.com/package/@eoussama/eomponents), so they look and behave exactly like the plain HTML version. Requires React 18 or later.

## Installation

```bash
pnpm add @eoussama/eomponents-react @eoussama/eomponents
```

Or with npm:

```bash
npm install @eoussama/eomponents-react @eoussama/eomponents
```

## Usage

```tsx
import { Button, Field } from "@eoussama/eomponents-react";
import "@eoussama/eomponents/css";



<>
  <Field label="Email" type="email" color="blue" value={email} onChange={e => setEmail(e.target.value)} />
  <Button color="blue" onClick={save}>Save</Button>
</>;
```

Every component, with its options, is in the [React guide](https://eomponents.ouss.es/frameworks/react), and you can [try it live](https://eomponents.ouss.es/examples/react.html).

## License

[Apache-2.0](https://github.com/eoussama/eomponents/blob/master/LICENSE)
