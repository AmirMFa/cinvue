<template>
  <pageLayout>
    <Toolbar dir="ltr" class="card m-1 min-h-[6.5rem] h-full">
      <template #start>
        <Button
          icon="pi pi-chevron-left"
          @click="goBack"
          severity="contrast"
          :label="$t('back')"
          aria-label="back"
        />
      </template>
      <template #end>
        <cin-table-actions
          :data="data"
          :index="0"
          :target-fun="getUpdateTable"
          context-menu
          :enableActions="{
                  actionOptions: {
                    flatRowAction: true,
                    showActions: structure?.actionOptions?.showActions,
                  },
                  updateOptions: { enable: structure?.updateOptions?.enable },
                  viewPageOptions: { enable: false },
                  createOptions: { enable: structure?.createOptions?.enable },
                  deleteOptions: { enable: structure?.deleteOptions?.enable! },
                }"
        ></cin-table-actions>
      </template>
    </Toolbar>
    <div class="card m-2">
      <Tabs scrollable showNavigators value="main">
        <TabList>
          <Tab
            v-for="(item, index) in getGroupFieldsByTab"
            :key="`TabList${index}`"
            :value="item.label"
            >{{ $t(item.label) }}</Tab
          >
          <Tab
            v-for="(item, index) in childColumns"
            :key="`TabListChild${index}-${childColumns.length}`"
            :value="item.key"
            >{{ $t(item.key) }}</Tab
          >
        </TabList>

        <TabPanels>
          <TabPanel
            v-for="(item, index) in getGroupFieldsByTab"
            :key="`tabPanel${index}`"
            :value="item.label"
            headerStyle=" margin: 0.5rem 0.5rem 0.1rem 0.2rem"
          >
            <div v-for="(section, index) in item.sections" :key="index">
              <div
                v-if="item.sections.length > 1 && section.label != 'main'"
                class="flex w-full items-center justify-between my-2"
              >
                <span class="text-lg">{{ `${$t(section.label)}:` }}</span>
              </div>

              <div class="h-full" v-if="getColumnsSection(section)[0].customComponentField">
                <component
                  :is="getColumnsSection(section)[0].customComponentField?.component"
                  v-bind="getColumnsSection(section)[0].customComponentField?.props"
                  :initialData="[data]"
                />
              </div>

              <div v-else>
                <cin-table
                  :columns="getColumnsSection(section)"
                  :paginator="false"
                  :value="[data]"
                  tableHeight="flex"
                  :key="`key-${data}`"
                  :text-overflow="TextOverflowEnum.showFullText"
                  :enable-actions="false"
                  :multipleSelect="structure?.selectedTable ?? false"
                >
                </cin-table>
              </div>
            </div>
          </TabPanel>

          <TabPanel
            v-for="(child, index) in childColumns"
            :value="child.key"
            :key="`${index}-key${childColumns.length}`"
            :header="$t(child.key)"
            headerStyle=" margin: 0.5rem 0.5rem 0.1rem 0.2rem"
          >
            <!-- <cin-table
          context-menu
          :exportable="exportable"
          :colorHandler="colorHandler"
          filter-display="menu"
          :load-data="loadData"
          :key="tableKey"
          :show-action="actionOptions?.showActions"
          :selected-table="selectedTable ?? false"
          @update:selected-value="
            (data) => {
              selectedValue = data;
            }
          "
        > -->
            <CinTable
              :columns="(child.value as CinFieldMetadata[])"
              :value="getValueChilde(child.key)"
              :paginator="false"
              :enableFilters="false"
              :enableGlobalSearch="false"
              :enableSort="false"
              :key="`key-${data}`"
              :total-records="1"
              :text-overflow="TextOverflowEnum.showFullText"
              :showActionModel="showActionModel"
              :enable-actions="false"
              :multipleSelect="structure?.selectedTable ?? false"
            >
            </CinTable>
          </TabPanel>
        </TabPanels>
      </Tabs>
    </div>

    <div v-if="dataObject?.length" :key="`key-${dataObject?.length}`" class="card m-2 !mt-0">
      <div v-for="(items, FieldKey) in fieldColumns" :key="FieldKey" class="my-1">
        <div
          v-for="(item, key) in items"
          :key="`tabPanel${key}`"
          :header="$t(item?.label)"
          headerStyle=" margin: 0.5rem 0.5rem 0 0.2rem"
        >
          <div class="flex w-full items-center mt-2">
            <span class="text-lg">{{ `${$t(item.label)}:` }}</span>
          </div>

          <div v-for="(section, index) in item.sections" :key="index">
            <div v-if="item.sections.length > 1" class="flex w-full items-center my-2">
              <span class="text-lg">{{ section.label }}</span>
              <div
                style="background: white; height: 0.01rem; width: 100%; margin-left: 0.5rem"
              ></div>
            </div>

            <cin-table
              :paginator="false"
              :columns="getColumnsSection(section)"
              tableHeight="20vh"
              :value="(dataObject[FieldKey] as Record<string, unknown>[])"
              :text-overflow="TextOverflowEnum.showFullText"
              :enable-actions="false"
            >
            </cin-table>
          </div>
        </div>
      </div>
    </div>
    <modals-container />
  </pageLayout>
