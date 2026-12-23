# @eomponents/svelte

Svelte bindings for [EOmponents](../../README.md), the vivid lightweight stylesheet.

```sh
npm install @eomponents/svelte @eomponents/core
```

```svelte
<script>
  import "@eomponents/core/css";
  import { Button, Field } from "@eomponents/svelte";

  let email = $state("");
</script>

<Field bind:value={email} label="Email" type="email" color="blue" />
<Button color="blue" onclick={save}>Save</Button>
```

Requires Svelte 5.20+. The components are thin wrappers over the markup and class names
of `@eomponents/core`, so they look and behave exactly like the plain HTML
version.

The guide for this package is `apps/docs/frameworks/svelte.md`.

## Scripts

| | |
| --- | --- |
| `pnpm build` | Builds the package into `dist/`. |
| `pnpm test` | Runs the component tests. Build `@eomponents/core` first. |
| `pnpm typecheck` | Type-checks sources and tests. |
