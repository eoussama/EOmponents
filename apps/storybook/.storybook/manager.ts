import { addons } from 'storybook/manager-api';
import { create } from 'storybook/theming';

addons.setConfig({
  theme: create({
    base: 'light',
    brandTitle: 'EOmponents',
    brandUrl: 'https://github.com/eoussama/EOmponents',
    colorPrimary: '#428bca',
    colorSecondary: '#428bca',
    fontBase: '"Roboto", system-ui, sans-serif',
    appBorderRadius: 3,
  }),
});
