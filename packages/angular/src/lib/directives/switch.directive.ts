import { computed, Directive } from "@angular/core";
import { classes } from "@eoussama/eomponents";

import { EoAccent } from "./accent.directive";



/**
 * @description
 * An on/off switch: `<input type="checkbox" eoSwitch color="green" />`.
 */
@Directive({
  selector: "input[type=checkbox][eoSwitch]",
  host: {
    role: "switch",
  },
})
export class EoSwitch extends EoAccent {
  protected readonly hostClass = computed(() => classes.switch({ color: this.color() }));
}
