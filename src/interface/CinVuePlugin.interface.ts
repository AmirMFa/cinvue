import { Theme } from "@primeuix/themes/types";
import { PrimeVueConfiguration } from "primevue";
import { Plugin } from "vue";
import { Vfm } from "vue-final-modal";
import { Router } from "vue-router";

export interface CinVuePluginInterface {
  vueFinalModal?: Vfm;
  pageLayout?: HTMLElement;
  appRouter?: Router;
  primeVue: Plugin<PrimeVueConfiguration>;
  theme?: Theme;
  fileDataProvide?: (file: unknown) => void;
  translateMessages?: {
    fa: Record<string, string>;
    en: Record<string, string>;
  };
}
