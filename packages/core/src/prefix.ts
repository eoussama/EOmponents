let prefix = 'eo';

/** The prefix used for classes, custom properties and data attributes. */
export function getPrefix(): string {
  return prefix;
}

/**
 * Tells the runtime which prefix the stylesheet was compiled with.
 * Only needed when you changed `$prefix` in Sass. Call it once, before
 * rendering anything.
 */
export function setPrefix(value: string): void {
  if (!/^[a-z][\w-]*$/i.test(value)) {
    throw new TypeError(`EOmponents: invalid prefix "${value}".`);
  }
  prefix = value;
}

/** `prop('radius')` → `--eo-radius` */
export function prop(name: string): string {
  return `--${prefix}-${name}`;
}

/** `cls('btn')` → `eo-btn` */
export function cls(name: string): string {
  return `${prefix}-${name}`;
}

/** `data('theme')` → `data-eo-theme` */
export function data(name: string): string {
  return `data-${prefix}-${name}`;
}
