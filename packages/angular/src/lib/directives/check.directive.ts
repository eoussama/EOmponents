import type { TEoSize } from "@eoussama/eomponents";
import { computed, Directive, input } from "@angular/core";

import { classes } from "@eoussama/eomponents";



/**
 * @description
 * The label wrapping a checkbox, radio or switch: `<label eoCheck>`.
 */
@Directive({
  selector: "[eoCheck]",
  host: { "[class]": "hostClass()" },
})
export class EoCheck {
  readonly size = input<TEoSize>();

  protected readonly hostClass = computed(() => classes.check({ size: this.size() }));
}
