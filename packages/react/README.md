# @eomponents/react

React bindings for [EOmponents](../../README.md), the vivid lightweight stylesheet.

```sh
npm install @eomponents/react @eomponents/core
```

```tsx
import "@eomponents/core/css";
import { Button, Field } from "@eomponents/react";

<Field label="Email" type="email" color="blue" value={email} onChange={(e) => setEmail(e.target.value)} />
<Button color="blue" onClick={save}>Save</Button>
```

Requires React 18 or 19. The components are thin wrappers over the markup and class names
of `@eomponents/core`, so they look and behave exactly like the plain HTML
version.

The guide for this package is `apps/docs/frameworks/react.md`.

## Scripts

| | |
| --- | --- |
| `pnpm build` | Builds the package into `dist/`. |
| `pnpm test` | Runs the component tests. Build `@eomponents/core` first. |
| `pnpm typecheck` | Type-checks sources and tests. |
