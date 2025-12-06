import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";
import { resolve } from "path";

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [vue()],
  // root:"source",
  build: {
    outDir: "../dist",
    rollupOptions: {
      input: {
        main: resolve(__dirname, "index.html"),
      },
    },
    lib: {
      entry: resolve(__dirname, "index.html"),
      name: "CinVue-example",
      fileName: "cinvue-example",
    },
  },
});
