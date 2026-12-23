import { ChangeDetectionStrategy, Component, computed, input, model } from "@angular/core";
import { classes } from "@eoussama/eomponents";

import { EoAccent } from "../directives";



/**
 * @description
 * Collapsible content on native `<details>`.
 * Give several the same `name` to make them mutually exclusive.
 *
 * @example
 * <details eoDisclosure summary="Shipping" [(open)]="expanded" name="faq">…</details>
 */
@Component({
  selector: "details[eoDisclosure]",
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    "[open]": "open()",
    "(toggle)": "open.set($any($event.target).open)",
  },
  template: `
    <summary>{{ summary() }}</summary>
    <div [class]="bodyClass"><ng-content /></div>
  `,
})
export class EoDisclosure extends EoAccent {
  /**
   * @description
   * The always-visible heading that toggles the content.
   */
  readonly summary = input.required<string>();
  /**
   * @description
   * Whether the content is shown. Two-way bindable.
   */
  readonly open = model(false);

  protected readonly hostClass = computed(() => classes.disclosure({ color: this.color() }));
  protected readonly bodyClass = classes.disclosureBody();
}
