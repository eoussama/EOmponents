export const page = document.documentElement;

/**
 * @description
 * Adds an element to the page.
 *
 * @returns The element.
 */
export function section(): HTMLElement {
  return document.body.appendChild(document.createElement("section"));
}

/**
 * @description
 * Waits for the mutation observers, which report in a microtask.
 *
 * @returns A promise for when they have.
 */
export function settle(): Promise<void> {
  return Promise.resolve();
}

/**
 * @description
 * Listens to the page for the rest of the test.
 *
 * @param type - The name of the event.
 * @returns Where it came from, and its detail, each time it is heard.
 */
export function record<T>(type: string): [target: EventTarget | null, detail: T][] {
  const heard: [EventTarget | null, T][] = [];

  document.addEventListener(type, event => heard.push([event.target, (event as CustomEvent<T>).detail]));

  return heard;
}
