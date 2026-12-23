import type { Signal } from "@angular/core";
import type { TEoColor } from "@eoussama/eomponents";
import { computed, Directive, input } from "@angular/core";
import { accentCss } from "@eoussama/eomponents";



/**
 * @description
 * What every colored component shares: the `color` input, its classes, and the
 * inline style that applies a color from outside the palette.
 */
@Directive({
  host: {
    "[class]": "hostClass()",
    "[style]": "hostStyle()",
  },
})
export abstract class EoAccent {
  /**
   * @description
   * A palette name or any CSS color.
   */
  readonly color = input<TEoColor>();

  protected abstract readonly hostClass: Signal<string>;
  protected readonly hostStyle = computed(() => accentCss(this.color()));
}
