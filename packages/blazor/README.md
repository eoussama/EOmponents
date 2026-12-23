# EOmponents.Blazor

Blazor components for [EOmponents](https://github.com/eoussama/eomponents#readme), as a Razor class library.

> **Status: unverified preview.** These components mirror the markup of the
> other bindings, but this project has not been compiled or tested yet — there
> was no .NET SDK where it was written. Expect to fix a detail or two on the
> first `dotnet build`. It is not on NuGet.

## Build

The stylesheet comes from the JavaScript build, so run that first:

```sh
pnpm install
pnpm build          # also copies the CSS into packages/blazor/wwwroot
dotnet build packages/blazor
```

## Use

```sh
dotnet add reference path/to/packages/blazor/EOmponents.Blazor.csproj
```

```html
<!-- App.razor, or index.html for WebAssembly -->
<link rel="stylesheet" href="_content/EOmponents.Blazor/eomponents.css" />
```

```razor
@using EOmponents.Blazor

<EoField Label="Email" Type="email" Color="blue" @bind-Value="email" />
<EoButton Color="blue" OnClick="SignIn">Sign in</EoButton>
<EoCheckbox Color="blue" @bind-Checked="remember">Remember me</EoCheckbox>
```

## What is here

`EoButton`, `EoPiano`, `EoCig`, `EoField`, `EoCheckbox`, `EoSwitch`, `EoAlert`,
`EoCard`, `EoDisclosure`, `EoProgress`, `EoSpinner`, and the `Eo` helper class
for building class names in your own markup.

Everything else in the stylesheet — dialogs, tabs, tables, the grid — works in
Razor markup with plain classes. See the docs page *Frameworks → .NET (Blazor)*.

## To do

- Compile and test (bUnit).
- `EoRadio`, `EoRange`, `EoSelect`, `EoDialog` (needs a little JS interop for
  `showModal()`), `EoTabs` (needs `EOmponents.autoInit()` after render).
- Publish to NuGet.
