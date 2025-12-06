<template>
  <div class="flex flex-col">
    <label
      v-if="field?.label ?? label"
      dir="rtl"
      :for="field?.name ?? name"
      class="mx-2 text-[var(--p-text-color)]"
    >
      {{ translate ? $t(field?.label ?? label) : field?.label ?? label }}
    </label>
    <date-picker
      class="z-50"
      v-model="dateValue"
      auto-submit
      :custom-input="`#${inputKey}`"
      :clearable="clearable"
      :range="range"
      :placeholder="translate ? $t(placeholder) : placeholder"
      @update:model-value="updateModelValue($event)"
      :name="field?.name ?? name"
      :aria-disabled="disabled"
    >
      <template #next-month>
        <span class="text-base icon-calendar">{{ " < " }}</span>
      </template>
      <template #prev-month>
        <span class="text-base icon-calendar">{{ " > " }}</span>
      </template>
    </date-picker>
    <InputText
      v-bind="$attrs"
      :name="field?.name ?? name"
      :id="`${inputKey}`"
      :placeholder="translate ? $t(placeholder) : placeholder"
      class="border"
      :disabled="disabled"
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
import { onMounted, ref, defineAsyncComponent } from "vue";
import { IPropsCalender } from "../../interface";
import { Message } from "primevue";
import moment from "moment-jalaali";
import { DateHelper } from "../../helpers";
import { useField } from "vee-validate";
const DatePicker = defineAsyncComponent(() => import("vue3-persian-datetime-picker"));
const InputText = defineAsyncComponent(() => import("primevue/inputtext"));

//TODO fix Convert Value

const props = defineProps<IPropsCalender>();

const dateValue = ref();
const emit = defineEmits(["update:modelValue"]);

const { value, errors, setValue } = useField(
  () => (props?.field?.name ? props?.field?.name : props?.name ?? ""),
  {},
  {},
);
const inputKey = `${props?.field?.name ?? props?.name}-${Math.floor(
  Math.random() * 10,
)}-datepicker`;
onMounted(() => {
  if (props.modelValue) {
    setValue(props.modelValue);
  }

  dateValue.value = value.value
    ? moment(value.value).locale("fa").format(props.dateCalendarStructure)
    : value.value;
});

function updateModelValue(event: string) {
  const targetDate = ref();

  if (props.range) {
    targetDate.value = DateHelper().getDatesBetween(event[0], event[1]);
  } else {
    targetDate.value = DateHelper().jalaliToMiladi(event);
  }

  emit("update:modelValue", targetDate.value);
  setValue(targetDate.value);
}
</script>

<style lang="scss" scoped>
:deep(.vpd-header) {
  background: var(--p-surface-card) !important;
}
:deep(.vpd-body) {
  background: var(--p-surface-card) !important;
}
:deep(.vpd-year-label) {
  color: var(--p-text-color) !important;
}
:deep(.vpd-year-label > span) {
  border: 0 !important;
}
:deep(.vpd-year-label > span:hover) {
  background: var(--p-surface-hover) !important;
}

:deep(.vpd-date) {
  font-size: 22px !important;
  height: 100% !important;
  line-height: 22px;
  padding-bottom: 0.5rem;
  color: var(--p-text-color) !important;
}

:deep(.vpd-month-label) {
  color: var(--p-text-color) !important;
  width: fit-content !important;
}
:deep(.vpd-month-label > span) {
  border: 0 !important;
}
:deep(.vpd-month-label > span:hover) {
  background: var(--p-surface-hover) !important;
}
:deep(.vpd-weekday) {
  font-size: 1rem !important;
  font-weight: 500 !important;
  color: var(--p-text-color) !important;
}
:deep(.vpd-day) {
  color: var(--p-text-color) !important;
}

:deep(.vpd-days) {
  color: var(--p-surface-card) !important;
}
:deep(.vpd-prev) {
  fill: var(--p-text-color) !important;
}
:deep(.vpd-prev > svg) {
  fill: currentColor !important;
}
:deep(.vpd-day.vpd-selected) {
  color: var(--p-surface-card) !important;
}
:deep(.vpd-day:hover > .vpd-day-effect) {
  background: var(--p-surface-hover) !important;
}
:deep(.vpd-day.vpd-selected > .vpd-day-effect) {
  background: var(--p-primary-color) !important;
}
:deep(.icon-calendar) {
  color: var(--p-text-color) !important;
}
:deep(.vpd-next > svg, .vpd-prev > svg) {
  display: none !important;
  width: 0 !important;
  height: 0 !important;
}
:deep(.vpd-next:hover, .vpd-prev:hover) {
  background: var(--p-surface-hover) !important;
  border-radius: 50%;
}
:deep(.vpd-next > span, .vpd-prev > span) {
  width: 16px;
  height: 16px;
  border-radius: 50%;
}
:deep(.vpd-addon-list) {
  background: var(--p-surface-card) !important;
}

:deep(.vpd-addon-list-item) {
  border: 0 !important;
}
:deep(.vpd-addon-list-item.vpd-selected) {
  background: var(--p-highlight-text-color) !important;
  color: var(--p-primary-color) !important;
}
:deep(.vpd-addon-list-item:hover) {
  background: var(--p-surface-hover) !important;
}

:deep(.vpd-day-effect) {
  background-color: var(--p-surface-card) !important;
}

:deep(.vpd-wrapper.vpd-dir-rtl.vpd-is-range.vpd-no-footer) {
  background: transparent;
}
</style>
