import type { ICigOptions, TEoSize } from "@eoussama/eomponents";
import { booleanAttribute, computed, Directive, input } from "@angular/core";
import { classes } from "@eoussama/eomponents";

import { EoAccent } from "./accent.directive";



/**
 * @description
 * A small label, badge or tag: `<span eoCig color="green" round>new</span>`.
 */
@Directive({
  selector: "[eoCig]",
})
export class EoCig extends EoAccent {
  readonly variant = input<ICigOptions["variant"]>();
  readonly size = input<TEoSize>();
  readonly round = input(false, { transform: booleanAttribute });

  protected readonly hostClass = computed(() =>
    classes.cig({
      color: this.color(),
      variant: this.variant(),
      size: this.size(),
      round: this.round(),
    }),
  );
}
