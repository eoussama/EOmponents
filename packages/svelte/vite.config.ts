import { svelte } from "@sveltejs/vite-plugin-svelte";
import { svelteTesting } from "@testing-library/svelte/vite";
import { defineConfig } from "vitest/config";
import { shared } from "../../config/vitest.shared";



export default defineConfig({
  plugins: [svelte(), svelteTesting()],
  test: {
    ...shared,
    include: ["test/**/*.test.ts"],
  },
});
