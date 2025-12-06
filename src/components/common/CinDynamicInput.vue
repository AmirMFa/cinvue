<template>
  <div class="flex w-full relative">
    <div class="w-full flex-col">
      <component
        :modelValue="modelValue"
        :is="dynamicComponent.component"
        v-bind="dynamicComponent.bind"
        :translate="field.translate"
        class="w-full"
        :placeholder="`${placeholderPrefix ?? ''}${field.label}`"
        @update:options="updateOptions($event)"
        @update:modelValue="
          (event: string) => {
            emit('update:modelValue', event);
          }
        "
        :key="`${field.name}`"
        :field="field"
        :disabled="disabled"
      ></component>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, defineAsyncComponent, Component, ComputedRef } from "vue";
import { CinFieldType } from "cints-core";

import { IPropsDynamicInput } from "../../interface";
import {
  isDateField,
  isEnumField,
  isFileTypeField,
  isLongTextField,
  isObjectField,
  isRelationField,
} from "../../utils";

const CinEditor = defineAsyncComponent(() => import("../common/CinEditor.vue"));
const CinFieldCheckbox = defineAsyncComponent(
  () => import("../CinFieldCheckbox/CinFieldCheckbox.vue"),
);
const CinNumberField = defineAsyncComponent(() => import("../CinNumberField/CinNumberField.vue"));
const CinMaskField = defineAsyncComponent(() => import("../CinMaskField/CinMaskField.vue"));
const CinPasswordField = defineAsyncComponent(
  () => import("../CinPasswordField/CinPasswordField.vue"),
);
const CinJsonViewer = defineAsyncComponent(() => import("../CniJsonView/CinJsonViewer.vue"));
const CinFileUpload = defineAsyncComponent(() => import("../CinFileUpload/CinFileUpload.vue"));
const CinCalendar = defineAsyncComponent(() => import("../common/CinCalendar.vue"));
const CinEnumSelector = defineAsyncComponent(() => import("../CinSelect/CinEnumSelector.vue"));
const CinModelSelector = defineAsyncComponent(() => import("../CinSelect/CinModelSelector.vue"));
const CinObjectField = defineAsyncComponent(() => import("../cinObject/CinObjectField.vue"));
const CinArrayObjectField = defineAsyncComponent(
  () => import("../cinObject/CinArrayObjectField.vue"),
);
const CinTextField = defineAsyncComponent(() => import("../CinTextField/CinTextField.vue"));

const props = defineProps<IPropsDynamicInput>();
const emit = defineEmits(["update:modelValue", "update:options"]);

const getFieldComponent: ComputedRef<{ component: Component; bind: Record<string, unknown> }> =
  computed(() => {
    const fieldType = props.field.type;

    const attrsFilterComponentMap: Record<
      string,
      () => { component: Component; bind: Record<string, unknown> }
    > = {
      //TODO(frah) common bind
      [CinFieldType.Identifier]: () => {
        return {
          component: CinNumberField,
          bind: {
            useGrouping: false,
          },
        };
      },
      [CinFieldType.Date]: () => {
        isDateField(props.field);
        return {
          component: CinCalendar,
          bind: {
            dateFormat: props.field.dateOptions,
            mask: props.field.dateOptions,
            dateCalendarStructure: props.field.dateOptions,
          },
        };
      },
      [CinFieldType.Enum]: () => {
        isEnumField(props.field);

        return {
          component: CinEnumSelector,
          bind: {
            enum: props.field.enumOptions,
            optionLabel: "key",
            optionValue: "value",
            isArray: props.field.isArray,
          },
        };
      },
      [CinFieldType.Boolean]: () => {
        return {
          component: CinFieldCheckbox,
          bind: {
            binary: true,
            name: props.field.name,
            inputId: `input-${props.field.name}`,
            class: "p-invalid",
          },
        };
      },
      [CinFieldType.Number]: () => {
        return {
          component: CinNumberField,
          bind: {
            useGrouping: false,
            inputId: `${props.field.name}-${Math.random()}`,
          },
        };
      },
      [CinFieldType.Currency]: () => {
        return {
          component: CinNumberField,
          bind: {
            useGrouping: true,
            inputId: `${props.field.name}-${Math.random()}`,
          },
        };
      },
      [CinFieldType.Password]: () => {
        return {
          component: CinPasswordField,
          bind: {
            feedback: true,
            toggleMask: true,
            inputClass: "w-full",
          },
        };
      },
      [CinFieldType.PhoneNumber]: () => {
        return {
          component: CinMaskField,
          bind: {
            mask: "09999999999",
          },
        };
      },
      [CinFieldType.LongText]: () => {
        isLongTextField(props.field);
        const keyField = `key-${props.field.name}`;
        return {
          component: CinEditor,
          bind: {
            keyField,
          },
        };
      },
      [CinFieldType.Json]: () => {
        return {
          component: CinJsonViewer,
          bind: {
            type: "text",
            class: "p-column-filter border-solid border-red-50",
          },
        };
      },
      [CinFieldType.File]: () => {
        isFileTypeField(props.field);
        return {
          component: props.field.customComponentField?.component
            ? props.field.customComponentField?.component
            : CinFileUpload,
          bind: {
            ...props.field.customComponentField?.props,
            formModelValue: props.formModelValue,
            field: props.field,
            run: props.field.run,
            accept: props.field.fileTypeMode,
            class: "p-column-filter",
            title: props.field.label,
            maxFileSize: props.field.maxFileSize,
          },
        };
      },
      [CinFieldType.Relation]: () => {
        isRelationField(props.field);

        return {
          component: CinModelSelector,
          bind: {
            field: props.field,
            model: props.field.reference(props.formModelValue),
            maxSelectedLabels: props.field.isArray ? 3 : undefined,
            isArray: props.field.isArray,
            initOptions: props.initOptions,
          },
        };
      },
      [CinFieldType.Object]: () => {
        isObjectField(props.field);

        if (props.field.isArray) {
          return {
            component: CinArrayObjectField,
            bind: {
              field: props.field,
            },
          };
        } else {
          return {
            component: CinObjectField,
            bind: {
              model: props.field.reference,
              class: "w-full",
              field: props.field,
            },
          };
        }
      },
      [CinFieldType.Email]: () => {
        return {
          component: CinTextField,
          bind: {
            type: "email",
          },
        };
      },
      [CinFieldType.custom]: () => {
        return {
          component: props.field.customComponentField?.component as Component,
          bind: {
            ...props.field.customComponentField?.props,
            formModelValue: props.formModelValue,
            initialData: props.formModelValue,
            field: props.field,
            state: "form",
            class: "w-full",
          },
        };
      },
      [CinFieldType.Text]: () => {
        return {
          component: CinTextField,
          bind: {
            field: props.field,
            type: "text",
          },
        };
      },
    };

    const attrsFilterComponent = attrsFilterComponentMap[fieldType];

    return attrsFilterComponent();
  });

const dynamicComponent = getFieldComponent.value;

function updateOptions(op: Record<string, unknown>) {
  emit("update:options", op);
}
</script>
