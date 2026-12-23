import {
  afterNextRender,
  booleanAttribute,
  computed,
  DestroyRef,
  Directive,
  effect,
  ElementRef,
  inject,
  input,
  model,
  untracked,
} from '@angular/core';
import { classes, tabs, type EoColor, type TabsController } from '@eomponents/core';
import { accent } from './shared';

/**
 * Accessible tabs. Tabs and panels are matched by order.
 *
 *   <div eoTabs [(selected)]="index" color="blue">
 *     <div eoTabList aria-label="Sections">
 *       <button eoTab>One</button>
 *       <button eoTab>Two</button>
 *     </div>
 *     <div eoTabPanel>First</div>
 *     <div eoTabPanel>Second</div>
 *   </div>
 */
@Directive({
  selector: '[eoTabs]',
  exportAs: 'eoTabs',
  host: {
    '[class]': 'hostClass()',
    '[style]': 'hostStyle()',
  },
})
export class EoTabs {
  private readonly element = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  private controller: TabsController | null = null;

  /** Index of the selected tab. Two-way bindable. */
  readonly selected = model(0);
  readonly color = input<EoColor>();
  readonly vertical = input(false, { transform: booleanAttribute });
  readonly fill = input(false, { transform: booleanAttribute });
  /** `auto` selects on arrow keys; `manual` waits for Enter / Space. */
  readonly activation = input<'auto' | 'manual'>('auto');

  protected readonly hostClass = computed(() =>
    classes.tabs({ color: this.color(), vertical: this.vertical(), fill: this.fill() }),
  );
  protected readonly hostStyle = computed(() => accent(this.color()));

  constructor() {
    // The behaviour needs the rendered tabs, and only exists in the browser.
    afterNextRender(() => {
      this.controller = tabs(this.element, {
        selected: untracked(this.selected),
        activation: this.activation(),
        onChange: ({ index }) => this.selected.set(index),
      });
    });

    effect(() => {
      const index = this.selected();
      this.controller?.select(index, { silent: true });
    });

    inject(DestroyRef).onDestroy(() => this.controller?.destroy());
  }

  /** Re-reads tabs and panels from the DOM. Rarely needed: changes are observed automatically. */
  refresh(): void {
    this.controller?.refresh();
  }
}

/** The row of tabs. Give it an `aria-label`. */
@Directive({ selector: '[eoTabList]', host: { role: 'tablist', '[class]': 'hostClass' } })
export class EoTabList {
  protected readonly hostClass = classes.tabsList();
}

/** A single tab: `<button eoTab>`. */
@Directive({
  selector: 'button[eoTab]',
  host: { role: 'tab', type: 'button', '[class]': 'hostClass' },
})
export class EoTab {
  protected readonly hostClass = classes.tabsTab();
}

/** The content shown for the tab at the same position. */
@Directive({ selector: '[eoTabPanel]', host: { role: 'tabpanel', '[class]': 'hostClass' } })
export class EoTabPanel {
  protected readonly hostClass = classes.tabsPanel();
}
