# .NET (Blazor)

`EOmponents.Blazor` is a Razor class library that ships the stylesheet as a
static web asset and wraps it in components.

It needs .NET 10 or later.

## Install

```sh
dotnet add package EOmponents.Blazor
```

Link the stylesheet in `App.razor` (or `index.html` for WebAssembly):

```html
<link rel="stylesheet" href="_content/EOmponents.Blazor/eomponents.css" />
```

And import the namespace in `_Imports.razor`:

```razor
@using EOmponents.Blazor
```

## Use

```razor
<EoField Label="Email" Type="email" Color="blue" @bind-Value="email" />
<EoButton Color="blue" OnClick="SignIn">Sign in</EoButton>

<EoCheckbox Color="blue" @bind-Checked="remember">Remember me</EoCheckbox>
<EoSwitch Color="green" @bind-Checked="wifi">Wi-Fi</EoSwitch>

<EoAlert Color="danger" Title="Payment failed" role="alert">
    Check the card number and try again.
</EoAlert>

@code {
    private string email = "";
    private bool remember = true;
    private bool wifi;

    private void SignIn() { /* … */ }
}
```

## Components

| Component | Parameters |
| --- | --- |
| `EoButton` | `Color`, `Variant`, `Size`, `Block`, `Icon`, `Type`, `Loading`, `OnClick` |
| `EoPiano` | `Color`, `Vertical`, `Block` |
| `EoCig` | `Color`, `Variant`, `Size`, `Round` |
| `EoField` | `Label`, `Hint`, `Error`, `Color`, `Type`, `Block`, `Id`, `Placeholder`, `@bind-Value` |
| `EoCheckbox`, `EoSwitch` | `Color`, `Size`, `@bind-Checked` |
| `EoAlert` | `Color`, `Variant`, `Title` |
| `EoCard` | `Color`, `Title`, `Level`, `Footer` |
| `EoDisclosure` | `Summary`, `Color`, `Name`, `Open` |
| `EoProgress`, `EoSpinner` | `Color`, `Value`, `Max` · `Size`, `Label` |

Other attributes, such as `disabled` or `aria-label`, are passed to the underlying
element. On a field, checkbox or switch they go to the `<input>`, while `class` and
`style` go to the element around it.

There is no component yet for radios, ranges, selects, file inputs, landlegs, dialogs
and tabs.

## Anything else

The stylesheet is plain CSS, so every class in these docs works in Razor markup
directly, including the components that have no wrapper yet:

```razor
<dialog class="eo-dialog eo-red" @ref="dialog">…</dialog>
```

Tabs, range fills and `data-eo-open` need the small runtime. Include the script
and it wires up server-rendered markup on load:

```html
<script src="_content/EOmponents.Blazor/eomponents.global.js"></script>
```

After Blazor re-renders interactive content, call `EOmponents.autoInit()`
through JS interop.

## Other .NET stacks

MVC, Razor Pages and anything else that outputs HTML only need the CSS file
from `@eoussama/eomponents/dist/css` — copy it into `wwwroot` or use a CDN.
