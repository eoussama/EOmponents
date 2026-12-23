let prefix = "eo";

/**
 * @description
 * The prefix used for classes, custom properties and data attributes.
 *
 * @returns The current prefix.
 */
export function getPrefix(): string {
  return prefix;
}

/**
 * @description
 * Tells the runtime which prefix the stylesheet was compiled with.
 * Only needed when you changed `$prefix` in Sass. Call it once, before
 * rendering anything.
 *
 * @param value - The prefix, starting with a letter.
 * @throws TypeError if the prefix cannot be used in a class name.
 */
export function setPrefix(value: string): void {
  if (!/^[a-z][\w-]*$/i.test(value)) {
    throw new TypeError(`EOmponents: invalid prefix "${value}".`);
  }

  prefix = value;
}

/**
 * @description
 * Name of a custom property: `prop('radius')` → `--eo-radius`.
 *
 * @param name - The name without its prefix.
 * @returns The prefixed custom property.
 */
export function prop(name: string): string {
  return `--${prefix}-${name}`;
}

/**
 * @description
 * Name of a class: `cls('btn')` → `eo-btn`.
 *
 * @param name - The name without its prefix.
 * @returns The prefixed class.
 */
export function cls(name: string): string {
  return `${prefix}-${name}`;
}

/**
 * @description
 * Name of a data attribute: `data('theme')` → `data-eo-theme`.
 *
 * @param name - The name without its prefix.
 * @returns The prefixed data attribute.
 */
export function data(name: string): string {
  return `data-${prefix}-${name}`;
}
