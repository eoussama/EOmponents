import {
  DestroyRef,
  inject,
  Injectable,
  makeEnvironmentProviders,
  provideAppInitializer,
  signal,
  type EnvironmentProviders,
} from '@angular/core';
import {
  configure,
  getTheme,
  onThemeChange,
  rememberTheme,
  resolveTheme,
  setTheme,
  toggleTheme,
  type EoConfig,
  type EoTheme,
} from '@eomponents/core';

/** Reads and controls the page theme through signals. */
@Injectable({ providedIn: 'root' })
export class EoThemeService {
  private readonly current = signal<EoTheme | null>(getTheme());
  private readonly painted = signal(resolveTheme());

  /** The theme attribute: `light`, `dark`, `auto`, a custom theme, or `null` when unset. */
  readonly theme = this.current.asReadonly();
  /** What is actually painted (`auto` resolved to `light` or `dark`). */
  readonly resolved = this.painted.asReadonly();

  constructor() {
    const stop = onThemeChange(({ theme, resolved }) => {
      this.current.set(theme);
      this.painted.set(resolved);
    });
    inject(DestroyRef).onDestroy(stop);
  }

  /** Applies a theme. `null` falls back to the stylesheet's default. */
  set(theme: EoTheme | null): void {
    setTheme(theme);
  }

  /** Switches between light and dark. */
  toggle(): void {
    toggleTheme();
  }
}

export interface EOmponentsOptions extends Omit<EoConfig, 'target'> {
  /**
   * Restore the theme from `localStorage` and save it when it changes.
   * `true` uses the key `eo-theme`; pass a string to choose the key.
   */
  rememberTheme?: boolean | string;
}

/**
 * Configures EOmponents when the application starts:
 *
 *   bootstrapApplication(App, {
 *     providers: [provideEOmponents({ theme: 'auto', rememberTheme: true })],
 *   });
 *
 * Optional — the components work without it.
 */
export function provideEOmponents(options: EOmponentsOptions = {}): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideAppInitializer(() => {
      if (typeof document === 'undefined') return;

      const { rememberTheme: remember, ...config } = options;
      configure(config);
      if (remember) rememberTheme(typeof remember === 'string' ? remember : undefined);
    }),
  ]);
}
