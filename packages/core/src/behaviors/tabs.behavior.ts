import type { ITabsBehaviorOptions, ITabsChangeDetail, ITabsController } from "../types";
import { isFunction } from "@eoussama/core";
import { TABS_EVENT } from "../constants";
import { cls, data } from "../helpers";



const ROLES = "[role=\"tab\"], [role=\"tabpanel\"]";

let uid = 0;

const registry = new WeakMap<Element, ITabsController>();

function isEnabled(tab: HTMLElement): boolean {
  return !(tab as HTMLButtonElement).disabled && tab.getAttribute("aria-disabled") !== "true";
}

/**
 * @description
 * Turns `.eo-tabs` markup into an accessible tab set: ids, ARIA wiring,
 * roving tabindex, arrow / Home / End keys, and showing the right panel.
 *
 * Tabs are matched to panels by order. A set can hold others, in its panels or
 * marked with `data-eo-tabs`.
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

  // What sits in one of our panels, or in a set of its own, is not ours.
  const edges = `[role="tabpanel"], [${data("tabs")}], [${marker}]`;
  const owned = (role: string): HTMLElement[] =>
    Array.from(root.querySelectorAll<HTMLElement>(`[role="${role}"]`)).filter(
      node => node.parentElement!.closest(edges) === root,
    );

  let tabList: HTMLElement[];
  let panels: HTMLElement[];
  let selected = -1;
  let current: HTMLElement | undefined;
  let turned = false;
  let observer: MutationObserver | undefined;

  const apply = (): void => {
    current = tabList[selected];

    // A disabled tab cannot take the focus, not even the selected one.
    const stop = current && isEnabled(current) ? current : tabList.find(isEnabled);

    tabList.forEach((tab, index) => {
      const active = index === selected;
      const panel = panels[index];

      tab.id ||= `${id}-tab-${index}`;
      tab.setAttribute("aria-selected", String(active));
      tab.tabIndex = tab === stop ? 0 : -1;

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

  const refresh = (): void => {
    tabList = owned("tab");
    panels = owned("tabpanel");

    // The selected tab stays selected when it gets disabled: its panel is being read.
    const candidates = tabList.filter(tab => tab === current || isEnabled(tab));
    const next
      = candidates.find(tab => tab === tabList[selected])
        ?? candidates.find(tab => tab.getAttribute("aria-selected") === "true")
        ?? candidates[0];

    selected = tabList.findIndex(tab => tab === next);

    // The class turns the set for the eye, the attribute for screen readers and the
    // arrow keys. A list that has the attribute without the class keeps it.
    const vertical = root.classList.contains(`${cls("tabs")}--vertical`);

    if (vertical) {
      owned("tablist").forEach(list => list.setAttribute("aria-orientation", "vertical"));
    }
    else if (turned) {
      owned("tablist").forEach(list => list.removeAttribute("aria-orientation"));
    }

    turned = vertical;
    apply();
    // The ids given just now are not changes to pick up.
    observer?.takeRecords();
  };

  // Changes made later (by a framework, by hand) are picked up automatically: tabs or
  // panels that come and go or get another id, tabs that are disabled, a set that is
  // turned. Unrelated changes inside panels are ignored.
  const structural = (nodes: NodeList): boolean =>
    Array.from(nodes).some(
      node =>
        node instanceof Element
        && (node.matches(ROLES) || node.querySelector(ROLES) !== null),
    );
  const notice = (mutations: MutationRecord[]): void => {
    if (mutations.some(({ type, target, addedNodes, removedNodes }) =>
      type === "attributes"
        ? [root, ...tabList, ...panels].includes(target as HTMLElement)
        : structural(addedNodes) || structural(removedNodes))) {
      refresh();
    }
  };

  // There is no tab at -1.
  const select: ITabsController["select"] = (index = -1, { focus = false, silent = false } = {}) => {
    // The tab may have been added a moment ago, before the observer reports.
    notice(observer?.takeRecords() ?? []);

    const tab = tabList[index];

    if (!tab || !isEnabled(tab)) {
      return;
    }

    const changed = index !== selected;

    if (changed) {
      selected = index;
      apply();
    }

    if (focus) {
      tab.focus();
    }

    if (changed && !silent) {
      const detail: ITabsChangeDetail = { index, tab, panel: panels[index] ?? null };

      options.onChange?.(detail);
      root.dispatchEvent(new CustomEvent(TABS_EVENT, { bubbles: true, detail }));
    }
  };

  // The tab an event comes from, `-1` when it is none of ours.
  const indexOf = (event: Event): number => tabList.findIndex(tab => tab.contains(event.target as Node));

  const onClick = (event: MouseEvent): void => select(indexOf(event));

  const onKeydown = (event: KeyboardEvent): void => {
    const index = indexOf(event);
    const tab = tabList[index];

    if (!tab) {
      return;
    }

    const vertical = tab.closest("[role=\"tablist\"][aria-orientation=\"vertical\"]");
    const rtl = getComputedStyle(root).direction === "rtl";

    const forward = vertical ? "ArrowDown" : rtl ? "ArrowLeft" : "ArrowRight";
    const backward = vertical ? "ArrowUp" : rtl ? "ArrowRight" : "ArrowLeft";

    // Disabled tabs are skipped, and both ends lead to the other one.
    const enabled = tabList.filter(isEnabled);
    const targets: Record<string, HTMLElement | undefined> = {
      [forward]: tabList.slice(index + 1).find(isEnabled) ?? enabled[0],
      [backward]: tabList.slice(0, index).filter(isEnabled).at(-1) ?? enabled.at(-1),
      Home: enabled[0],
      End: enabled.at(-1),
    };
    const next = targets[event.key];

    if (!next) {
      return;
    }

    event.preventDefault();
    if (options.activation === "manual") {
      next.focus();
    }
    else { select(tabList.indexOf(next), { focus: true }); }
  };

  root.addEventListener("click", onClick);
  root.addEventListener("keydown", onKeydown);

  if (options.observe !== false && isFunction(globalThis.MutationObserver)) {
    observer = new MutationObserver(notice);
    observer.observe(root, { attributeFilter: ["aria-disabled", "class", "disabled", "id"], childList: true, subtree: true });
  }

  refresh();
  select(options.selected, { silent: true });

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
