import { Directive } from "@angular/core";

import { classes } from "@eoussama/eomponents";



/**
 * @description
 * Stacks disclosures with consistent spacing.
 */
@Directive({ selector: "[eoAccordion]", host: { "[class]": "hostClass" } })
export class EoAccordion {
  protected readonly hostClass = classes.accordion();
}
