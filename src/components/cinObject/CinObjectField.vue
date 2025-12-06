<template>
  <label v-if="field.label" dir="rtl" :for="field.name" class="mx-2">
    {{ translate ? $t(field.label) : field.label }}
  </label>

  <div class="grid grid-cols-2 gap-4 place-items-start w-full items-center mb-1">
    <div
      v-for="(col, index) in fields"
      :key="`${col.name}-${index}`"
      class="w-full"
      :class="{
        'col-span-2':
          col.type == CinFieldType.Json ||
          col.type == CinFieldType.LongText ||
          col.type == CinFieldType.custom ||
          (col.customComponentField?.component && col.type == CinFieldType.File) ||
          col.type == CinFieldType.Object,
        card: col.type == CinFieldType.Object,
        '!m-0 !p-0': col.type == CinFieldType.Object,
      }"
    >
      <CinDynamicInput
        class="w-full"
        :field="{ ...col, name: `${field.name}.${col.name}` }"
        :form-model-value="value"
      />
    </div>
  </div>
  <div class="h-1">
    <Message v-if="errors?.length" severity="error" size="small" variant="outlined">
      <span v-for="error in errors">
        {{ error }}
      </span>
    </Message>
  </div>
</template>

<script setup lang="ts">
import { provide } from "vue";
import { IPropsCinObjectField } from "../../interface";
import { Message } from "primevue";
import { CinFieldType, CinModel, getCinMetaData, isFunction } from "cints-core";
import { useField } from "vee-validate";
import CinDynamicInput from "../common/CinDynamicInput.vue";

const props = defineProps<IPropsCinObjectField>();

const { value, errors } = useField<Record<string, unknown>>(() => props.field.name, {}, {});
const fields = Object.values(
  getCinMetaData(
    isFunction(props.field.reference)
      ? (props.field.reference as () => CinModel)()
      : props.field.reference,
  ).fields,
);

const structure = getCinMetaData(props.model);
provide("structure", structure);
</script>
