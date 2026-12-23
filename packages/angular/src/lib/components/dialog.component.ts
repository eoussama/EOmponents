import type { TEoSize } from "@eoussama/eomponents";
import { booleanAttribute, ChangeDetectionStrategy, Component, computed, effect, ElementRef, inject, input, model, output } from "@angular/core";
import { classes, isBackdropClick, syncDialog } from "@eoussama/eomponents";

import { EoAccent } from "../directives";
import { uniqueId } from "../helpers";



/**
 * @description
 * A modal dialog on the native `<dialog>` element: focus trapping, Esc and the
 * backdrop come from the browser.
 *
 * @example
 * <dialog eoDialog [(open)]="confirming" title="Delete project?" color="red">
 *   <p>This cannot be undone.</p>
 *   <footer eoDialogFooter>
 *     <button eoButton variant="ghost" (click)="confirming = false">Cancel</button>
 *   </footer>
 * </dialog>
 */
@Component({
  selector: "dialog[eoDialog]",
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    "[attr.aria-labelledby]": "title() ? titleId : null",
    "(close)": "onClose()",
    "(click)": "onClick($event)",
  },
  template: `
    @if (title() || closeLabel()) {
      <header [class]="headerClass">
        @if (title(); as text) {
          <h2 [id]="titleId" [class]="titleClass">{{ text }}</h2>
        } @else {
          <span></span>
        }
        @if (closeLabel(); as label) {
          <button type="button" [class]="closeClass" [attr.aria-label]="label" (click)="element.close()">
            ×
          </button>
        }
      </header>
    }
    <div [class]="bodyClass"><ng-content /></div>
    <ng-content select="[eoDialogFooter]" />
  `,
})
export class EoDialog extends EoAccent {
  protected readonly element = inject<ElementRef<HTMLDialogElement>>(ElementRef).nativeElement;
  protected readonly titleId = uniqueId("dialog-title");

  /**
   * @description
   * Whether the dialog is shown. Two-way bindable.
   */
  readonly open = model(false);
  /**
   * @description
   * Heading, and the dialog's accessible name.
   */
  readonly title = input<string>();
  readonly size = input<TEoSize>();
  /**
   * @description
   * Close when the backdrop is clicked.
   */
  readonly dismissOnBackdrop = input(false, { transform: booleanAttribute });
  /**
   * @description
   * Label of the close button. Pass an empty string to hide the button.
   */
  readonly closeLabel = input("Close");
  /**
   * @description
   * The dialog closed — Esc, the close button, the backdrop or a form inside it. Emits `returnValue`.
   */
  readonly closed = output<string>();

  protected readonly hostClass = computed(() =>
    classes.dialog({ color: this.color(), size: this.size() }),
  );

  protected readonly headerClass = classes.dialogHeader();
  protected readonly titleClass = classes.dialogTitle();
  protected readonly closeClass = classes.dialogClose();
  protected readonly bodyClass = classes.dialogBody();

  /**
   * @description
   * Follows `open` onto the native element.
   */
  constructor() {
    super();

    effect(() => syncDialog(this.element, this.open()));
  }

  protected onClose(): void {
    this.open.set(false);
    this.closed.emit(this.element.returnValue);
  }

  protected onClick(event: MouseEvent): void {
    if (this.dismissOnBackdrop() && isBackdropClick(this.element, event)) {
      this.element.close();
    }
  }
}
