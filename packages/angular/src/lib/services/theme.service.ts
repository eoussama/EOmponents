import type { TEoTheme } from "@eoussama/eomponents";
import { DestroyRef, inject, Injectable, signal } from "@angular/core";

import { getTheme, onThemeChange, resolveTheme, setTheme, toggleTheme } from "@eoussama/eomponents";



/**
 * @description
 * Reads and controls the page theme through signals.
 */
@Injectable({ providedIn: "root" })
export class EoThemeService {
  private readonly current = signal<TEoTheme | null>(getTheme());
  private readonly painted = signal(resolveTheme());

  /**
   * @description
   * The theme attribute: `light`, `dark`, `auto`, a custom theme, or `null` when unset.
   */
  readonly theme = this.current.asReadonly();
  /**
   * @description
   * What is actually painted (`auto` resolved to `light` or `dark`).
   */
  readonly resolved = this.painted.asReadonly();

  /**
   * @description
   * Follows the page theme until the service is destroyed.
   */
  constructor() {
    const stop = onThemeChange(({ theme, resolved }) => {
      this.current.set(theme);
      this.painted.set(resolved);
    });

    inject(DestroyRef).onDestroy(stop);
  }

  /**
   * @description
   * Applies a theme.
   *
   * @param theme - The theme, or `null` to fall back to the stylesheet's default.
   */
  set(theme: TEoTheme | null): void {
    setTheme(theme);
  }

  /**
   * @description
   * Switches between light and dark.
   */
  toggle(): void {
    toggleTheme();
  }
}
