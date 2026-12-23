<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://github.com/eoussama/eomponents/blob/master/assets/logo-dark.png?raw=true">
    <img width="180" alt="EOmponents logo" src="https://github.com/eoussama/eomponents/blob/master/assets/logo.png?raw=true">
  </picture>
</p>

<p align="center">Angular bindings for <a href="https://eomponents.ouss.es">EOmponents</a>, the vivid lightweight stylesheet.</p>

<p align="center">
    <a href="https://github.com/eoussama/eomponents/blob/master/LICENSE" target="_blank"><img alt="License" src="https://img.shields.io/github/license/eoussama/eomponents" /></a>
    <a href="https://github.com/eoussama/eomponents/actions/workflows/ci.yml" target="_blank"><img alt="CI status" src="https://github.com/eoussama/eomponents/actions/workflows/ci.yml/badge.svg" /></a>
    <a href="https://www.npmjs.com/package/@eoussama/eomponents-angular" target="_blank"><img alt="npm version" src="https://img.shields.io/npm/v/%40eoussama%2Feomponents-angular" /></a>
</p>

## Description

Thin wrappers over the markup and class names of [`@eoussama/eomponents`](https://www.npmjs.com/package/@eoussama/eomponents), so they look and behave exactly like the plain HTML version. Requires Angular 22 or later.

## Installation

```bash
pnpm add @eoussama/eomponents-angular @eoussama/eomponents
```

Or with npm:

```bash
npm install @eoussama/eomponents-angular @eoussama/eomponents
```

## Usage

```html
<!-- imports: [EOMPONENTS, FormsModule] -->
<eo-field label="Email" color="blue">
  <input eoInput type="email" [(ngModel)]="email" />
</eo-field>
<button eoButton color="blue" (click)="save()">Save</button>
```

Add `"node_modules/@eoussama/eomponents/dist/css/eomponents.css"` to the `styles` of your build target in `angular.json`.

Every component, with its options, is in the [Angular guide](https://eomponents.ouss.es/frameworks/angular), and you can [try it live](https://eomponents.ouss.es/examples/angular.html).

## License

[Apache-2.0](https://github.com/eoussama/eomponents/blob/master/LICENSE)
