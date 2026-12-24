# Typography

Apart from page defaults (font, colors, no margin on `<body>`, monospaced code),
EOmponents does not restyle bare elements. You choose: a class per element, or
`.eo-prose` around content you do not control. To drop the defaults too, exclude the
`base` [module](/guide/sass#pick-modules).

## Prose

Wrap HTML without classes, such as Markdown output or CMS content, in `.eo-prose`.

```html demo
<article class="eo-prose">
  <h2>Vivid by default</h2>
  <p>Plain HTML in here is styled: a <a href="#prose">link</a>, a <mark>highlight</mark>, a shortcut like <kbd>Ctrl</kbd> + <kbd>K</kbd> and some <code>inline code</code>.</p>
  <blockquote>Flat, bright, and a little bit loud.</blockquote>
  <ul>
    <li>Extensible with CSS or SCSS</li>
    <li>Configurable at runtime</li>
  </ul>
  <pre>npm install @eoussama/eomponents</pre>
</article>
```

Elements that already carry a class are left alone, so components inside prose
keep their own look.

## Element classes

```html demo
<div class="eo-stack">
  <p style="margin: 0">
    A <a class="eo-link" href="#element-classes">link</a>,
    a <mark class="eo-mark">highlight</mark>,
    a <mark class="eo-mark eo-aqua">colored one</mark>
    and some <code class="eo-code">inline code</code>.
  </p>
  <p style="margin: 0">
    <kbd class="eo-kbd">Ctrl</kbd> + <kbd class="eo-kbd eo-blue">K</kbd> &nbsp; <kbd class="eo-kbd eo-red">Esc</kbd>
  </p>
  <blockquote class="eo-quote eo-violet">Colored quotes take the accent.</blockquote>
  <pre class="eo-code eo-code--block">const answer = 42;</pre>
</div>
```

| Class | On |
| --- | --- |
| `.eo-link` | `<a>` |
| `.eo-mark` | `<mark>`, yellow unless given an accent |
| `.eo-code`, `.eo-code--block` | `<code>`, `<pre>` |
| `.eo-kbd` | `<kbd>`, drawn as a key |
| `.eo-quote` | `<blockquote>` |

## Lists

```html demo
<div class="eo-row eo-row--auto">
  <ul class="eo-list eo-blue">
    <li>Colored markers</li>
    <li>Take the accent</li>
  </ul>
  <ul class="eo-list eo-list--check eo-green">
    <li>Accessible by default</li>
    <li>No JavaScript required</li>
  </ul>
  <ul class="eo-list eo-list--inline">
    <li>Inline</li>
    <li>Wrapping</li>
    <li>List</li>
  </ul>
</div>
```

Modifiers: `--check`, `--inline`, `--none` (no markers, no indent).

## Rules

```html demo
<hr class="eo-hr" />
<hr class="eo-hr eo-hr--fade eo-orange" />
<hr class="eo-hr eo-hr--fade-left eo-blue" />
<hr class="eo-hr eo-hr--fade-right eo-pink" />
```

## Fonts

The default stack starts with Roboto and falls back to the system font. The
library does not download fonts; to use Roboto, load it yourself, or point
`--eo-font` at something else.

```css
:root {
  --eo-font: 'Inter', system-ui, sans-serif;
  --eo-font-mono: 'JetBrains Mono', ui-monospace, monospace;
}
```
