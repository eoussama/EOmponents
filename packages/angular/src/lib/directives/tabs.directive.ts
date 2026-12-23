import type { ITabsBehaviorOptions, ITabsController } from "@eoussama/eomponents";
import { afterNextRender, booleanAttribute, computed, DestroyRef, Directive, effect, ElementRef, inject, input, model } from "@angular/core";
import { classes, tabs } from "@eoussama/eomponents";

import { EoAccent } from "./accent.directive";



/**
 * @description
 * Accessible tabs. Tabs and panels are matched by order.
 *
 * @example
 * <div eoTabs [(selected)]="index" color="blue">
 *   <div eoTabList aria-label="Sections">
 *     <button eoTab>One</button>
 *     <button eoTab>Two</button>
 *   </div>
 *   <div eoTabPanel>First</div>
 *   <div eoTabPanel>Second</div>
 * </div>
 */
@Directive({
  selector: "[eoTabs]",
  exportAs: "eoTabs",
})
export class EoTabs extends EoAccent {
  private readonly element = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  private controller: ITabsController | null = null;

  /**
   * @description
   * Index of the selected tab. Two-way bindable.
   */
  readonly selected = model(0);
  readonly vertical = input(false, { transform: booleanAttribute });
  readonly fill = input(false, { transform: booleanAttribute });
  /**
   * @description
   * `auto` selects on arrow keys; `manual` waits for Enter / Space.
   */
  readonly activation = input<ITabsBehaviorOptions["activation"]>("auto");

  protected readonly hostClass = computed(() =>
    classes.tabs({ color: this.color(), vertical: this.vertical(), fill: this.fill() }),
  );


  /**
   * @description
   * Creates the behavior once rendered, and follows `selected` onto it.
   */
  constructor() {
    super();

    // The behavior needs the rendered tabs, and only exists in the browser.
    afterNextRender(() => {
      const { activation } = this;

      this.controller = tabs(this.element, {
        selected: this.selected(),
        get activation() {
          return activation();
        },
        onChange: ({ index }) => this.selected.set(index),
      });
    });

    effect(() => {
      const index = this.selected();

      this.controller?.select(index, { silent: true });
    });

    inject(DestroyRef).onDestroy(() => this.controller?.destroy());
  }

  /**
   * @description
   * Re-reads tabs and panels from the DOM. Rarely needed: changes are observed automatically.
   */
  refresh(): void {
    this.controller?.refresh();
  }
}

/**
 * @description
 * The row of tabs. Give it an `aria-label`.
 */
@Directive({ selector: "[eoTabList]", host: { "role": "tablist", "[class]": "hostClass" } })
export class EoTabList {
  protected readonly hostClass = classes.tabsList();
}

/**
 * @description
 * A single tab: `<button eoTab>`.
 */
@Directive({
  selector: "button[eoTab]",
  host: { "role": "tab", "type": "button", "[class]": "hostClass" },
})
export class EoTab {
  protected readonly hostClass = classes.tabsTab();
}

/**
 * @description
 * The content shown for the tab at the same position.
 */
@Directive({ selector: "[eoTabPanel]", host: { "role": "tabpanel", "[class]": "hostClass" } })
export class EoTabPanel {
  protected readonly hostClass = classes.tabsPanel();
}
