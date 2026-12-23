import { booleanAttribute, computed, Directive, effect, ElementRef, inject, input } from "@angular/core";
import { classes } from "@eoussama/eomponents";

import { EoAccent } from "./accent.directive";



/**
 * @description
 * A checkbox: `<input type="checkbox" eoCheckbox color="blue" [(ngModel)]="on" />`.
 * A real input, so forms work untouched.
 */
@Directive({
  selector: "input[type=checkbox][eoCheckbox]",
})
export class EoCheckbox extends EoAccent {
  private readonly element = inject<ElementRef<HTMLInputElement>>(ElementRef).nativeElement;

  /**
   * @description
   * Shows the "mixed" state. Purely visual.
   */
  readonly indeterminate = input(false, { transform: booleanAttribute });

  protected readonly hostClass = computed(() => classes.checkbox({ color: this.color() }));

  /**
   * @description
   * Follows `indeterminate`, which only exists as a property.
   */
  constructor() {
    super();

    effect(() => {
      this.element.indeterminate = this.indeterminate();
    });
  }
}
