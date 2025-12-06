<template>
  <div class="flex flex-col">
    <label v-if="field.label" dir="rtl" :for="field.name" class="mx-2">
      {{ translate ? $t(field.label) : field.label }}
    </label>
    <InputMask
      :name="field.name"
      :invalid="errors?.length ? true : false"
      :placeholder="translate ? $t(placeholder) : placeholder"
      v-bind="$attrs"
      v-model="value"
      :mask="mask"
      :disabled="disabled"
      @update:model-value="
        () => {
          emit('update:modelValue', value);
        }
      "
    />
    <div class="h-1">
      <Message v-if="errors?.length" severity="error" size="small" variant="outlined">
        <span v-for="error in errors">
          {{ error }}
        </span>
      </Message>
    </div>
  </div>
</template>

<script setup lang="ts">
import { CinFieldMetadata } from "cints-core";
import { InputMask, Message } from "primevue";
import { useField } from "vee-validate";
import { onMounted } from "vue";

interface IProps {
  placeholder: string;
  mask: string;
  translate: boolean;
  field: CinFieldMetadata;
  disabled?: boolean;
  modelValue?: string;
}
const emit = defineEmits(["update:modelValue"]);

const props = defineProps<IProps>();
const { value, errors, setValue } = useField<string>(() => props.field.name, {}, {});
onMounted(() => {
  if (props.modelValue) {
    setValue(props.modelValue);
  }
});
</script>

<style lang="postcss">
:deep(.p-message.p-component.p-message-error.p-message-outlined.p-message-sm) {
  margin-top: 0.25rem;
  margin-bottom: 0.25rem;
}
</style>
