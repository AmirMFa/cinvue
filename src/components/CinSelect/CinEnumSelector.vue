<template>
  <div class="flex w-full flex-col">
    <label v-if="field?.label ?? label" dir="rtl" :for="field?.name ?? name" class="mx-2">
      {{ translate ? $t(field?.label ?? label) : field?.label ?? label }}
    </label>
    <component
      :is="component"
      v-model="value"
      v-bind="{ ...getAttrs }"
      :name="field?.name ?? name"
      :invalid="errors?.length ? true : false"
      :placeholder="translate ? $t(placeholder) : placeholder"
      :disabled="disabled"
      @update:model-value="
        () => {
          emit('update:modelValue', value);
        }
      "
    />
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
import { computed, onMounted } from "vue";
import { Message, MultiSelect, Select } from "primevue";
import { useI18n } from "vue-i18n";
import { IPropsCinEnumSelector } from "../../interface";
import { useField } from "vee-validate";

const props = withDefaults(defineProps<IPropsCinEnumSelector>(), {
  optionLabel: "key",
  optionValue: "value",
});
const emit = defineEmits(["update:modelValue"]);

const { value, errors, setValue } = useField<string>(
  (props.field?.name ? props.field.name : props.name) ?? "",
);

const isArrayField = computed(() => props.isArray);
const component = computed(() => {
  return isArrayField.value ? MultiSelect : Select;
});
const { t } = useI18n();

const options = Object.values(props.enum).map((item) => {
  return {
    key: props.translate ? t(item) : item,
    value: item,
  };
});

const getAttrs = computed(() => {
  return {
    options,
    optionLabel: props.optionLabel,
    optionValue: props.optionValue,
    placeholder: props.placeholder,
    filter: true,
    autoFilterFocus: true,
    class: "w-full md:w-14rem",
    "input-style": { direction: "rtl" },
  };
});

onMounted(() => {
  if (props.modelValue) {
    setValue(props.modelValue);
  }
});
</script>
<style scoped>
:deep(.p-select-items) {
  direction: rtl !important;
}

:deep(.p-select-items-wrapper) {
  direction: rtl !important;
}
</style>
