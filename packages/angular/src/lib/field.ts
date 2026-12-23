import {
  booleanAttribute,
  ChangeDetectionStrategy,
  Component,
  computed,
  contentChild,
  Directive,
  forwardRef,
  inject,
  input,
} from '@angular/core';
import { classes, type EoColor } from '@eomponents/core';
import { accent, uniqueId } from './shared';

/**
 * Marks the control inside an `<eo-field>`. Because it sits on a real
 * `<input>`, `<textarea>` or `<select>`, `ngModel` and reactive forms work as
 * usual.
 */
@Directive({
  selector: 'input[eoInput], textarea[eoInput], select[eoInput]',
  host: {
    '[class]': 'hostClass',
    '[attr.id]': 'controlId()',
    '[attr.placeholder]': 'placeholder()',
    '[attr.aria-invalid]': 'field?.error() ? "true" : null',
    '[attr.aria-describedby]': 'field?.message() ? field?.messageId() : null',
  },
})
export class EoInput {
  protected readonly field = inject(forwardRef(() => EoField), { optional: true });
  private readonly fallbackId = uniqueId('field');

  readonly id = input<string>();
  /** Defaults to a single space, which is what lets the label float. */
  readonly placeholder = input<string>(' ');

  /** The id the label points at. */
  readonly controlId = computed(() => this.id() ?? this.fallbackId);
  protected readonly hostClass = classes.fieldInput();
}

/**
 * A text control with a floating label, hint and error message.
 *
 *   <eo-field label="Email" hint="We never share it." color="blue">
 *     <input eoInput type="email" [(ngModel)]="email" />
 *   </eo-field>
 */
@Component({
  selector: 'eo-field',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '[class]': 'hostClass()',
    '[style]': 'hostStyle()',
  },
  template: `
    <div [class]="boxClass">
      <ng-content />
      <label [class]="labelClass" [attr.for]="control()?.controlId()">{{ label() }}</label>
    </div>
    @if (message(); as text) {
      <p [id]="messageId()" [class]="error() ? errorClass : hintClass">{{ text }}</p>
    }
  `,
})
export class EoField {
  /** The floating label. It is the control's accessible name. */
  readonly label = input.required<string>();
  /** Helper text shown under the control. */
  readonly hint = input<string>();
  /** Error message. Marks the control invalid and replaces the hint. */
  readonly error = input<string | null>();
  readonly color = input<EoColor>();
  /** Stretch to the container's width. */
  readonly block = input(false, { transform: booleanAttribute });

  protected readonly control = contentChild(EoInput);

  /** The text currently shown under the control. */
  readonly message = computed(() => this.error() || this.hint() || null);
  /** The id of the message element, referenced by the control's `aria-describedby`. */
  readonly messageId = computed(() => `${this.control()?.controlId() ?? 'eo-field'}-message`);

  protected readonly hostClass = computed(() =>
    classes.field({ color: this.color(), block: this.block(), invalid: Boolean(this.error()) }),
  );
  protected readonly hostStyle = computed(() => accent(this.color()));
  protected readonly boxClass = classes.fieldBox();
  protected readonly labelClass = classes.fieldLabel();
  protected readonly hintClass = classes.fieldHint();
  protected readonly errorClass = classes.fieldError();
}
