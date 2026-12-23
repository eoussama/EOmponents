import type { TEoSize } from "@eoussama/eomponents";
import { computed, Directive, input } from "@angular/core";
import { classes } from "@eoussama/eomponents";

import { EoAccent } from "./accent.directive";



/**
 * @description
 * A loading indicator: `<eo-spinner />` or `<span eoSpinner>`.
 */
@Directive({
  selector: "eo-spinner, [eoSpinner]",
  host: {
    "role": "status",
    "[attr.aria-label]": "label()",
  },
})
export class EoSpinner extends EoAccent {
  readonly size = input<TEoSize>();
  /**
   * @description
   * Announced by screen readers.
   */
  readonly label = input("Loading");

  protected readonly hostClass = computed(() =>
    classes.spinner({ color: this.color(), size: this.size() }),
  );
}
