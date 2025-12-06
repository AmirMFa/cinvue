<template>
  <div :style="[tableHeight ? { height: tableHeight } : { height: 'calc(100vh - 19rem)' }]">
    <DataTable
      v-model:filters="filter"
      scrollable
      scrollHeight="flex"
      columnResizeMode="extend"
      filter-display="menu"
      sortMode="multiple"
      :value="tableValue"
      :total-records="totalRecords"
      :removableSort="true"
      :paginator="paginator"
      :resizableColumns="resizableColumns"
      :first="first"
      :lazy="true"
      :rows="limit"
      :loading="loading"
      :dataKey="dataKey"
      :multiSortMeta="sortBy"
      :row-style="rowStyle"
      :rowsPerPageOptions="rowsPerPageOptions"
      v-model:selection="selectedRows"
      :selectionMode="selectionMode"
      @update:selection="
        (event) => {
          emit('update:selectedValue', toRaw(event));
        }
      "
      @sort="
        (dataTableSortEvent:DataTableSortEvent) => {
          sortBy = dataTableSortEvent.multiSortMeta ?? sortBy;
        }
      "
      @page="
        (dataTablePageEvent:DataTablePageEvent) => {
          page = dataTablePageEvent.page + 1;
          limit = dataTablePageEvent.rows;
        }
      "
      v-bind="$attrs"
    >
      <template #header="">
        <div class="flex flex-wrap justify-between ltr-important">
          <div class="order-last md:order-first">
            <IconField v-if="enableGlobalSearch" iconPosition="right">
              <InputIcon>
                <i class="pi pi-search" />
              </InputIcon>
              <InputText v-model="query" :placeholder="$t('Search')" />
            </IconField>
          </div>
          <div class="!px-0 flex items-center gap-2 md:order-last">
            <slot name="actionHeader"></slot>
            <Button
              v-if="enableFilters"
              class="mr-2"
              type="button"
              icon="pi pi-filter-slash"
              :label="$t('clearFilter')"
              outlined
              @click="clearFilters()"
            />
          </div>
        </div>
      </template>

      <template #loading>
        <div class="p-3 flex items-center gap-2">
          <ProgressSpinner style="width: 48px; height: 48px" strokeWidth="6" />
        </div>
      </template>
      <template #empty> {{ $t("noRowsFound.") }} </template>

      <Column
        v-if="multipleSelect"
        v-model="selectedRows"
        selectionMode="multiple"
        headerStyle="width: 3rem"
      >
      </Column>
      <Column
        v-for="(column, key) in columns"
        :key="`field-${key}`"
        :field="column.name"
        :header="column?.translate?.enable ? $t(column?.label) : column?.label"
        :sortField="column.name"
        :filterField="column.name"
        :data-type="getDataType(column)"
        :show-add-button="true"
        :sortable="enableSort ? column.sortable : undefined"
        :filterMenuStyle="{ width: '14rem' }"
        :showFilterMatchModes="true"
      >
        <template #body="{ data, index }">
          <cin-table-cell
            v-if="data && Object.keys(data).length"
            :key="`cell-${column.name}-${index}`"
            :data="data"
            :style="cellStyle(data, column)"
            :field="column"
            :index="index"
            :textOverflow="textOverflow"
          />
        </template>

        <template v-if="enableFilters && column.filterable" #filter="{ filterModel }">
          <cin-dynamic-input
            :key="`input-${column.name}`"
            v-model="filterModel.value"
            placeholder-prefix="Filter By "
            :field="column"
            class="min-w-[12rem]"
          ></cin-dynamic-input>
        </template>

        <template #filterclear="{ filterCallback }">
          <Button
            :label="$t('clear')"
            severity="contrast"
            variant="outlined"
            @click="filterCallback()"
            class="!h-[2.2rem] !w-[3.5rem]"
          />
        </template>
      </Column>

      <template v-if="enableActions">
        <Column
          key="actionsCol"
          frozen
          alignFrozen="right"
          headerStyle="min-width: 30px;"
          bodyStyle="min-width: 30px"
          :show-add-button="false"
          :header="$t('actions')"
        >
          <template #body="{ data, index }">
            <slot class="justify-center" name="actions" :data="data" :index="index"> </slot>
          </template>
        </Column>
      </template>
    </DataTable>
  </div>
