import { Directive } from "@angular/core";

import { classes } from "@eoussama/eomponents";



/**
 * @description
 * The row of buttons or links under a landleg's text.
 */
@Directive({ selector: "[eoLandlegActions]", host: { "[class]": "hostClass" } })
export class EoLandlegActions {
  protected readonly hostClass = classes.landlegActions();
}
