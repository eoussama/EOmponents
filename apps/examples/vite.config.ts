import { resolve } from "node:path";
import { svelte } from "@sveltejs/vite-plugin-svelte";
import vue from "@vitejs/plugin-vue";
import { defineConfig } from "vite";



const page = (name: string): string => resolve(import.meta.dirname, `${name}.html`);

export default defineConfig({
  plugins: [vue(), svelte()],
  build: {
    rollupOptions: {
      input: {
        index: page("index"),
        react: page("react"),
        vue: page("vue"),
        svelte: page("svelte"),
        angular: page("angular"),
      },
    },
  },
});
