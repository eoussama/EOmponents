import { booleanAttribute, ChangeDetectionStrategy, Component, computed, contentChild, Directive, ElementRef, inject, input } from "@angular/core";
import { classes, cx } from "@eoussama/eomponents";

import { EoAccent } from "../directives";
import { uniqueId } from "../helpers";



/**
 * @description
 * Marks the control inside an `<eo-field>`. Because it sits on a real
 * `<input>`, `<textarea>` or `<select>`, `ngModel` and reactive forms work as
 * usual.
 */
@Directive({
  selector: "input[eoInput], textarea[eoInput], select[eoInput]",
  host: {
    "[class]": "hostClass",
    "[attr.id]": "controlId()",
    "[attr.placeholder]": "isSelect ? null : placeholder()",
    "[attr.aria-invalid]": "field?.error() ? \"true\" : invalid()",
    "[attr.aria-describedby]": "descriptions()",
  },
})
export class EoInput {
  protected readonly field = inject(EoField, { optional: true });
  protected readonly isSelect = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement.localName === "select";
  private readonly fallbackId = uniqueId("field");

  readonly id = input<string>();
  /**
   * @description
   * Defaults to a single space, which is what lets the label float.
   */
  readonly placeholder = input<string>(" ");

  /**
   * @description
   * An error in the field marks the control invalid by itself.
   */
  readonly invalid = input<string | boolean>(undefined, { alias: "aria-invalid" });
  /**
   * @description
   * Ids of elements describing the control, next to the message of its field.
   */
  readonly describedBy = input<string>(undefined, { alias: "aria-describedby" });

  /**
   * @description
   * The id the label points at.
   */
  readonly controlId = computed(() => this.id() ?? this.fallbackId);
  protected readonly descriptions = computed(() => cx(this.describedBy(), this.field?.message() && this.field.messageId()) || null);
  protected readonly hostClass = classes.fieldInput();
}

/**
 * @description
 * A text control with a floating label, hint and error message.
 *
 * @example
 * <eo-field label="Email" hint="We never share it." color="blue">
 *   <input eoInput type="email" [(ngModel)]="email" />
 * </eo-field>
 */
@Component({
  selector: "eo-field",
  changeDetection: ChangeDetectionStrategy.OnPush,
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
export class EoField extends EoAccent {
  /**
   * @description
   * The floating label. It is the control's accessible name.
   */
  readonly label = input.required<string>();
  /**
   * @description
   * Helper text shown under the control.
   */
  readonly hint = input<string>();
  /**
   * @description
   * Error message. Marks the control invalid and replaces the hint.
   */
  readonly error = input<string | null>();
  /**
   * @description
   * Stretch to the container's width.
   */
  readonly block = input(false, { transform: booleanAttribute });

  protected readonly control = contentChild(EoInput);
  private readonly fallbackId = uniqueId("field");

  /**
   * @description
   * The text currently shown under the control.
   */
  readonly message = computed(() => this.error() || this.hint() || null);
  /**
   * @description
   * The id of the message element, referenced by the control's `aria-describedby`.
   */
  readonly messageId = computed(() => `${this.control()?.controlId() ?? this.fallbackId}-message`);

  protected readonly hostClass = computed(() =>
    classes.field({ color: this.color(), block: this.block(), invalid: Boolean(this.error()) }),
  );

  protected readonly boxClass = classes.fieldBox();
  protected readonly labelClass = classes.fieldLabel();
  protected readonly hintClass = classes.fieldHint();
  protected readonly errorClass = classes.fieldError();
}
