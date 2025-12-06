import "../index.css";

import { App, ref } from "vue";
import ConfirmationService from "primevue/confirmationservice";
import { createI18n } from "vue-i18n";
import message from "../i18n/index";
import { createVfm } from "vue-final-modal";
import { useFileDataStore } from "../store";
import { CinVuePluginInterface } from "../interface/CinVuePlugin.interface";

//Import Froala Editor
import "froala-editor/js/plugins.pkgd.min.js";
//Import third party plugins
import "froala-editor/js/third_party/embedly.min";
import "froala-editor/js/third_party/font_awesome.min";
import "froala-editor/js/third_party/spell_checker.min";
import "froala-editor/js/third_party/image_tui.min";
// Import Froala Editor css files.
import "froala-editor/css/froala_editor.pkgd.min.css";
import "froala-editor/css/froala_style.min.css";

// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-ignore
import VueFroala from "vue-froala-wysiwyg";

// import { defaultLayout } from "../layouts";
import Aura from "@primeuix/themes/aura";

import { definePreset } from "@primeuix/themes";
import { createPinia } from "pinia";
import { DialogService, ToastService } from "primevue";

export const CinVuePlugin = {
  install(app: App, option: CinVuePluginInterface) {
    app.use(createPinia());

    definePreset();
    app.use(option.primeVue, {
      theme: option.theme ?? {
        preset: Aura,
      },
    });

    const messages = ref({});
    if (option.translateMessages) {
      const translateMessages = option.translateMessages;
      messages.value = {
        fa: { ...message.fa, ...translateMessages.fa },
        en: { ...message.en, ...translateMessages.en },
      };
    }

    const i18n = createI18n({
      locale: "fa",
      legacy: false,
      fallbackLocale: "en",
      messages: messages.value,
    });

    if (option.fileDataProvide) {
      const fileDataStore = useFileDataStore();
      fileDataStore.setFilesDataProvider(option.fileDataProvide);
    }

    app.use(DialogService);
    app.use(ToastService);
    app.use(ConfirmationService);

    app.use(i18n);
    const vueFinalModal = createVfm();
    app.use(vueFinalModal);
    if (option.appRouter) {
      app.use(option.appRouter);
    }

    app.use(VueFroala);

    if (option.fileDataProvide) {
      app.use(option.fileDataProvide);
    }

    app.provide("pageLayout", option.pageLayout);
    // app.provide("sidebarComponent", option.sidebarComponent);
  },
};
