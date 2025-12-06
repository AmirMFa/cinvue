<template>
  <div dir="ltr" class="!w-full p-1 viewerBorder">
    <div class="!w-full">
      <label v-if="field.label" dir="rtl" :for="field.name" class="mx-2">
        {{ translate ? $t(field.label) : field.label }}
      </label>
      <json-editor
        class="awesome-json-editor w-full !h-full !overflow-y-auto min-w-[500px]"
        v-model:json="value"
        :height="height ?? '100%'"
        mode="text"
        :queryLanguagesIds="['javascript', 'lodash', 'jmespath']"
        :fullWidthButton="false"
        :navigationBar="false"
        :mainMenuBar="mainMenuBar"
        color
        :readOnly="readOnly || isPresetSet"
        @change="onJsonChange"
      />
      <div class="h-1">
        <Message v-if="errors?.length" severity="error" size="small" variant="outlined">
          <span v-for="error in errors">
            {{ error }}
          </span>
        </Message>
      </div>
    </div>
    <!-- <cin-json-view :json-data="modelValue"></cin-json-view> -->
  </div>
</template>

<script setup lang="ts">
import { ref } from "vue";
import JsonEditor from "vue3-ts-jsoneditor";
import { IPropsJsonViewer } from "../../interface";
import { Message } from "primevue";
import { useField } from "vee-validate";

const props = withDefaults(defineProps<IPropsJsonViewer>(), {
  mainMenuBar: true,
  readOnly: false,
  prettify: false,
  translate: false,
});

const { value, errors, setValue } = useField(() => props.field.name, {}, {});

const isPresetSet = ref(false);

const onJsonChange = (val: Record<string | number, string>) => {
  setValue(JSON.parse(val.text));
};
</script>

<style scoped lang="scss">
.viewerBorder {
  border: 1px solid var(--p-surface-border);
  border-radius: var(--p-border-radius);
  width: 100% !important;
  overflow-y: auto;
  height: auto;
}

:deep(.rtl) {
  direction: rtl !important;
}
:deep(.jse-main.svelte-sxaskb) {
  box-shadow: 0 1px 1px 0 var(--p-surface-ground);
  border: 1px solid var(--p-surface-border);
  border-radius: 8px;
  padding: 1.2px;
}
:deep(.cm-editor) {
  background: var(--p-surface-ground) !important;
  border: none !important;
}
:deep(.cm-scroller) {
  color: var(--p-surface-900) !important;
}
:deep(.jse-contents) {
  border: none !important;
}
:deep(.jse-menu) {
  background: var(--p-surface-ground) !important;
  border: none !important;
}
:deep(.cm-gutter) {
  background: var(--p-surface-ground) !important;
  border: none !important;
}
:deep(.cm-gutters) {
  border: none !important;
}
:deep(.jse-status-bar) {
  background: var(--p-surface-ground) !important;
  border: none !important;
}
:deep(.jse-button) {
  color: var(--p-surface-900) !important;
}
:deep(.jse-menu.svelte-497ud4 .jse-button.jse-group-button.jse-selected.svelte-497ud4) {
  color: red !important;
  // color: var(--p-surface-ground) !important;
}
:deep(.jse-menu.svelte-497ud4 .jse-button.jse-group-button:hover) {
  background: var(--p-surface-500) !important;
  color: var(--p-surface-ground) !important;
}
:deep(.jse-menu.svelte-497ud4 .jse-button.svelte-497ud4:hover) {
  background: var(--p-surface-500) !important;
  color: var(--p-surface-ground) !important;
}
:deep(.cm-indent-markers.cm-line > span:nth-child(1)) {
  color: var(--p-surface-900) !important;
}

:deep(.jse-button.jse-group-button.jse-selected) {
  color: var(--p-primary-color-text) !important;
}

:deep(.co) {
  color: var(--p-primary-color-text) !important;
}
</style>
