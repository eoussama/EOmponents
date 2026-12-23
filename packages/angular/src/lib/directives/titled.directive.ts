import { Directive, input } from "@angular/core";

import { EoAccent } from "./accent.directive";



/**
 * @description
 * What every component that draws its own title shares: the `title` input.
 */
@Directive({
  host: {
    // The input leaves its attribute behind, which would show as a tooltip.
    "[attr.title]": "null",
  },
})
export abstract class EoTitled extends EoAccent {
  /**
   * @description
   * The heading. In a dialog, also its accessible name.
   */
  readonly title = input<string>();
}