</template>

<script setup lang="ts">
import { ref, toRaw, computed } from "vue";
import CinTableCell from "./CinTableCell.vue";
import ProgressSpinner from "primevue/progressspinner";
import CinDynamicInput from "../common/CinDynamicInput.vue";
import { IPropsCinTable } from "../../interface/cin-table.interface";
import { CinFieldType, CinFieldMetadata } from "cints-core";
import {
  Button,
  Column,
  DataTable,
  DataTableFilterMeta,
  DataTablePageEvent,
  DataTableSortEvent,
  DataTableSortMeta,
  IconField,
  InputIcon,
  InputText,
} from "primevue";
import { getForegroundColor } from "../../utils/foreground-color.utils";
import { chain } from "lodash";
import { usePaginationOptions } from "../../composables/usePaginationOptions";
import { FilterMatchMode, FilterOperator } from "@primevue/core";
import { TextOverflowEnum } from "../../enums";

const props: IPropsCinTable<Record<string, unknown>> = withDefaults(
  defineProps<IPropsCinTable<Record<string, unknown>>>(),
  {
    paginator: false,
    resizableColumns: true,
    rowsPerPageOptions: () => [10, 20, 50],
    dataKey: "id",
    enableFilters: false,
    multipleSelect: false,
    textOverflow: TextOverflowEnum.ellipsis,
    enableGlobalSearch: false,
    enableActions: false,
    enableSort: false,
    selectionMode: "multiple",
  },
);

const sortBy = ref<DataTableSortMeta[]>([]);
const filter = ref<DataTableFilterMeta>(
  Object.fromEntries(
    chain(props.columns)
      .filter("filterable")
      .map((field) => [
        field.name,
        {
          operator: FilterOperator.AND,
          constraints: [
            {
              value: null,
              matchMode:
                field.type === CinFieldType.Date
                  ? FilterMatchMode.DATE_IS
                  : field.type === CinFieldType.Relation
                  ? FilterMatchMode.EQUALS
                  : FilterMatchMode.STARTS_WITH,
            },
          ],
        },
      ])
      .value(),
  ),
);
const query = ref<string>("");
const limit = ref<number>(20);
const page = ref<number>(1);
const loading = ref<boolean>(props.paginator);
const tableValue = ref<Record<string, unknown>[]>([]);
const totalRecords = ref<number>(tableValue.value.length);
const windowSize = ref(window.innerWidth);
let clearFilters: () => void;
const first = computed(() => (page.value - 1) * limit.value + 1);

function rowStyle(data: object) {
  return [
    {
      "background-color": data && props?.colorHandler ? props.colorHandler(toRaw(data)) : "inherit",
    },
  ];
}

function cellStyle(data: object, column: CinFieldMetadata) {
  return [
    {
      borderRadius: "8%",
      color:
        data && column?.colorHandler
          ? getForegroundColor(column.colorHandler(toRaw(data)))
          : "inherit",
      "background-color":
        data && column?.colorHandler ? column.colorHandler(toRaw(data)) : "inherit",
    },
  ];
}

const emit = defineEmits(["update:filters", "update:selectedValue"]);

const selectedRows = ref([]);

function getDataType(col: CinFieldMetadata) {
  switch (col?.type) {
    case CinFieldType.Text:
    case CinFieldType.PhoneNumber:
    case CinFieldType.LongText:
    case CinFieldType.Json:
    case CinFieldType.Identifier:
    case CinFieldType.Email:
      return "text";
    case CinFieldType.Currency:
    case CinFieldType.Number:
      return "numeric";
    case CinFieldType.Date:
      return "date";
    default:
      return undefined;
  }
}
if (props.paginator) {
  if (!props.loadData) {
    throw "LoadData is required when paginator is enabled";
  }
  const { clearFilters: clearFilterFunction } = usePaginationOptions<Record<string, unknown>>({
    useRouteQuery: true,
    fields: props.columns,
    filter: filter,
    limit: limit,
    page: page,
    query: query,
    sortBy: sortBy,
    tableValue: tableValue,
    totalRecords: totalRecords,
    loading: loading,
    loadData: props.loadData,
  });
  clearFilters = clearFilterFunction;
}

window.addEventListener("resize", () => {
  windowSize.value = window.innerWidth;
});
</script>
