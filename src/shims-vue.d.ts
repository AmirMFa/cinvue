declare module "*.md";
// eslint-disable-next-line @typescript-eslint/no-unused-vars
import { ComponentCustomProperties } from "vue";
import i18n from "./i18n";

declare module "@vue/runtime-core" {
  interface ComponentCustomProperties {
    $t: typeof i18n.global.t;
  }
}
