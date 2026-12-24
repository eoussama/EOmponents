import { defineConfig } from "vitest/config";
import { shared } from "../../config/vitest.shared";



export default defineConfig({
  test: {
    ...shared,
    include: ["test/**/*.test.tsx"],
  },
});
