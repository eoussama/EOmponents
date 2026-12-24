# EOmponents.Blazor

Blazor components for [EOmponents](https://eomponents.ouss.es), the vivid lightweight stylesheet. Works with Blazor Server, WebAssembly and static rendering, on .NET 10 and later.

## Installation

```bash
dotnet add package EOmponents.Blazor
```

The stylesheet comes with the package. Link it in `App.razor`, or in `index.html` for WebAssembly:

```html
<link rel="stylesheet" href="_content/EOmponents.Blazor/eomponents.css" />
```

And add the namespace to `_Imports.razor`:

```razor
@using EOmponents.Blazor
```

## Usage

```razor
<EoField Label="Email" Type="email" Color="blue" @bind-Value="email" />
<EoCheckbox Color="blue" @bind-Checked="remember">Remember me</EoCheckbox>
<EoButton Color="blue" OnClick="SignIn">Sign in</EoButton>
```

There are components for buttons, pianos, cigs, fields, checkboxes, switches, alerts, cards, disclosures, progress bars and spinners. Everything else in the stylesheet, such as dialogs, tables and the grid, works with plain classes, and `Eo.Block("btn", "blue")` builds class names for your own markup. Tabs, and opening dialogs from markup, also need the script in the package:

```html
<script src="_content/EOmponents.Blazor/eomponents.global.js"></script>
```

Every component, with its parameters, is in the [Blazor guide](https://eomponents.ouss.es/frameworks/blazor), and the [component pages](https://eomponents.ouss.es/components/button) have an example of each.

## Development

The stylesheet comes from the JavaScript build, so run that first, at the root of the [repository](https://github.com/eoussama/eomponents):

```bash
pnpm install
pnpm build
pnpm test:blazor
```

## License

[Apache-2.0](https://github.com/eoussama/eomponents/blob/master/LICENSE)

Made by [Oussama Essamadi](https://ouss.es). If EOmponents is useful to you, you can [leave a tip](https://to.ouss.es/tip).
