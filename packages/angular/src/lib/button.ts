import { booleanAttribute, computed, Directive, input } from '@angular/core';
import { classes, type BtnOptions, type EoColor, type EoSize } from '@eomponents/core';
import { accent } from './shared';

/**
 * A button with the EOmponents "key" look. Works on buttons and links:
 *
 *   <button eoButton color="blue" size="lg">Save</button>
 *   <a eoButton variant="ghost" routerLink="/docs">Docs</a>
 */
@Directive({
  selector: 'button[eoButton], a[eoButton], input[type=button][eoButton], input[type=submit][eoButton]',
  host: {
    '[class]': 'hostClass()',
    '[style]': 'hostStyle()',
    '[attr.aria-busy]': 'loading() ? "true" : null',
  },
})
export class EoButton {
  readonly color = input<EoColor>();
  readonly variant = input<BtnOptions['variant']>();
  readonly size = input<EoSize>();
  /** Stretch to the container's width. */
  readonly block = input(false, { transform: booleanAttribute });
  /** Square, for a single icon. */
  readonly icon = input(false, { transform: booleanAttribute });
  /** Shows a spinner and blocks interaction while keeping the button's size. */
  readonly loading = input(false, { transform: booleanAttribute });

  protected readonly hostClass = computed(() =>
    classes.btn({
      color: this.color(),
      variant: this.variant(),
      size: this.size(),
      block: this.block(),
      icon: this.icon(),
    }),
  );
  protected readonly hostStyle = computed(() => accent(this.color()));
}

/** A row of buttons fused into one bar. Give it an `aria-label`. */
@Directive({
  selector: '[eoPiano]',
  host: {
    role: 'group',
    '[class]': 'hostClass()',
    '[style]': 'hostStyle()',
  },
})
export class EoPiano {
  /** Colours every key; a key's own `color` still wins. */
  readonly color = input<EoColor>();
  readonly vertical = input(false, { transform: booleanAttribute });
  readonly block = input(false, { transform: booleanAttribute });

  protected readonly hostClass = computed(() =>
    classes.piano({ color: this.color(), vertical: this.vertical(), block: this.block() }),
  );
  protected readonly hostStyle = computed(() => accent(this.color()));
}

/** A small label, badge or tag: `<span eoCig color="green" round>new</span>`. */
@Directive({
  selector: '[eoCig]',
  host: {
    '[class]': 'hostClass()',
    '[style]': 'hostStyle()',
  },
})
export class EoCig {
  readonly color = input<EoColor>();
  readonly variant = input<'solid' | 'invert'>();
  readonly size = input<EoSize>();
  readonly round = input(false, { transform: booleanAttribute });

  protected readonly hostClass = computed(() =>
    classes.cig({
      color: this.color(),
      variant: this.variant(),
      size: this.size(),
      round: this.round(),
    }),
  );
  protected readonly hostStyle = computed(() => accent(this.color()));
}