</template>

<script setup lang="ts">
import { ModalsContainer } from "vue-final-modal";
import { computed, watch, inject, onMounted } from "vue";
import { ref } from "vue";
import { useRoute } from "vue-router";
import { unref } from "vue";
import CinTable from "../components/cinTable/CinTable.vue";
import { useModelStore } from "../store/model.store";
import CinTableActions from "../components/cinTable/CinTableActions.vue";

import { IPropsViewPage } from "../interface";
import {
  CinFieldMetadata,
  CinObjectFieldMetadata,
  CrudActionsEnum,
  // CinRelationFieldMetadata,
  CinFieldType,
  CrudDataRepository,
  // CinCrudModelMetadata,
  Pagination,
  PaginationOptions,
  getCinMetaData,
  CinModel,
} from "cints-core";

import { groupFieldsByTabType } from "../types/gropFieldsByTabType.type";
import _ from "lodash";
import { isObjectField } from "../utils/asserts-function.utils";
import { useRouter } from "vue-router";
import { isFunction } from "cints-core";

import { TextOverflowEnum } from "../enums/TextOverflow.enum";
import { provide } from "vue";
import { getColumnsSection, groupFieldsByTab } from "../utils/dynamicModel.utils";
import {
  Tab,
  TabList,
  TabViewPassThroughOptionType,
  Toolbar,
  Tabs,
  TabPanels,
  TabPanel,
  Button,
} from "primevue";

const pageLayout = inject("pageLayout") ?? "div";
const props = defineProps<IPropsViewPage>();
const modelStore = useModelStore();
modelStore.setModel(props.model);
const component = ref<string | TabViewPassThroughOptionType>("div");
const structure = getCinMetaData(props.model);
provide("structure", structure);
const { fields, dataRepository } = structure;

const router = useRouter();
const goBack = function () {
  if (typeof window && window.history.length > 2) {
    router.go(-1);
  } else {
    router.push({ path: "/" });
  }
};

const getGroupFieldsByTab = computed(() => groupFieldsByTab(fields, CrudActionsEnum.View));
const loading = ref<boolean>(false);

const data = ref();
const route = useRoute();
const dataObject = ref<any[]>([]);
const fieldColumns = ref();
// const childeValue = ref();`

function getDataObject(field: CinFieldMetadata) {
  isObjectField(field);
  for (const [key, value] of Object.entries(data.value)) {
    if (key === field.name && field.tableMode) {
      dataObject.value.push(field?.isArray ? value : [value]);
    }
  }
}

const childColumns = ref<{ key: string; value: CinFieldMetadata[] }[]>([]);
const showActionModel: { key: string; value: boolean }[] = [];
const childData = ref<{ key: string; value: Pagination<Record<string, unknown>> }[]>([]);
// const childeStructures = ref<CinCrudModelMetadata>();
// const childeItems = ref<Pagination>();
// eslint-disable-next-line @typescript-eslint/no-unused-vars
// const showSections = ref<boolean>(false);

function createChildren() {
  const children: CinModel[] | undefined = getCinMetaData(props.model)?.children;
  if (!children) return;
  children.forEach((child) => {
    const {
      dataRepository: childDataRepository,
      modelName: childStructureModelName,
      fields: childStructureFields,
    } = getCinMetaData(isFunction(child) ? (child as () => CinModel)() : child);

    // const parentId = unref(route).params[`${_.camelCase(structure.modelName)}id`];
    fetchData(childDataRepository, childStructureModelName);

    const columns = getTargetColumns(groupFieldsByTab(childStructureFields, CrudActionsEnum.Index));
    childColumns.value.push({ key: childStructureModelName, value: columns });
  });
}

