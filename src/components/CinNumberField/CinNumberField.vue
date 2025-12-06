<template>
  <div class="flex flex-col text-[var(--p-text-color)]">
    <label v-if="field?.label ?? label" dir="rtl" :for="field?.name ?? name" class="mx-2">
      {{ translate ? $t(field?.label ?? label) : field?.label ?? label }}
    </label>
    <InputNumber
      v-model="value"
      :name="field?.name ?? name"
      :invalid="errors.length ? true : false"
      :placeholder="translate ? $t(placeholder) : placeholder"
      v-bind="$attrs"
      :useGrouping="useGrouping"
      :disabled="disabled"
      @update:model-value="
        () => {
          emit('update:modelValue', value);
        }
      "
    />
    <div class="h-1">
      <Message v-if="errors.length" severity="error" size="small" variant="outlined">
        <span v-for="error in errors">
          {{ error }}
        </span>
      </Message>
    </div>
  </div>
</template>

<script setup lang="ts">
import { CinFieldMetadata } from "cints-core";
import { InputNumber, Message } from "primevue";
import { useField } from "vee-validate";
import { onMounted } from "vue";

interface IProps {
  useGrouping: boolean;
  inputId: string;
  placeholder: string;
  translate: boolean;
  field?: CinFieldMetadata;
  name?: string;
  label?: string;
  disabled?: boolean;
  modelValue?: number;
}
const props = defineProps<IProps>();
const emit = defineEmits(["update:modelValue"]);

const { value, errors, setValue } = useField<number>(() =>
  props?.field?.name ? props.field.name : props.name ?? "",
);

onMounted(() => {
  if (props.modelValue) {
    setValue(props.modelValue);
  }
});
</script>
