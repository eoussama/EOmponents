import type { TNullable } from "@eoussama/core";
import type { ITabsBehaviorOptions, ITabsChangeDetail, ITabsController } from "../types";
import { isFunction } from "@eoussama/core";
import { TABS_EVENT } from "../constants";
import { cls, data } from "../helpers";



const ROLES = "[role=\"tab\"], [role=\"tabpanel\"]";

let uid = 0;

const registry = new WeakMap<Element, ITabsController>();

function isDisabled(tab: HTMLElement): boolean {
  return (tab as HTMLButtonElement).disabled === true || tab.getAttribute("aria-disabled") === "true";
}

/**
 * @description
 * Turns `.eo-tabs` markup into an accessible tab set: ids, ARIA wiring,
 * roving tabindex, arrow / Home / End keys, and showing the right panel.
 *
 * Tabs are matched to panels by order. Nested tab sets are supported.
 * Calling it twice on the same element returns the same controller.
 *
 * @param root - The element holding the tabs and their panels.
 * @param options - The initial selection, and how it changes.
 * @returns The controller of the tab set.
 */
export function tabs(root: HTMLElement, options: ITabsBehaviorOptions = {}): ITabsController {
  const existing = registry.get(root);

  if (existing) {
    return existing;
  }

  const id = root.id || `${cls("tabs")}-${++uid}`;
  const marker = data("tabs-root");

  root.setAttribute(marker, "");

  const owned = <T extends HTMLElement>(selector: string): T[] =>
    Array.from(root.querySelectorAll<T>(selector)).filter(
      node => node.closest(`[${marker}]`) === root,
    );

  let tabList: HTMLElement[] = [];
  let panels: HTMLElement[] = [];
  let selected = -1;

  const apply = (): void => {
    tabList.forEach((tab, index) => {
      const active = index === selected;
      const panel = panels[index];

      tab.id ||= `${id}-tab-${index}`;
      tab.setAttribute("aria-selected", String(active));
      tab.tabIndex = active ? 0 : -1;

      if (panel) {
        panel.id ||= `${id}-panel-${index}`;
        tab.setAttribute("aria-controls", panel.id);
        panel.setAttribute("aria-labelledby", tab.id);
        panel.hidden = !active;
        if (!panel.hasAttribute("tabindex")) {
          panel.tabIndex = 0;
        }
      }
    });
  };

  const firstEnabled = (): number => tabList.findIndex(tab => !isDisabled(tab));

  const refresh = (): void => {
    tabList = owned("[role=\"tab\"]");
    panels = owned("[role=\"tabpanel\"]");

    if (selected >= tabList.length || selected < 0 || isDisabled(tabList[selected]!)) {
      const marked = tabList.findIndex(
        tab => tab.getAttribute("aria-selected") === "true" && !isDisabled(tab),
      );

      selected = marked >= 0 ? marked : firstEnabled();
    }

    apply();
  };

  const select: ITabsController["select"] = (index, { focus = false, silent = false } = {}) => {
    const tab = tabList[index];

    if (!tab || isDisabled(tab)) {
      return;
    }

    const changed = index !== selected;

    selected = index;
    apply();
    if (focus) {
      tab.focus();
    }

    if (changed && !silent) {
      const detail: ITabsChangeDetail = { index, tab, panel: panels[index] ?? null };

      options.onChange?.(detail);
      root.dispatchEvent(new CustomEvent(TABS_EVENT, { bubbles: true, detail }));
    }
  };

  const tabOf = (event: Event): TNullable<HTMLElement> => {
    const tab = (event.target as TNullable<Element>)?.closest<HTMLElement>("[role=\"tab\"]");

    return tab && tabList.includes(tab) ? tab : null;
  };

  const onClick = (event: MouseEvent): void => {
    const tab = tabOf(event);

    if (tab) {
      select(tabList.indexOf(tab));
    }
  };

  const move = (from: number, step: 1 | -1): number => {
    const count = tabList.length;

    for (let i = 1; i <= count; i++) {
      const next = (from + step * i + count * i) % count;

      if (!isDisabled(tabList[next]!)) {
        return next;
      }
    }

    return from;
  };

  const onKeydown = (event: KeyboardEvent): void => {
    const tab = tabOf(event);

    if (!tab) {
      return;
    }

    const list = tab.closest("[role=\"tablist\"]");
    const vertical
      = list?.getAttribute("aria-orientation") === "vertical"
        || root.classList.contains(`${cls("tabs")}--vertical`);
    const rtl = getComputedStyle(root).direction === "rtl";
    const current = tabList.indexOf(tab);

    const forward = vertical ? "ArrowDown" : rtl ? "ArrowLeft" : "ArrowRight";
    const backward = vertical ? "ArrowUp" : rtl ? "ArrowRight" : "ArrowLeft";

    let next: number;

    if (event.key === forward) {
      next = move(current, 1);
    }
    else if (event.key === backward) {
      next = move(current, -1);
    }
    else if (event.key === "Home") {
      next = move(-1, 1);
    }
    else if (event.key === "End") {
      next = move(tabList.length, -1);
    }
    else { return; }

    event.preventDefault();
    if (options.activation === "manual") {
      tabList[next]?.focus();
    }
    else { select(next, { focus: true }); }
  };

  root.addEventListener("click", onClick);
  root.addEventListener("keydown", onKeydown);

  // Tabs or panels added / removed later (by a framework, by hand) are picked
  // up automatically. Unrelated changes inside panels are ignored.
  const structural = (nodes: NodeList): boolean =>
    Array.from(nodes).some(
      node =>
        node instanceof Element
        && (node.matches(ROLES) || node.querySelector(ROLES) !== null),
    );
  const observer
    = options.observe !== false && isFunction(globalThis.MutationObserver)
      ? new MutationObserver((mutations) => {
          if (mutations.some(m => structural(m.addedNodes) || structural(m.removedNodes))) {
            refresh();
          }
        })
      : null;

  observer?.observe(root, { childList: true, subtree: true });

  refresh();
  if (options.selected !== undefined) {
    select(options.selected, { silent: true });
  }

  const controller: ITabsController = {
    get selected() {
      return selected;
    },
    select,
    refresh,
    destroy() {
      observer?.disconnect();
      root.removeEventListener("click", onClick);
      root.removeEventListener("keydown", onKeydown);
      root.removeAttribute(marker);
      registry.delete(root);
    },
  };

  registry.set(root, controller);

  return controller;
}