// function useDataRepository(targetField: CinFieldMetadata) {
//   isRelationField(targetField);
//   if (!targetField.useDataRepository) return;

//   const children: CinModel[] = getCinMetaData(props.model).children as CinModel[];

//   children.forEach((child) => {
//     const { structure: structureChild } = useDynamicModel(child);
//     //console.log("structureChild.value", structureChild.value);
//   });

//   const {
//     dataRepository: childeDataRepository,
//     groupFieldsByTab: childeGroupFieldsByTab,
//     structure: childeStructure,
//   } = useDynamicModel(targetField.reference());

//   const parentId = unref(route).params[`${_.camelCase(structure.modelName)}id`];

//   fetchData(childeDataRepository, parentId, childestructure.modelName);

//   const getGroupFieldsByTab = childeGroupFieldsByTab(CrudActionsEnum.Index);
//   const targetCol = getTargetColumns(getGroupFieldsByTab);

//   childeStructures.value = childestructure;
//   childeColumns.push({ key: childestructure.modelName, value: targetCol });
// }

function fetchData(dataRepository: CrudDataRepository | undefined, modelName: string) {
  if (!data.value) return;
  dataRepository
    ?.findPaginate({ ...route.query, parent: data.value } as PaginationOptions)
    .then((res) => {
      childData.value.push({ key: modelName, value: res });
    });
}

function getTargetColumns(groupFieldsByTab: groupFieldsByTabType) {
  const findTabFields = computed(() => groupFieldsByTab?.find((data) => data.label === "main"));
  const findSectionFields = computed(() =>
    findTabFields.value?.sections.find((item) => item?.label === "main"),
  );
  return findSectionFields.value?.fields ?? [];
}

// function checkSelectChildeRow(modelName: string): boolean {
//   const showSelectedTable =
//     childeStructures.value?.modelName == modelName ? childeStructures.value.selectedTable : false;

//   return showSelectedTable ?? false;
// }

function getValueChilde(modelName: string): Record<string, unknown>[] {
  const items = childData.value.find((item) => item.key === modelName);
  return items?.value.items as Record<string, unknown>[];
}

// function getItemCountChilde(modelName: string) {
//   const items = childeData.value.find((item) => item.key === modelName);
//   return items?.value.itemCount;
// }

// function getColumnChildeData(modelName: string) {
//   const column = childeColumns.find((item) => item.key === modelName);
//   return {
//     column: column ? column?.value : [],
//   };
// }

function getFieldObject() {
  if (!fields.value) return;
  const objectFields = Object.values(fields.value).filter(
    (field) => field.type === CinFieldType.Object,
  );

  fieldColumns.value = objectFields.reduce(
    (result: groupFieldsByTabType[], field: CinFieldMetadata) => {
      getDataObject(field);

      const { fields } = getCinMetaData(
        isFunction((field as CinObjectFieldMetadata).reference)
          ? ((field as CinObjectFieldMetadata).reference as () => CinModel)()
          : (field as CinObjectFieldMetadata).reference,
      );

      const computedValue = (field as CinObjectFieldMetadata).tableMode
        ? computed(() => groupFieldsByTab(fields, CrudActionsEnum.View)).value
        : undefined;

      if (computedValue !== undefined) {
        computedValue[0].label = field.name;
        result.push(computedValue as groupFieldsByTabType);
      }
      return result;
    },
    [],
  );
}

// eslint-disable-next-line @typescript-eslint/no-unused-vars
// const getData = async (modelName: string) => {
//   getTargetChildeData(modelName);
//   childeItems.value = await dataRepository.value?.findPaginate(
//     route.query as Record<string, unknown>,
//   );
// };

async function getUpdateTable() {
  loading.value = true;
  data.value = await dataRepository
    ?.findById({
      id: unref(route).params[`${_.camelCase(structure.modelName)}id`] as string | number,
    })
    .catch(() => {
      loading.value = false;
    });
  loading.value = false;
}
onMounted(async () => {
  await getUpdateTable();

  watch(
    [getGroupFieldsByTab.value],
    () => {
      if (getGroupFieldsByTab.value.length > 1 || structure.children) {
        component.value = Tabs;
      }
    },
    { immediate: true },
  );
  getFieldObject();
  await createChildren();
});
</script>

<style scoped lang="postcss">
:deep(.p-tabview .p-tabview-panels) {
  background: transparent !important;
}
</style>
