import type { EnvironmentProviders } from "@angular/core";
import type { IEOmponentsOptions } from "../types";
import { makeEnvironmentProviders, provideAppInitializer } from "@angular/core";

import { configure, rememberTheme } from "@eoussama/eomponents";



/**
 * @description
 * Configures EOmponents when the application starts. Optional: the components
 * work without it.
 *
 * @example
 * bootstrapApplication(App, {
 *   providers: [provideEOmponents({ theme: 'auto', rememberTheme: true })],
 * });
 *
 * @param options - What to configure.
 * @returns The providers for `bootstrapApplication`.
 */
export function provideEOmponents(options: IEOmponentsOptions = {}): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideAppInitializer(() => {
      const { rememberTheme: remember, ...config } = options;

      configure(config);
      if (remember) {
        rememberTheme(typeof remember === "string" ? remember : undefined);
      }
    }),
  ]);
}
