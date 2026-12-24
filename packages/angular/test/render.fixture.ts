import type { ComponentFixture } from "@angular/core/testing";
import { Component } from "@angular/core";
import { TestBed } from "@angular/core/testing";
import { EOMPONENTS } from "../dist";



/**
 * @description
 * What a test renders.
 */
export interface IRendered<T> {
  fixture: ComponentFixture<T>;
  host: T;
  root: HTMLElement;
}

/**
 * @description
 * Renders a component.
 *
 * @param component - The component.
 * @returns The fixture, its component and its element.
 */
export async function mount<T>(component: new () => T): Promise<IRendered<T>> {
  const fixture = TestBed.createComponent(component);

  await fixture.whenStable();

  return { fixture, host: fixture.componentInstance, root: fixture.nativeElement };
}

/**
 * @description
 * Renders a template that has the whole library at hand.
 *
 * @param template - The template.
 * @param state - What the template can use, by name.
 * @returns The fixture, its component and its element.
 */
export async function render(template: string, state: object = {}): Promise<IRendered<unknown>> {
  class Host {
    /**
     * @description
     * Hands the state to the template.
     */
    constructor() {
      Object.assign(this, state);
    }
  }

  return mount(Component({ imports: [EOMPONENTS], template })(Host) as typeof Host);
}

/**
 * @description
 * Waits for the mutation observers, and for what Angular does after them.
 *
 * @returns A promise for when they are done.
 */
export function settle(): Promise<void> {
  return new Promise(resolve => setTimeout(resolve));
}

/**
 * @description
 * The panels of the tabs that are shown.
 *
 * @param root - The element the tabs are in.
 * @returns Their text.
 */
export function visible(root: HTMLElement): string {
  return [...root.querySelectorAll<HTMLElement>("[role=\"tabpanel\"]")].filter(panel => !panel.hidden).map(panel => panel.textContent).join();
}
