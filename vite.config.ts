import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";
import path from "node:path";
import dts from "vite-plugin-dts";
import { libInjectCss } from "vite-plugin-lib-inject-css";
import checker from "vite-plugin-checker";
// https://vitejs.dev/config/
export default defineConfig({  
  plugins: [
    checker({
      vueTsc: true,
      eslint: {
        lintCommand: "eslint",
      },
    }),
    dts(),
    vue(),
    libInjectCss(),
  ],
  resolve: {
    mainFields: ["browser", "module", "main", "jsnext:main", "jsnext"],
  },
  build: {
    cssCodeSplit: process.env.NODE_ENV === "production",
    minify:process.env.NODE_ENV === "production",
    commonjsOptions: {
      esmExternals: ["vue"],
    },
    lib: {
      entry: path.resolve(__dirname, "src/index.ts"),
      name: "CinVue",
      fileName: "index",
    },

    rollupOptions: {
      external: ["vue", "vue-router", "pinia", "@paybuy/cints-core", "primevue", "vee-validate"],
      output: {
        globals: {
          vue: "Vue",
        },
      },
    },
  },
});
