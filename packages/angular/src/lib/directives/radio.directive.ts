import { computed, Directive } from "@angular/core";
import { classes } from "@eoussama/eomponents";

import { EoAccent } from "./accent.directive";



/**
 * @description
 * A radio button: `<input type="radio" eoRadio name="plan" value="pro" />`.
 */
@Directive({
  selector: "input[type=radio][eoRadio]",
})
export class EoRadio extends EoAccent {
  protected readonly hostClass = computed(() => classes.radio({ color: this.color() }));
}
