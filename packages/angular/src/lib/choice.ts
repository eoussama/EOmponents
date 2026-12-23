import {
  booleanAttribute,
  computed,
  Directive,
  DoCheck,
  effect,
  ElementRef,
  inject,
  input,
} from '@angular/core';
import { classes, syncRange, type EoColor, type EoSize } from '@eomponents/core';
import { accent } from './shared';

/** The label wrapping a checkbox, radio or switch: `<label eoCheck>`. */
@Directive({
  selector: '[eoCheck]',
  host: { '[class]': 'hostClass()' },
})
export class EoCheck {
  readonly size = input<EoSize>();

  protected readonly hostClass = computed(() => classes.check({ size: this.size() }));
}

/**
 * A checkbox: `<input type="checkbox" eoCheckbox color="blue" [(ngModel)]="on" />`.
 * A real input, so forms work untouched.
 */
@Directive({
  selector: 'input[type=checkbox][eoCheckbox]',
  host: {
    '[class]': 'hostClass()',
    '[style]': 'hostStyle()',
  },
})
export class EoCheckbox {
  private readonly element = inject<ElementRef<HTMLInputElement>>(ElementRef).nativeElement;

  readonly color = input<EoColor>();
  /** Shows the "mixed" state. Purely visual. */
  readonly indeterminate = input(false, { transform: booleanAttribute });

  protected readonly hostClass = computed(() => classes.checkbox({ color: this.color() }));
  protected readonly hostStyle = computed(() => accent(this.color()));

  constructor() {
    effect(() => {
      this.element.indeterminate = this.indeterminate();
    });
  }
}

/** A radio button: `<input type="radio" eoRadio name="plan" value="pro" />`. */
@Directive({
  selector: 'input[type=radio][eoRadio]',
  host: {
    '[class]': 'hostClass()',
    '[style]': 'hostStyle()',
  },
})
export class EoRadio {
  readonly color = input<EoColor>();

  protected readonly hostClass = computed(() => classes.radio({ color: this.color() }));
  protected readonly hostStyle = computed(() => accent(this.color()));
}

/** An on/off switch: `<input type="checkbox" eoSwitch color="green" />`. */
@Directive({
  selector: 'input[type=checkbox][eoSwitch]',
  host: {
    role: 'switch',
    '[class]': 'hostClass()',
    '[style]': 'hostStyle()',
  },
})
export class EoSwitch {
  readonly color = input<EoColor>();

  protected readonly hostClass = computed(() => classes.switch({ color: this.color() }));
  protected readonly hostStyle = computed(() => accent(this.color()));
}

/** A slider whose track fills up to the thumb: `<input type="range" eoRange />`. */
@Directive({
  selector: 'input[type=range][eoRange]',
  host: {
    '[class]': 'hostClass()',
    '[style]': 'hostStyle()',
    '(input)': 'sync()',
  },
})
export class EoRange implements DoCheck {
  private readonly element = inject<ElementRef<HTMLInputElement>>(ElementRef).nativeElement;
  private last = '';

  readonly color = input<EoColor>();

  protected readonly hostClass = computed(() => classes.range({ color: this.color() }));
  protected readonly hostStyle = computed(() => accent(this.color()));

  /** Forms write the value without firing an event, so the fill is re-checked on every pass. */
  ngDoCheck(): void {
    const { value, min, max } = this.element;
    const key = `${value}|${min}|${max}`;
    if (key !== this.last) {
      this.last = key;
      this.sync();
    }
  }

  protected sync(): void {
    syncRange(this.element);
  }
}

/** A native `<select>` dressed as a key: `<select eoSelect>`. */
@Directive({
  selector: 'select[eoSelect]',
  host: {
    '[class]': 'hostClass()',
    '[style]': 'hostStyle()',
  },
})
export class EoSelect {
  readonly color = input<EoColor>();
  readonly size = input<EoSize>();
  readonly block = input(false, { transform: booleanAttribute });

  protected readonly hostClass = computed(() =>
    classes.select({ color: this.color(), size: this.size(), block: this.block() }),
  );
  protected readonly hostStyle = computed(() => accent(this.color()));
}

/** A file picker with a styled button: `<input type="file" eoFile />`. */
@Directive({
  selector: 'input[type=file][eoFile]',
  host: {
    '[class]': 'hostClass()',
    '[style]': 'hostStyle()',
  },
})
export class EoFile {
  readonly color = input<EoColor>();

  protected readonly hostClass = computed(() => classes.file({ color: this.color() }));
  protected readonly hostStyle = computed(() => accent(this.color()));
}
