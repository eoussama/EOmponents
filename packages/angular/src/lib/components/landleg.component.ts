import type { ILandlegOptions, TEoHeadingLevel } from "@eoussama/eomponents";
import { ChangeDetectionStrategy, Component, computed, input, numberAttribute } from "@angular/core";
import { classes } from "@eoussama/eomponents";

import { EoTitled } from "../directives";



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
      <h1 [class]="titleClass" [attr.aria-level]="level() === 1 ? null : level()">{{ text }}</h1>
    }
    @if (subtitle(); as text) {
      <p [class]="subtitleClass">{{ text }}</p>
    }
    <ng-content />
  `,
})
export class EoLandleg extends EoTitled {
  readonly size = input<ILandlegOptions["size"]>();
  readonly gradient = input<ILandlegOptions["gradient"]>();
  readonly align = input<ILandlegOptions["align"]>();
  /**
   * @description
   * Level of the title. Raise it when the page already has an `<h1>`.
   */
  readonly level = input<TEoHeadingLevel, unknown>(1, { transform: value => numberAttribute(value, 1) as TEoHeadingLevel });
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
