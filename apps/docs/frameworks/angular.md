# Angular

```sh
npm install @eoussama/eomponents-angular @eoussama/eomponents
```

Add the stylesheet to the `styles` of your build target in `angular.json`:

```json
{
  "styles": ["node_modules/@eoussama/eomponents/dist/css/eomponents.css", "src/styles.css"]
}
```

Then import what a component uses, or everything at once.

```ts
import { Component } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { EOMPONENTS } from "@eoussama/eomponents-angular";



@Component({
  selector: "app-sign-in",
  imports: [EOMPONENTS, FormsModule],
  template: `
    <form>
      <eo-field label="Email" color="blue">
        <input eoInput type="email" name="email" [(ngModel)]="email" />
      </eo-field>
      <button eoButton color="blue" type="submit">Sign in</button>
    </form>
  `,
})
export class SignIn {
  email = "";
}
```

Requires Angular 22 or newer. Everything is standalone, uses signal inputs and
works without zones.

## Directives, not wrappers

Most of the package is **attribute directives on native elements**. Your
template keeps the real `<button>`, `<input>` and `<select>`, so `ngModel`,
reactive forms, `routerLink`, `disabled` and everything else in Angular keep
working exactly as before.

```html
<button eoButton color="blue" size="lg" [loading]="saving()">Save</button>
<a eoButton variant="ghost" routerLink="/docs">Docs</a>

<label eoCheck>
  <input type="checkbox" eoCheckbox color="blue" [formControl]="remember" /> Remember me
</label>

<input type="range" eoRange min="0" max="100" [(ngModel)]="volume" aria-label="Volume" />
```

Components are used only where a template is needed: fields, alerts, landlegs,
dialogs and disclosures.

## Reference

The class to import has the name of the selector: `eoButton` is `EoButton`, `eo-field` is
`EoField`, `eoInput` is `EoInput`. `EOMPONENTS` holds them all.

| Selector | Inputs |
| --- | --- |
| `eoButton` on `button`, `a`, `input[type=button]`, `input[type=submit]` | `color`, `variant`, `size`, `block`, `icon`, `loading`, `aria-disabled` |
| `[eoPiano]` | `color`, `vertical`, `block` |
| `[eoCig]` | `color`, `variant`, `size`, `round` |
| `eo-field` | `label`, `hint`, `error`, `color`, `block` |
| `[eoInput]` | `id`, `placeholder`, `aria-invalid`, `aria-describedby` |
| `[eoCheck]` | `size` |
| `input[eoCheckbox]` | `color`, `indeterminate` |
| `input[eoRadio]`, `input[eoSwitch]` | `color` |
| `input[eoRange]`, `input[eoFile]` | `color` |
| `select[eoSelect]` | `color`, `size`, `block` |
| `eo-alert`, `[eoAlert]` | `color`, `variant`, `title` |
| `[eoCard]`, `[eoCardHeader]`, `[eoCardBody]`, `[eoCardFooter]` | `color` |
| `eo-landleg`, `[eoLandleg]`, `[eoLandlegActions]` | `color`, `size`, `gradient`, `align`, `title`, `level`, `subtitle` |
| `dialog[eoDialog]`, `[eoDialogFooter]` | `[(open)]`, `title`, `color`, `size`, `dismissOnBackdrop`, `closeLabel`, `(closed)` |
| `details[eoDisclosure]`, `[eoAccordion]` | `summary`, `color`, `[(open)]` |
| `[eoTabs]`, `[eoTabList]`, `button[eoTab]`, `[eoTabPanel]` | `[(selected)]`, `color`, `vertical`, `fill`, `activation` |
| `progress[eoProgress]` | `color` |
| `eo-spinner`, `[eoSpinner]` | `color`, `size`, `label` |

Boolean inputs accept bare attributes: `<button eoButton block>`. The two-way `open`
does not: write `[open]="true"`.

## Validation messages

`eo-field` shows whatever you pass as `error` and marks the control invalid.
Decide when with your form state:

```html
<eo-field label="Email" [error]="email.touched && email.invalid ? 'Enter a valid email' : null">
  <input eoInput type="email" [formControl]="email" />
</eo-field>
```

## Theme

```ts
import { Component, inject } from "@angular/core";
import { EOMPONENTS, EoThemeService } from "@eoussama/eomponents-angular";



@Component({
  selector: "app-theme-toggle",
  imports: [EOMPONENTS],
  template: `<button eoButton (click)="theme.toggle()">{{ theme.resolved() === 'dark' ? 'Light' : 'Dark' }} mode</button>`,
})
export class ThemeToggle {
  protected readonly theme = inject(EoThemeService);
}
```

`theme()` and `resolved()` are signals; `set()` and `toggle()` change the theme.

## Runtime configuration

```ts
import { bootstrapApplication } from "@angular/platform-browser";
import { provideEOmponents } from "@eoussama/eomponents-angular";
import { App } from "./app/app";



bootstrapApplication(App, {
  providers: [
    provideEOmponents({
      theme: "auto",
      rememberTheme: true,
      tokens: { radius: "8px" },
    }),
  ],
});
```

Optional: the directives work without it. During server rendering only `prefix` is
applied; the rest waits for the browser.

The runtime API is re-exported, to change something later: `configure`, `getTheme`,
`setTheme`, `toggleTheme`, `rememberTheme`, `setToken`, `setColor`, `setPrefix`,
`classes`, `cx`.
