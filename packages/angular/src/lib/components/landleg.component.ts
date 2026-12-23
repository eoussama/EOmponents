import type { ILandlegOptions } from "@eoussama/eomponents";
import { ChangeDetectionStrategy, Component, computed, input } from "@angular/core";
import { classes } from "@eoussama/eomponents";

import { EoAccent } from "../directives";



/**
 * @description
 * The big landing banner.
 *
 * @example
 * <header eoLandleg color="dark" gradient="radial" title="Hello" subtitle="World">
 *   <div eoLandlegActions><button eoButton>Start</button></div>
 * </header>
 */
@Component({
  selector: "eo-landleg, [eoLandleg]",
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (title(); as text) {
      <h1 [class]="titleClass">{{ text }}</h1>
    }
    @if (subtitle(); as text) {
      <p [class]="subtitleClass">{{ text }}</p>
    }
    <ng-content />
  `,
})
export class EoLandleg extends EoAccent {
  readonly size = input<ILandlegOptions["size"]>();
  readonly gradient = input<ILandlegOptions["gradient"]>();
  readonly align = input<ILandlegOptions["align"]>();
  readonly title = input<string>();
  readonly subtitle = input<string>();

  protected readonly hostClass = computed(() =>
    classes.landleg({
      color: this.color(),
      size: this.size(),
      gradient: this.gradient(),
      align: this.align(),
    }),
  );

  protected readonly titleClass = classes.landlegTitle();
  protected readonly subtitleClass = classes.landlegSubtitle();
}
