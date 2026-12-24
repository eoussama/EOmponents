import type { TNullable } from "@eoussama/core";



export interface ITabsChangeDetail {
  index: number;
  tab: HTMLElement;
  panel: TNullable<HTMLElement>;
}

export interface ITabsBehaviorOptions {
  /**
   * @description
   * Index of the tab selected first. Defaults to the tab marked `aria-selected="true"`, else the first enabled tab.
   */
  selected?: number;
  /**
   * @description
   * `auto` (default) selects a tab as soon as arrow keys move focus onto it;
   * `manual` waits for Enter / Space / click — better when panels are slow to render.
   */
  activation?: "auto" | "manual";
  /**
   * @description
   * Called after the selection changed.
   */
  onChange?: (detail: ITabsChangeDetail) => void;
  /**
   * @description
   * Watch the DOM and pick up changes automatically: tabs that are added, removed or
   * disabled, other ids, and a set that turns vertical. Default `true`.
   */
  observe?: boolean;
}

export interface ITabsController {
  /**
   * @description
   * Index of the selected tab, `-1` when there is none.
   */
  readonly selected: number;
  /**
   * @description
   * Selects a tab. Does nothing for disabled or missing tabs, or without an index.
   */
  select: (index?: number, options?: { focus?: boolean; silent?: boolean }) => void;
  /**
   * @description
   * Re-reads tabs and panels from the DOM. Rarely needed: changes are observed automatically.
   */
  refresh: () => void;
  /**
   * @description
   * Removes listeners. The markup is left as it is.
   */
  destroy: () => void;
}
