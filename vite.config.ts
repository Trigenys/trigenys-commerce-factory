import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { storeThemeIds } from "./shared/store-themes";

export default defineConfig({
  plugins: [react()],
  // Derive metadata from the canonical catalogue at build time; do not load
  // its definitions merely to render the count in the initial gallery shell.
  define: { __STORE_THEME_COUNT__: JSON.stringify(storeThemeIds.length) }
});
