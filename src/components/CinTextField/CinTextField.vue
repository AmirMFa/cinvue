<template>
  <label
    v-if="field?.label ?? label"
    dir="rtl"
    :for="field?.name ?? name"
    class="mx-2 text-[var(--p-text-color)]"
  >
    {{ translate ? $t(field?.label ? field?.label : label ?? " ") : field?.label ?? label }}
  </label>
  <InputText
    class="w-full p-column-filter"
    v-model="value"
    :type="type ?? 'text'"
    :invalid="errors.length ? true : false"
    :placeholder="translate ? $t(placeholder) : placeholder"
    @update:model-value="
      () => {
        emit('update:modelValue', value);
      }
    "
  />
  <CinChips v-if="field?.presets" class="w-full" :items="{}" />

  <div class="h-1">
    <Message v-if="errors.length" severity="error" size="small" variant="outlined">
      <span v-for="error in errors">
        {{ error }}
      </span>
    </Message>
  </div>
</template>
<script lang="ts" setup>
import { CinFieldMetadata, isFunction } from "cints-core";
import { onMounted } from "vue";
import { ref } from "vue";
import CinChips from "../CinChips/CinChips.vue";
import { InputText, Message } from "primevue";
import { useField } from "vee-validate";

interface IProps {
  field?: CinFieldMetadata;
  type?: string;
  placeholder: string;
  translate: boolean;
  name?: string;
  label?: string;
  modelValue?: string;
}

const emit = defineEmits(["update:modelValue"]);

const presetsValue = ref();
const props = defineProps<IProps>();
const { value, errors, setValue } = useField<string>(() =>
  props?.field?.name ? props?.field?.name : props?.name ?? "",
);

onMounted(() => {
  if (props.modelValue) {
    setValue(props.modelValue);
  }

  if (props.field?.presets) {
    const presets = props.field.presets;
    presetsValue.value = isFunction(presets)
      ? (presets as () => Record<string, unknown>)()
      : presets;
  }
  // value.value = props.modelValue;
});
</script>
