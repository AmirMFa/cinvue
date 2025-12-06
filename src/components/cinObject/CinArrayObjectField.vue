<template>
  <div class="h-full mt-2 w-72">
    <label v-if="field.label" dir="rtl" :for="field.name" class="mx-2 text-[var(--p-text-color)]">
      {{ translate ? $t(field.label) : field?.label }}
    </label>
    <div class="border rounded">
      <div
        class="cursor-pointer text-[var(--p-text-color)] flex items-center justify-between h-[45px] p-2 w-full"
      >
        <div class="flex items-center p-2" @click="() => (show = !show)">
          <h2>{{ $t(field.name) }}</h2>
          <i :class="[show ? 'pi pi-angle-down' : 'pi pi-angle-left', 'p-2']"></i>
        </div>
        <div>
          <Button
            :class="{ hidden: !show }"
            class="w-full h-full mx-2"
            icon="pi pi-plus"
            @click="addField()"
            severity="secondary"
            outlined
            raised
            rounded
            :disabled="lockEditValue"
          />
          <Button
            class="w-full h-full"
            icon="pi pi-lock"
            @click="lockEdit()"
            severity="secondary"
            outlined
            raised
            rounded
          />
        </div>
      </div>

      <transition name="slide" class="z-50">
        <div
          :class="{ hidden: !show }"
          class="mt-2 p-4 bg-[var(--p-surface-ground)] border-t border-[var(--p-surface-border)] custom-scroll"
          style="height: 300px; overflow-y: auto; overflow-x: hidden"
        >
          <div
            v-for="(column, idx) in columns"
            :key="idx"
            class="grid grid-cols-3 gap-4 place-items-start w-full items-center mb-1"
          >
            <div
              v-for="(col, index) in column"
              :key="`${col.name}-${index}`"
              :class="{
                'col-span-3':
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
                :field="{ ...col, name: `${field.name}[${idx}]${col.name}` }"
                :disabled="lockEditValue"
              />
            </div>
            <div class="col-span-1 w-full flex mt-[1.3rem] justify-end">
              <Button
                class="w-full h-full color-red-600"
                icon="pi pi-trash"
                @click="removeField(idx, $event)"
                severity="secondary"
                outlined
                raised
                rounded
                :disabled="lockEditValue"
              />
            </div>
          </div>
        </div>
      </transition>
    </div>

    <div class="h-1">
      <Message v-if="errors?.length" severity="error" size="small" variant="outlined">
        <span v-for="error in errors">
          {{ error }}
        </span>
      </Message>
    </div>
  </div>
</template>
<script lang="ts" setup>
import {
  CinFieldMetadata,
  CinFieldType,
  CinModel,
  getCinMetaData,
  isFunction,
} from "cints-core";
import { useField } from "vee-validate";
import { defineAsyncComponent, onMounted } from "vue";
import { ref } from "vue";
import { IPropsCinArrayObjectField } from "../../interface";
const CinDynamicInput = defineAsyncComponent(() => import("../common/CinDynamicInput.vue"));
import { Button, useToast } from "primevue";
import { useConfirm } from "primevue/useconfirm";

const props = defineProps<IPropsCinArrayObjectField>();
const emit = defineEmits(["update:modelValue"]);
const { errors, value } = useField<[]>(props.field.name);

const show = ref(false);
const lockEditValue = ref(false);
const toast = useToast();
const confirm = useConfirm();
const referenceFields = Object.values(
  getCinMetaData(
    isFunction(props.field.reference)
      ? (props.field.reference as () => CinModel)()
      : props.field.reference,
  ).fields,
);
const columns = ref<[CinFieldMetadata[]]>([referenceFields]);

function initField() {
  if (value.value?.length > 0) {
    for (let step = 0; step < value.value.length; step++) {
      columns.value.push(referenceFields);
    }
    columns.value.pop();
  }
}

function addField() {
  if (referenceFields) {
    columns.value.push(referenceFields);
  }
}

const removeField = (index: number, event: unknown) => {
  columns.value.splice(index, 1);

  confirm.require({
    // @ts-ignore
    target: event.currentTarget,
    message: "Do you want to delete this record?",
    icon: "pi pi-info-circle",
    rejectProps: {
      label: "Cancel",
      severity: "secondary",
      outlined: true,
    },
    acceptProps: {
      label: "Delete",
      severity: "danger",
    },
    accept: () => {
      toast.add({ severity: "info", summary: "Confirmed", detail: "Record deleted", life: 3000 });
    },
    reject: () => {
      toast.add({
        severity: "error",
        summary: "Rejected",
        detail: "You have rejected",
        life: 3000,
      });
    },
  });
};

function lockEdit() {
  lockEditValue.value = !lockEditValue.value;
}

onMounted(() => {
  initField();
});
</script>

<style lang="css" scoped>
.slide-enter-active,
.slide-leave-active {
  transition: all 0.5s ease;
}

.slide-enter,
.slide-leave-to {
  max-height: 0;
  opacity: 0;
  overflow: hidden;
}

.slide-enter-to,
.slide-leave {
  /* max-height: 100px; */
  /* z-index: 1000; */
  opacity: 1;
}
</style>
