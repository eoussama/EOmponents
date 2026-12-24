# Field

A text control with a floating label, in pure CSS.

```html demo
<div class="eo-field eo-blue">
  <div class="eo-field__box">
    <input class="eo-field__input" id="demo-email" type="email" placeholder=" " aria-describedby="demo-email-hint" />
    <label class="eo-field__label" for="demo-email">Email</label>
  </div>
  <p class="eo-field__hint" id="demo-email-hint">We never share it.</p>
</div>
```

::: code-group

```tsx [React]
import { Field } from "@eoussama/eomponents-react";



<Field
  label="Email"
  type="email"
  hint="We never share it."
  color="blue"
  value={email}
  onChange={event => setEmail(event.target.value)}
/>;
```

```vue [Vue]
<EoField v-model="email" label="Email" type="email" hint="We never share it." color="blue" />
```

```svelte [Svelte]
<Field bind:value={email} label="Email" type="email" hint="We never share it." color="blue" />
```

```html [Angular]
<eo-field label="Email" hint="We never share it." color="blue">
  <input eoInput type="email" [(ngModel)]="email" />
</eo-field>
```

```razor [Blazor]
<EoField Label="Email" Type="email" Hint="We never share it." Color="blue" @bind-Value="email" />
```

:::

The components generate the ids and wire `for`, `aria-describedby` and
`aria-invalid` for you. An `aria-describedby` of your own is kept next to theirs.

## How the label floats

The control comes **before** the label and carries `placeholder=" "` (a single
space). While that placeholder is showing, with the control empty and not
focused, the label rests inside. A real placeholder works too and appears once
the label has moved away.

Controls without a placeholder, such as selects and date inputs, simply keep the
label floated.

## States

```html demo
<div class="eo-row eo-row--auto">
  <div class="eo-field eo-green">
    <div class="eo-field__box">
      <input class="eo-field__input" id="demo-filled" value="Oussama" placeholder=" " />
      <label class="eo-field__label" for="demo-filled">Filled</label>
    </div>
  </div>

  <div class="eo-field">
    <div class="eo-field__box">
      <input class="eo-field__input" id="demo-invalid" value="nope" placeholder=" " aria-invalid="true" aria-describedby="demo-invalid-error" />
      <label class="eo-field__label" for="demo-invalid">Username</label>
    </div>
    <p class="eo-field__error" id="demo-invalid-error">That name is taken.</p>
  </div>

  <div class="eo-field">
    <div class="eo-field__box">
      <input class="eo-field__input" id="demo-disabled" placeholder=" " disabled />
      <label class="eo-field__label" for="demo-disabled">Disabled</label>
    </div>
  </div>
</div>
```

A field turns red when its control has `aria-invalid="true"`: set the attribute
that assistive technology needs and the style follows. In the components, pass
`error="…"`: it replaces the hint and marks the control invalid.

## Textarea and select

```html demo
<div class="eo-row eo-row--auto">
  <div class="eo-field eo-violet">
    <div class="eo-field__box">
      <select class="eo-field__input" id="demo-country">
        <option>Morocco</option>
        <option>Japan</option>
        <option>Portugal</option>
      </select>
      <label class="eo-field__label" for="demo-country">Country</label>
    </div>
  </div>

  <div class="eo-field eo-orange">
    <div class="eo-field__box">
      <textarea class="eo-field__input" id="demo-message" placeholder=" "></textarea>
      <label class="eo-field__label" for="demo-message">Message</label>
    </div>
  </div>
</div>
```

::: code-group

```tsx [React]
import { Field } from "@eoussama/eomponents-react";



<>
  <Field label="Country" as="select" defaultValue="ma">
    <option value="ma">Morocco</option>
    <option value="jp">Japan</option>
  </Field>

  <Field label="Message" as="textarea" rows={4} />
</>;
```

```vue [Vue]
<EoField v-model="country" label="Country" as="select">
  <option value="ma">Morocco</option>
  <option value="jp">Japan</option>
</EoField>

<EoField v-model="message" label="Message" as="textarea" rows="4" />
```

```svelte [Svelte]
<Field bind:value={country} label="Country" as="select">
  <option value="ma">Morocco</option>
  <option value="jp">Japan</option>
</Field>

<Field bind:value={message} label="Message" as="textarea" rows={4} />
```

```html [Angular]
<eo-field label="Country">
  <select eoInput [(ngModel)]="country">
    <option value="ma">Morocco</option>
    <option value="jp">Japan</option>
  </select>
</eo-field>

<eo-field label="Message">
  <textarea eoInput rows="4" [(ngModel)]="message"></textarea>
</eo-field>
```

```razor [Blazor]
<div class="eo-field">
    <div class="eo-field__box">
        <select class="eo-field__input" id="country" @bind="country">
            <option value="ma">Morocco</option>
            <option value="jp">Japan</option>
        </select>
        <label class="eo-field__label" for="country">Country</label>
    </div>
</div>

<div class="eo-field">
    <div class="eo-field__box">
        <textarea class="eo-field__input" id="message" rows="4" placeholder=" " @bind="message"></textarea>
        <label class="eo-field__label" for="message">Message</label>
    </div>
</div>
```

:::

## Reference

| Class | |
| --- | --- |
| `.eo-field` | Wrapper; carries the accent. `--block` for full width, `--invalid` to force the invalid look. |
| `.eo-field__box` | The bordered box around control and label. |
| `.eo-field__input` | The `<input>`, `<textarea>` or `<select>`. |
| `.eo-field__label` | The floating label; must follow the control. |
| `.eo-field__hint`, `.eo-field__error` | Text under the box. |

| Component prop | |
| --- | --- |
| `label` | Required. The control's accessible name. |
| `hint`, `error` | Text under the control. |
| `color` | palette name, alias or CSS color |
| `block` | boolean |
| `as` | `input` · `textarea` · `select` (in Angular, project the element you want; in Blazor, `<input>` only, with the markup above for the others) |
