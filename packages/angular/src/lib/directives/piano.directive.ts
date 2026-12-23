import { booleanAttribute, computed, Directive, input } from "@angular/core";
import { classes } from "@eoussama/eomponents";

import { EoAccent } from "./accent.directive";



/**
 * @description
 * A row of buttons fused into one bar. Give it an `aria-label`.
 */
@Directive({
  selector: "[eoPiano]",
  host: {
    role: "group",
  },
})
export class EoPiano extends EoAccent {
  readonly vertical = input(false, { transform: booleanAttribute });
  readonly block = input(false, { transform: booleanAttribute });

  protected readonly hostClass = computed(() =>
    classes.piano({ color: this.color(), vertical: this.vertical(), block: this.block() }),
  );
}
