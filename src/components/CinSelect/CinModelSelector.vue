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
    <component
      :name="field?.name ?? name"
      :loading="loading"
      :is="getComponent"
      v-model="value"
      dir="rtl"
      v-bind="{ ...$attrs, ...getAttrsComponent }"
      :invalid="errors?.length ? true : false"
      :placeholder="translate ? $t(placeholder) : placeholder"
      @filter="(event: SelectFilterEvent) => {
      query = event.value
      }"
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
import { onMounted, ref, computed, unref, watch, toRaw } from "vue";
import {
  CinCrudModelMetadata,
  CinCustomComponentInterface,
  CinModel,
  getCinMetaData,
  isFunction,
  Pagination,
  PaginationOptions,
} from "cints-core";
import { MultiSelectModelType } from "../../types";
import { IPropsCinModelSelector } from "../../interface";
import { useI18n } from "vue-i18n";
import { inject } from "vue";
import { getLabel, getReferenceModelLabelValue } from "../../utils/dynamicModel.utils";
import {
  DataTableFilterMeta,
  DataTableSortMeta,
  Message,
  MultiSelect,
  Select,
  SelectFilterEvent,
} from "primevue";
import { usePaginationOptions } from "../../composables/usePaginationOptions";
import _ from "lodash";
import { useField } from "vee-validate";

const props = withDefaults(defineProps<IPropsCinModelSelector>(), {
  maxSelectedLabels: 1,
  optionLabel: "label",
  optionValue: "value",
  filter: true,
});
const emit = defineEmits(["update:options", "update:modelValue"]);

const { value, errors, setValue } = useField<Record<string, unknown> | Record<string, unknown>[]>(
  props?.field?.name ? props?.field?.name : props?.name ?? "",
);

const { t } = useI18n();

const targetModel = computed(() =>
  isFunction(props.model) ? (props.model as () => CinModel)() : props.model,
);

const structure = (inject("structure") as CinCrudModelMetadata) ?? getCinMetaData(props.model);
const { customComponentField } = structure;

const modelOptions = ref<Record<string, unknown>[]>([]);

const getOptions = props?.requestConfig ?? {};

const query = ref<string>(getOptions.query ?? "");
const filter = ref<DataTableFilterMeta | undefined>(getOptions.filter);
const limit = ref<number>(getOptions.limit ?? 50);
const page = ref<number | undefined>(undefined);
const sortBy = ref<DataTableSortMeta[]>(getOptions.sortBy ?? []);
const totalRecords = ref<number>(0);
const tableValue = ref<Record<string, unknown>[]>([]);
const loading = ref<boolean>(true);

usePaginationOptions({
  filter,
  query,
  loading,
  tableValue,
  limit,
  sortBy,
  totalRecords,
  fields: Object.values(getCinMetaData(props.model).fields),
  loadData: async (
    requestOptions: PaginationOptions,
  ): Promise<Pagination<Record<string, unknown>>> => {
    const targetModelDataRepository = getCinMetaData(targetModel.value).dataRepository;
    if (!targetModelDataRepository) throw new Error("DataRepository in undefined");
    return await targetModelDataRepository?.findPaginate(requestOptions);
  },
  page,
  useRouteQuery: false,
});

function getModelValueFromObject(item: Record<string, unknown>) {
  const labelValue = getReferenceModelLabelValue(item, targetModel.value as CinModel);
  if (labelValue?.label) {
    return {
      [props.optionValue]: toRaw(labelValue.value),
      [props.optionLabel]: t(labelValue.label),
    };
  }
}

function setArrayValue() {
  const result: MultiSelectModelType[] = [];
  (value.value as Record<string, unknown>[])?.forEach((item: Record<string, unknown>) => {
    const itemModelValue = getModelValueFromObject(item);
    if (itemModelValue?.value) {
      result.push(itemModelValue.value as MultiSelectModelType);
    }
  });

  setValue(result);
}

const initOptions = computed(() => props.initOptions);
onMounted(async () => {
  if (props.modelValue) {
    setValue(props.modelValue);
  }

  if (initOptions.value) {
    modelOptions.value = initOptions.value;
    loading.value = false;
  }

  await emit("update:options", modelOptions.value);

  if (props.isArray) {
    setArrayValue();
  } else {
    const result = getModelValueFromObject(value.value as Record<string, unknown>);
    const resultValue = unref(unref(result));
    if (resultValue) {
      setValue(resultValue.value as MultiSelectModelType);
    }
  }
});

const getComponent = computed(() => {
  return (
    (props?.field?.customComponentField as CinCustomComponentInterface)?.component ||
    customComponentField?.component ||
    (props.isArray ? MultiSelect : Select)
  );
});

const getAttrsComponent = computed(() => {
  let customProps = (props?.field?.customComponentField as CinCustomComponentInterface)?.props;
  const customModelProps = customComponentField ? customComponentField?.props : null;
  return (
    customProps ||
    customModelProps || {
      filter: props.filter,
      options: unref(modelOptions),
      maxSelectedLabels: props.isArray ? props.maxSelectedLabels : undefined,
      optionValue: props.optionValue,
      optionLabel: props.optionLabel,
      placeholder: props.placeholder,
      lazy: true,
      dir: "rtl",
      "panel-class": "!w-fit",
      autoFilterFocus: true,
      showClear: props.showClear,
    }
  );
});

async function createModelOptions(options: Record<string, unknown>[]) {
  modelOptions.value = [];

  if (value.value && !props.isArray) {
    options.forEach((op) => {
      return op.id == (value.value as Record<string, unknown>).id ? _.merge(op, value.value) : op;
    });
  } else if (value.value) {
    options.forEach((op) => {
      return (value.value as Record<string, unknown>[]).forEach((val) => {
        return op.id == val.id ? _.merge(op, val) : op;
      });
    });
  }

  // const multiSelectModelValue = props.isArray
  //   ? (value.value as MultiSelectModelType[] | undefined)
  //   : ([value.value] as MultiSelectModelType[] | undefined);

  // if (multiSelectModelValue && multiSelectModelValue.length > 0) {
  //   items =
  //     (await _.chain(multiSelectModelValue as MultiSelectModelType[])
  //       .forEach((selected) => {
  //         return options.map((op) => {
  //           if (selected?.value?.id && op.id == selected?.value?.id) {
  //             return _.merge(op, selected?.value);
  //           } else {
  //             console.log(op);

  //             return op;
  //           }
  //         });
  //       })
  //       .value()) ?? options;
  // }

  options.forEach((op) => {
    modelOptions.value.push({
      [props.optionValue]: op,
      [props.optionLabel]: getLabel(op, getCinMetaData(targetModel.value).labels),
    });
  });
}

watch(tableValue, async () => {
  createModelOptions(tableValue.value);
});
</script>
<style scoped lang="postcss">
:deep(.p-dropdown-items) {
  direction: rtl !important;
}
</style>
