<template>
  <div class="flex flex-col">
    <label v-if="field?.label ?? label" dir="rtl" :for="field?.name ?? name" class="mx-2">
      {{ translate ? $t(field?.label ?? label) : field?.label ?? label }}
    </label>
    <Checkbox
      v-model="value"
      :name="field?.name ?? name"
      :invalid="errors?.length ? true : false"
      v-bind="$attrs"
      :input-id="inputId"
      :binary="binary"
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
import { Checkbox, Message } from "primevue";
import { useField } from "vee-validate";
import { onMounted } from "vue";

interface IProps {
  inputId: string;
  binary: boolean;
  translate: boolean;
  field?: CinFieldMetadata;
  name?: string;
  label?: string;
  disabled?: boolean;
  modelValue?: boolean;
}

const props = defineProps<IProps>();

const { value, errors, setValue } = useField(() =>
  props?.field ? props.field.name : props.name ?? "",
);
const emit = defineEmits(["update:modelValue"]);

onMounted(() => {
  if (props.modelValue !== undefined || props.modelValue !== null) {
    setValue(props.modelValue);
  } else if (value.value !== undefined || value.value !== null) {
    setValue(props.field?.defaultValue);
  }
});
</script>

<style lang="postcss">
:deep(.p-message.p-component.p-message-error.p-message-outlined.p-message-sm) {
  margin-top: 0.25rem;
  margin-bottom: 0.25rem;
}
</style>
