import type { App, Plugin } from 'vue';
import EoAccordion from './components/EoAccordion.vue';
import EoAlert from './components/EoAlert.vue';
import EoButton from './components/EoButton.vue';
import EoCard from './components/EoCard.vue';
import EoCheckbox from './components/EoCheckbox.vue';
import EoCig from './components/EoCig.vue';
import EoDialog from './components/EoDialog.vue';
import EoDisclosure from './components/EoDisclosure.vue';
import EoField from './components/EoField.vue';
import EoFileInput from './components/EoFileInput.vue';
import EoLandleg from './components/EoLandleg.vue';
import EoPiano from './components/EoPiano.vue';
import EoProgress from './components/EoProgress.vue';
import EoRadio from './components/EoRadio.vue';
import EoRange from './components/EoRange.vue';
import EoSelect from './components/EoSelect.vue';
import EoSpinner from './components/EoSpinner.vue';
import EoSwitch from './components/EoSwitch.vue';
import EoTab from './components/EoTab.vue';
import EoTabList from './components/EoTabList.vue';
import EoTabPanel from './components/EoTabPanel.vue';
import EoTabs from './components/EoTabs.vue';

export {
  EoAccordion,
  EoAlert,
  EoButton,
  EoCard,
  EoCheckbox,
  EoCig,
  EoDialog,
  EoDisclosure,
  EoField,
  EoFileInput,
  EoLandleg,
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

export { useTheme, type UseTheme } from './useTheme';

const components = {
  EoAccordion,
  EoAlert,
  EoButton,
  EoCard,
  EoCheckbox,
  EoCig,
  EoDialog,
  EoDisclosure,
  EoField,
  EoFileInput,
  EoLandleg,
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

/**
 * Registers every component globally: `app.use(EOmponents)`.
 * Importing components individually works too and tree-shakes better.
 */
export const EOmponents: Plugin = {
  install(app: App) {
    for (const [name, component] of Object.entries(components)) {
      app.component(name, component);
    }
  },
};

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
