import type { TEoSize } from "@eoussama/eomponents";
import { booleanAttribute, computed, Directive, input } from "@angular/core";
import { classes } from "@eoussama/eomponents";

import { EoAccent } from "./accent.directive";



/**
 * @description
 * A native `<select>` dressed as a key: `<select eoSelect>`.
 */
@Directive({
  selector: "select[eoSelect]",
})
export class EoSelect extends EoAccent {
  readonly size = input<TEoSize>();
  readonly block = input(false, { transform: booleanAttribute });

  protected readonly hostClass = computed(() =>
    classes.select({ color: this.color(), size: this.size(), block: this.block() }),
  );
}
