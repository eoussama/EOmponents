# @eomponents/angular

Angular bindings for [EOmponents](../../README.md), the vivid lightweight stylesheet.

```sh
npm install @eomponents/angular @eomponents/core
```

```html
<!-- imports: [EOMPONENTS, FormsModule] -->
<eo-field label="Email" color="blue">
  <input eoInput type="email" [(ngModel)]="email" />
</eo-field>
<button eoButton color="blue" (click)="save()">Save</button>
```

Requires Angular 22+. The components are thin wrappers over the markup and class names
of `@eomponents/core`, so they look and behave exactly like the plain HTML
version.

The guide for this package is `apps/docs/frameworks/angular.md`.

## Scripts

| | |
| --- | --- |
| `pnpm build` | Builds the package into `dist/`. |
| `pnpm test` | Runs the component tests. Build `@eomponents/core` first. |
| `pnpm typecheck` | Type-checks sources and tests. |
