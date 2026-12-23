import { Directive } from "@angular/core";

import { classes } from "@eoussama/eomponents";



/**
 * @description
 * The footer of a dialog, usually holding its buttons.
 */
@Directive({ selector: "[eoDialogFooter]", host: { "[class]": "hostClass" } })
export class EoDialogFooter {
  protected readonly hostClass = classes.dialogFooter();
}
