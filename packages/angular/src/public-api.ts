import { EoButton, EoCig, EoPiano } from './lib/button';
import { EoCheck, EoCheckbox, EoFile, EoRadio, EoRange, EoSelect, EoSwitch } from './lib/choice';
import { EoDialog, EoDialogFooter } from './lib/dialog';
import { EoAccordion, EoDisclosure } from './lib/disclosure';
import { EoField, EoInput } from './lib/field';
import {
  EoAlert,
  EoCard,
  EoCardBody,
  EoCardFooter,
  EoCardHeader,
  EoLandleg,
  EoLandlegActions,
  EoProgress,
  EoSpinner,
} from './lib/surfaces';
import { EoTab, EoTabList, EoTabPanel, EoTabs } from './lib/tabs';

export {
  EoAccordion,
  EoAlert,
  EoButton,
  EoCard,
  EoCardBody,
  EoCardFooter,
  EoCardHeader,
  EoCheck,
  EoCheckbox,
  EoCig,
  EoDialog,
  EoDialogFooter,
  EoDisclosure,
  EoField,
  EoFile,
  EoInput,
  EoLandleg,
  EoLandlegActions,
  EoPiano,
  EoProgress,
  EoRadio,
  EoRange,
  EoSelect,
  EoSpinner,
  EoSwitch,
  EoTab,
  EoTabList,
  EoTabPanel,
  EoTabs,
};

export { EoThemeService, provideEOmponents, type EOmponentsOptions } from './lib/theme';

/**
 * Everything at once, for a component's `imports`:
 *
 *   @Component({ imports: [EOMPONENTS], … })
 */
export const EOMPONENTS = [
  EoAccordion,
  EoAlert,
  EoButton,
  EoCard,
  EoCardBody,
  EoCardFooter,
  EoCardHeader,
  EoCheck,
  EoCheckbox,
  EoCig,
  EoDialog,
  EoDialogFooter,
  EoDisclosure,
  EoField,
  EoFile,
  EoInput,
  EoLandleg,
  EoLandlegActions,
  EoPiano,
  EoProgress,
  EoRadio,
  EoRange,
  EoSelect,
  EoSpinner,
  EoSwitch,
  EoTab,
  EoTabList,
  EoTabPanel,
  EoTabs,
] as const;

// The runtime API, re-exported so one import covers everything.
export {
  classes,
  configure,
  cx,
  getTheme,
  rememberTheme,
  setColor,
  setPrefix,
  setTheme,
  setToken,
  toggleTheme,
  type EoColor,
  type EoConfig,
  type EoSize,
  type EoTheme,
} from '@eomponents/core';
