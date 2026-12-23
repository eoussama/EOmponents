import type { IBtnOptions, TEoSize } from "@eoussama/eomponents";
import { booleanAttribute, computed, Directive, input } from "@angular/core";
import { classes } from "@eoussama/eomponents";

import { EoAccent } from "./accent.directive";



/**
 * @description
 * A button with the EOmponents "key" look. Works on buttons and links.
 *
 * @example
 * <button eoButton color="blue" size="lg">Save</button>
 * <a eoButton variant="ghost" routerLink="/docs">Docs</a>
 */
@Directive({
  selector: "button[eoButton], a[eoButton], input[type=button][eoButton], input[type=submit][eoButton]",
  host: {
    "[attr.aria-busy]": "loading() ? \"true\" : null",
  },
})
export class EoButton extends EoAccent {
  readonly variant = input<IBtnOptions["variant"]>();
  readonly size = input<TEoSize>();
  /**
   * @description
   * Stretch to the container's width.
   */
  readonly block = input(false, { transform: booleanAttribute });
  /**
   * @description
   * Square, for a single icon.
   */
  readonly icon = input(false, { transform: booleanAttribute });
  /**
   * @description
   * Shows a spinner and blocks interaction while keeping the button's size.
   */
  readonly loading = input(false, { transform: booleanAttribute });

  protected readonly hostClass = computed(() =>
    classes.btn({
      color: this.color(),
      variant: this.variant(),
      size: this.size(),
      block: this.block(),
      icon: this.icon(),
    }),
  );
}
