import type { IBtnOptions, TEoSize } from "@eoussama/eomponents";
import { booleanAttribute, computed, Directive, effect, ElementRef, inject, input, Renderer2 } from "@angular/core";
import { blockClick, classes } from "@eoussama/eomponents";

import { EoAccent } from "./accent.directive";



/**
 * @description
 * A button with the EOmponents "key" look. Works on buttons and links.
 *
 * @example
 * <button eoButton color="blue" size="lg">Save</button>
 * <a eoButton variant="ghost" routerLink="/docs">Docs</a>
 */
@Directive({
  selector: "button[eoButton], a[eoButton], input[type=button][eoButton], input[type=submit][eoButton]",
  host: {
    "[attr.aria-busy]": "loading() ? \"true\" : null",
  },
})
export class EoButton extends EoAccent {
  readonly variant = input<IBtnOptions["variant"]>();
  readonly size = input<TEoSize>();
  /**
   * @description
   * Stretch to the container's width.
   */
  readonly block = input(false, { transform: booleanAttribute });
  /**
   * @description
   * Square, for a single icon.
   */
  readonly icon = input(false, { transform: booleanAttribute });
  /**
   * @description
   * Shows a spinner and ignores clicks, while keeping the button's size and focus.
   */
  readonly loading = input(false, { transform: booleanAttribute });
  /**
   * @description
   * Unavailable, where `disabled` does not exist (links). Bind `[aria-disabled]`, without `attr.`.
   */
  readonly ariaDisabled = input(false, { alias: "aria-disabled", transform: booleanAttribute });

  protected readonly hostClass = computed(() =>
    classes.btn({
      color: this.color(),
      variant: this.variant(),
      size: this.size(),
      block: this.block(),
      icon: this.icon(),
    }),
  );


  /**
   * @description
   * Ignores clicks while loading, and tells when the button is unavailable. Without `disabled`, which would drop its focus.
   */
  constructor() {
    super();

    const element = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    const renderer = inject(Renderer2);

    // In the capture phase, so it runs before the listeners of the template.
    renderer.listen(element, "click", (event: Event) => {
      if (this.loading()) {
        blockClick(event);
      }
    }, { capture: true });

    // Left by the server, which may have been loading: the effect and the template set it again.
    renderer.removeAttribute(element, "aria-disabled");

    // Not a host binding: that would clear an `[attr.aria-disabled]` of the template,
    // which has already run here. What it set is its own to remove.
    effect((onCleanup) => {
      if ((this.loading() || this.ariaDisabled()) && element.getAttribute("aria-disabled") !== "true") {
        renderer.setAttribute(element, "aria-disabled", "true");
        onCleanup(() => renderer.removeAttribute(element, "aria-disabled"));
      }
    });
  }
}
