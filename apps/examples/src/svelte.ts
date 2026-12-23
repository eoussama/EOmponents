import '@eomponents/core/css';

import { mount } from 'svelte';
import App from './SvelteApp.svelte';

mount(App, { target: document.getElementById('app')! });
