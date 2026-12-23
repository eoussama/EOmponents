import { computed, Directive } from "@angular/core";
import { classes } from "@eoussama/eomponents";

import { EoAccent } from "./accent.directive";



/**
 * @description
 * A progress bar: `<progress eoProgress color="green" value="3" max="10">`. Omit `value` for the indeterminate animation.
 */
@Directive({
  selector: "progress[eoProgress]",
})
export class EoProgress extends EoAccent {
  protected readonly hostClass = computed(() => classes.progress({ color: this.color() }));
}
