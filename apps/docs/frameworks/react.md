# React

```sh
npm install @eoussama/eomponents-react @eoussama/eomponents
```

Load the stylesheet once, then import components.

```tsx
import { Button, Field } from "@eoussama/eomponents-react";
import { useState } from "react";
import "@eoussama/eomponents/css";



export function SignIn() {
  const [email, setEmail] = useState("");

  return (
    <form>
      <Field label="Email" type="email" color="blue" value={email} onChange={e => setEmail(e.target.value)} />
      <Button color="blue" type="submit">Sign in</Button>
    </form>
  );
}
```

Works with React 18 and 19. The package is marked `'use client'`, so components
can be imported directly into Server Components. Bundlers that have no use for
the directive may print a notice that it was ignored; that is harmless.

## Conventions

- **Props pass through.** Every component accepts the attributes of the element
  it renders (`onClick`, `disabled`, `aria-*`, `className`, `style`…) and
  forwards its `ref` to it. On a field, and on a checkbox, radio or switch with a
  label, they and the `ref` go to the control, while `className` and `style` go to
  the element around it.
- **`color`** takes a palette name (`"blue"`, `"danger"`), which becomes a
  class, or any CSS color (`"#0d9488"`), which becomes `--eo-accent`.
- **Controlled or not.** Form components are plain inputs: use `value` /
  `onChange` or `defaultValue`, as you would without the library.
- **`Button` defaults to `type="button"`**, so it never submits a form by
  accident.

## Components

| Component | Renders | Notes |
| --- | --- | --- |
| `Button`, `Piano` | `<button>`, `<div role="group">` | `loading`, `variant`, `size`, `block`, `icon` |
| `Cig` | `<span>` | |
| `Field` | `.eo-field` | `label`, `hint`, `error`, `as` |
| `Checkbox`, `Radio`, `Switch` | `<label>` + `<input>` | Children are the label; without children, the bare input. `indeterminate` on `Checkbox` |
| `Range`, `Select`, `FileInput` | the native control | |
| `Alert` | `<div>` | `title`, `variant` |
| `Card`, `CardHeader`, `CardBody`, `CardFooter` | `<article>` … | `level` on `CardHeader` |
| `Landleg` | `<header>` | `title`, `level`, `subtitle`, `actions` |
| `Dialog` | `<dialog>` | `open`, `onClose`, `title`, `footer` |
| `Disclosure`, `Accordion` | `<details>`, `<div>` | `summary`, `onToggle` |
| `Tabs`, `TabList`, `Tab`, `TabPanel` | | `value`, `defaultValue`, `onChange` |
| `Progress`, `Spinner` | `<progress>`, `<span>` | |

The page of each component lists its options, such as `color`, `variant` and `size`,
starting with [Button](/components/button#reference).

## Links that look like buttons

Components render one element each. For another element, use the class builder,
which is what the components use internally.

```tsx
import { classes } from "@eoussama/eomponents";
import Link from "next/link";



<Link className={classes.btn({ color: "blue", size: "lg" })} href="/docs">
  Read the docs
</Link>;
```

In a Server Component, import `classes` from the core package, as here: everything in
`@eoussama/eomponents-react` is client code, and only its components can be used there.

## Theme

```tsx
import { Button, useTheme } from "@eoussama/eomponents-react";



function ThemeToggle() {
  const { resolved, toggle } = useTheme();

  return (
    <Button onClick={toggle}>
      {resolved === "dark" ? "Light" : "Dark"}
      {" "}
      mode
    </Button>
  );
}
```

`useTheme()` returns `{ theme, resolved, setTheme, toggle }` and re-renders when
the theme changes from anywhere, including the operating system while the theme
is `auto`.

## Runtime configuration

The runtime API is re-exported: `configure`, `getTheme`, `setTheme`, `toggleTheme`,
`rememberTheme`, `setToken`, `setColor`, `setPrefix`, `classes`, `cx`.

```tsx
import { configure } from "@eoussama/eomponents-react";



configure({ theme: "auto", tokens: { radius: "8px" } });
```

## TypeScript

The props of every component that adds its own are exported: `IButtonProps`,
`IFieldProps`, `IDialogProps`… (`IChoiceProps` for `Radio` and `Switch`), along with
`TEoColor`, `TEoSize`, `TEoTheme`, `IEoConfig` and `IUseTheme`.
