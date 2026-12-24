/**
 * @description
 * The value a control is bound to. Without v-model there is none, and the value belongs to
 * the control: even `undefined` would reset it when a server-rendered page is hydrated.
 *
 * @param value - The value of the model.
 * @returns The `value` attribute, if there is one to bind.
 */
export function valueOf<T>(value: T | undefined): { value?: T } {
  return value === undefined ? {} : { value };
}
