# Checkbox, radio & switch

Real `<input>` elements, restyled. Keyboard, forms and screen readers work
untouched, and no JavaScript is involved.

## Checkbox

```html demo
<div class="eo-cluster eo-gap-4">
  <label class="eo-check"><input type="checkbox" class="eo-checkbox" checked /> Default</label>
  <label class="eo-check"><input type="checkbox" class="eo-checkbox eo-blue" checked /> Blue</label>
  <label class="eo-check"><input type="checkbox" class="eo-checkbox eo-red" /> Unchecked</label>
  <label class="eo-check"><input type="checkbox" class="eo-checkbox eo-blue" checked disabled /> Disabled</label>
</div>
```

::: code-group

```tsx [React]
import { Checkbox } from "@eoussama/eomponents-react";



<Checkbox color="blue" checked={remember} onChange={e => setRemember(e.target.checked)}>
  Remember me
</Checkbox>;
```

```vue [Vue]
<EoCheckbox v-model="remember" color="blue">Remember me</EoCheckbox>
```

```svelte [Svelte]
<Checkbox bind:checked={remember} color="blue">Remember me</Checkbox>
```

```html [Angular]
<label eoCheck>
  <input type="checkbox" eoCheckbox color="blue" [(ngModel)]="remember" /> Remember me
</label>
```

:::

`.eo-check` is the label wrapper: it lines the control up with its text and
handles the disabled look. The "mixed" state is the input's own
`indeterminate` property (a prop on the components).

## Radio

```html demo
<fieldset class="eo-cluster eo-gap-4" style="margin: 0; padding: 0; border: 0">
  <legend class="eo-sr-only">Plan</legend>
  <label class="eo-check"><input type="radio" name="demo-plan" class="eo-radio eo-orange" checked /> Free</label>
  <label class="eo-check"><input type="radio" name="demo-plan" class="eo-radio eo-orange" /> Pro</label>
  <label class="eo-check"><input type="radio" name="demo-plan" class="eo-radio eo-orange" disabled /> Team</label>
</fieldset>
```

::: code-group

```tsx [React]
<>
  <Radio name="plan" value="free" checked={plan === "free"} onChange={() => setPlan("free")}>Free</Radio>
  <Radio name="plan" value="pro" checked={plan === "pro"} onChange={() => setPlan("pro")}>Pro</Radio>
</>;
```

```vue [Vue]
<EoRadio v-model="plan" value="free" name="plan">Free</EoRadio>
<EoRadio v-model="plan" value="pro" name="plan">Pro</EoRadio>
```

```svelte [Svelte]
<Radio bind:group={plan} value="free" name="plan">Free</Radio>
<Radio bind:group={plan} value="pro" name="plan">Pro</Radio>
```

```html [Angular]
<label eoCheck><input type="radio" eoRadio name="plan" value="free" [(ngModel)]="plan" /> Free</label>
<label eoCheck><input type="radio" eoRadio name="plan" value="pro" [(ngModel)]="plan" /> Pro</label>
```

:::

Group radios in a `<fieldset>` with a `<legend>` so the question is announced.

## Switch

A checkbox with `role="switch"`: same element, different meaning — an immediate
on/off setting rather than a choice to submit.

```html demo
<div class="eo-cluster eo-gap-4">
  <label class="eo-check"><input type="checkbox" role="switch" class="eo-switch eo-green" checked /> Wi-Fi</label>
  <label class="eo-check"><input type="checkbox" role="switch" class="eo-switch" /> Bluetooth</label>
  <label class="eo-check"><input type="checkbox" role="switch" class="eo-switch eo-orange" disabled /> Airplane mode</label>
</div>
```

::: code-group

```tsx [React]
<Switch color="green" checked={wifi} onChange={e => setWifi(e.target.checked)}>Wi-Fi</Switch>;
```

```vue [Vue]
<EoSwitch v-model="wifi" color="green">Wi-Fi</EoSwitch>
```

```svelte [Svelte]
<Switch bind:checked={wifi} color="green">Wi-Fi</Switch>
```

```html [Angular]
<label eoCheck><input type="checkbox" eoSwitch color="green" [(ngModel)]="wifi" /> Wi-Fi</label>
```

:::

## Sizes

Controls are sized in `em`. `--sm` and `--lg` on the wrapper scale control and
label together.

```html demo
<div class="eo-cluster eo-gap-4">
  <label class="eo-check eo-check--sm"><input type="checkbox" class="eo-checkbox eo-pink" checked /> Small</label>
  <label class="eo-check"><input type="checkbox" class="eo-checkbox eo-pink" checked /> Medium</label>
  <label class="eo-check eo-check--lg"><input type="checkbox" class="eo-checkbox eo-pink" checked /> Large</label>
</div>
```

## Reference

| Class | |
| --- | --- |
| `.eo-check`, `--sm`, `--lg` | Label wrapper. |
| `.eo-checkbox` | On `<input type="checkbox">`. |
| `.eo-radio` | On `<input type="radio">`. |
| `.eo-switch` | On `<input type="checkbox" role="switch">`. |

A control without visible text needs an `aria-label`.
