import { computed, Directive } from "@angular/core";
import { classes } from "@eoussama/eomponents";

import { EoAccent } from "./accent.directive";



/**
 * @description
 * A file picker with a styled button: `<input type="file" eoFile />`.
 */
@Directive({
  selector: "input[type=file][eoFile]",
})
export class EoFile extends EoAccent {
  protected readonly hostClass = computed(() => classes.file({ color: this.color() }));
}
