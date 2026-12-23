import { mount } from "svelte";

import App from "./SvelteApp.svelte";
import "@eoussama/eomponents/css";



mount(App, { target: document.getElementById("app")! });
