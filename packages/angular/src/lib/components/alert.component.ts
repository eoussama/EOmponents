import type { IAlertOptions } from "@eoussama/eomponents";
import { ChangeDetectionStrategy, Component, computed, input } from "@angular/core";
import { classes } from "@eoussama/eomponents";

import { EoAccent } from "../directives";



/**
 * @description
 * A callout. Set `role="alert"` for urgent messages or `role="status"` for
 * polite ones; leave it out for static content.
 *
 * @example
 * <eo-alert color="danger" title="Payment failed" role="alert">Try again.</eo-alert>
 */
@Component({
  selector: "eo-alert, [eoAlert]",
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    "[style.display]": "\"block\"",
  },
  template: `
    @if (title(); as text) {
      <p [class]="titleClass">{{ text }}</p>
    }
    <ng-content />
  `,
})
export class EoAlert extends EoAccent {
  readonly variant = input<IAlertOptions["variant"]>();
  readonly title = input<string>();

  protected readonly hostClass = computed(() =>
    classes.alert({ color: this.color(), variant: this.variant() }),
  );

  protected readonly titleClass = classes.alertTitle();
}
