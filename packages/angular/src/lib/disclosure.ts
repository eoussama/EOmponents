import {
  ChangeDetectionStrategy,
  Component,
  computed,
  Directive,
  input,
  model,
} from '@angular/core';
import { classes, type EoColor } from '@eomponents/core';
import { accent } from './shared';

/**
 * Collapsible content on native `<details>`:
 *
 *   <details eoDisclosure summary="Shipping" [(open)]="expanded" name="faq">…</details>
 *
 * Give several the same `name` to make them mutually exclusive.
 */
@Component({
  selector: 'details[eoDisclosure]',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '[class]': 'hostClass()',
    '[style]': 'hostStyle()',
    '[open]': 'open()',
    '(toggle)': 'open.set($any($event.target).open)',
  },
  template: `
    <summary>{{ summary() }}</summary>
    <div [class]="bodyClass"><ng-content /></div>
  `,
})
export class EoDisclosure {
  /** The always-visible heading that toggles the content. */
  readonly summary = input.required<string>();
  readonly color = input<EoColor>();
  /** Whether the content is shown. Two-way bindable. */
  readonly open = model(false);

  protected readonly hostClass = computed(() => classes.disclosure({ color: this.color() }));
  protected readonly hostStyle = computed(() => accent(this.color()));
  protected readonly bodyClass = classes.disclosureBody();
}

/** Stacks disclosures with consistent spacing. */
@Directive({ selector: '[eoAccordion]', host: { '[class]': 'hostClass' } })
export class EoAccordion {
  protected readonly hostClass = classes.accordion();
}
