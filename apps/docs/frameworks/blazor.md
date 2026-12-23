# .NET (Blazor)

`EOmponents.Blazor` is a Razor class library that ships the stylesheet as a
static web asset and wraps it in components.

::: warning Unverified preview
The Blazor package lives in `packages/blazor` and follows the same markup as
every other binding, but it has **not been compiled or tested yet** and is not
on NuGet. Expect to fix a detail or two on the first `dotnet build`.
:::

## Reference the project

The stylesheet comes from the JavaScript build, so run `pnpm install && pnpm build`
at the repository root once: it copies the CSS into the project's `wwwroot`.

```sh
dotnet add reference path/to/packages/blazor/EOmponents.Blazor.csproj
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
| `EoButton` | `Color`, `Variant`, `Size`, `Block`, `Loading`, `OnClick` |
| `EoPiano` | `Color`, `Vertical` |
| `EoCig` | `Color`, `Variant`, `Size`, `Round` |
| `EoField` | `Label`, `Hint`, `Error`, `Color`, `Type`, `@bind-Value` |
| `EoCheckbox`, `EoSwitch` | `Color`, `@bind-Checked` |
| `EoAlert` | `Color`, `Variant`, `Title` |
| `EoCard` | `Color`, `Title`, `Footer` |
| `EoDisclosure` | `Summary`, `Color`, `Name`, `Open` |
| `EoProgress`, `EoSpinner` | `Color`, `Value`, `Max` · `Size`, `Label` |

Unmatched attributes (`disabled`, `aria-label`, `class`…) are passed to the
underlying element.

## Anything else

The stylesheet is plain CSS, so every class in these docs works in Razor markup
directly — including the components that have no wrapper yet:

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
