<template>
  <div class="flex flex-col">
    <label v-if="field.label" dir="rtl" :for="field.name" class="mx-2">
      {{ translate ? $t(field.label) : field.label }}
    </label>
    <Password
      v-model="value"
      :name="field.name"
      :invalid="errors.length ? true : false"
      :placeholder="translate ? $t(placeholder) : placeholder"
      v-bind="$attrs"
      :feedback="feedback"
      :toggleMask="toggleMask"
      :disabled="disabled"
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
import { Message, Password } from "primevue";
import { useField } from "vee-validate";

interface IProps {
  placeholder: string;
  feedback: boolean;
  toggleMask: boolean;
  translate: boolean;
  field: CinFieldMetadata;
  disabled?: boolean;
}

const props = defineProps<IProps>();

const { value, errors } = useField<string>(() => props.field.name, {}, {});
</script>
