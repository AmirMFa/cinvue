<template>
  <pageLayout>
    <Toolbar
      v-if="createOptions?.enable || actions?.modelActions"
      class="card m-2 min-h-[6.5rem] h-full"
    >
      <template #end>
        <Button
          v-if="createOptions?.enable"
          type="button"
          icon="pi pi-plus"
          @click="createFormDialog()"
          outlined
          :label="$t('added')"
        />
      </template>
      <template v-if="actions?.modelActions" #start>
        <Button
          v-for="(item, index) in actions?.modelActions"
          type="button"
          class="mx-1 max-sm:my-1"
          :icon="item.icon"
          @click="
            item.run
              ? item.run(selectedTable ? selectedValue : data?.items, appInstance)
              : undefined
          "
          aria-haspopup="true"
          outlined
          :label="item?.label ? $t(item?.label) : ''"
          :aria-controls="`overlay_menu-${index}`"
          :key="`btn-menu-${index}`"
        />
      </template>
    </Toolbar>
    <div class="card mx-2">
      <div class="flex flex-col z-50">
        <cin-table
          :columns="columns"
          :text-overflow="TextOverflowEnum.ellipsis"
          paginator
          enableFilters
          :enableActions="true"
          enableGlobalSearch
          enableSort
          :exportable="exportable"
          :colorHandler="colorHandler"
          :load-data="loadData"
          :key="tableKey"
          selectionMode="multiple"
          :multipleSelect="selectedTable ?? false"
          @update:selected-value="
            (data: any) => {
              selectedValue = data;
            }
          "
        >
          <template #actionHeader> </template>

          <template #actions="{ data: rowData, index: rowIndex }">
            <cin-table-actions
              :data="rowData"
              :index="rowIndex"
              context-menu
              :enableActions="{
              actionOptions: {
                flatRowAction: actionOptions?.flatRowAction,
                showActions: actionOptions?.showActions,
              },
              updateOptions: { enable: updateOptions?.enable },
              viewPageOptions: { enable: viewPageOptions?.enable },
              createOptions: { enable: createOptions?.enable },
              deleteOptions: { enable: deleteOptions?.enable! },
            }"
            />
          </template>
        </cin-table>
      </div>
    </div>
    <!-- 
    <CinForm
      :structure="structure"
      :controller="formController"
      :actions="[]"
      :formState="CrudActionsEnum.Create"
    /> -->
  </pageLayout>
</template>

<script setup lang="ts">
import CinTable from "../components/cinTable/CinTable.vue";
import { ref, inject, toRaw, defineAsyncComponent, getCurrentInstance } from "vue";
import { useModelStore } from "../store/model.store";
import CinTableActions from "../components/cinTable/CinTableActions.vue";
import { IPropsIndexPage } from "../interface";
import {
  Component,
  CrudActionsEnum,
  getCinMetaData,
  Pagination,
  PaginationOptions,
} from "cints-core";
import _ from "lodash";
import { provide, unref } from "vue";
import { TextOverflowEnum } from "../enums/TextOverflow.enum";
import { groupFieldsByTab } from "../utils/dynamicModel.utils";
import { Button, Toolbar, useDialog, useToast } from "primevue";
import { useI18n } from "vue-i18n";
// import CinForm from "../components/cinForm/CinForm.vue";
const CinForm = defineAsyncComponent(() => import("../components/cinForm/CinForm.vue"));
import { FormController } from "../controller";
import { deleteDraft, useSetValidationForm } from "../composables";

const appInstance = getCurrentInstance();
const modelStore = useModelStore();
const pageLayout = inject("pageLayout") ?? "div";
const props = defineProps<IPropsIndexPage>();
modelStore.setModel(props.model);

const structure = getCinMetaData(props.model);
provide("structure", structure);

const {
  actions,
  dataRepository,
  export: exportable,
  actionOptions,
  selectedTable,
  createOptions,
  viewPageOptions,
  deleteOptions,
  updateOptions,
  colorHandler,
  fields,
  modelName,
} = structure;
const customComponent = createOptions.customComponent;
const selectedValue = ref();
const data = ref();
const fieldsGroup = groupFieldsByTab(fields, CrudActionsEnum.Index, data.value);
const dialog = useDialog();
const { t } = useI18n();
const columns =
  fieldsGroup
    ?.find((data) => data.label === "main")
    ?.sections.find((item) => item?.label === "main")?.fields ?? [];

async function loadData(options: PaginationOptions): Promise<Pagination<Record<string, unknown>>> {
  if (!dataRepository) throw new Error("DataRepository in undefined");
  return await dataRepository?.findPaginate(options as Record<string, unknown>);
}
const tableKey = ref("");

const formProps = customComponent
  ? customComponent.props
  : {
      model: props.model,
    };

const toast = useToast();

async function submit(entity: unknown) {
  const formData = unref(entity);
  const data = await dataRepository!.create({ entity: toRaw(formData) });
  toast.add({ severity: "success", summary: "اضافه شد", life: 3000 });
  deleteDraft(`${CrudActionsEnum.Create} ${modelName ?? ""}`);
  tableKey.value = `key-${Math.random()}`;
  return data;
}

const { createFormSchema, setValidationSchema } = useSetValidationForm(fields);
setValidationSchema();

const formController = new FormController<Record<string, unknown>>({
  submit,
  schema: createFormSchema.value!,
});

function createFormDialog() {
  dialog.open((customComponent?.component as Component) ?? CinForm, {
    props: {
      // custom props
      ...formProps,
      // @ts-ignore
      controller: formController,
      actions: formController.submit
        ? [
            {
              label: "submit",
              run: () => formController.submit(),
              class:
                "!w-[5.5rem] !h-10 !bg-[var(--p-primary-color)] border-[var(--p-primary-color)] text-white",
            },
          ]
        : undefined,
      structure,
      formState: CrudActionsEnum.Create,

      // dialog props

      modal: true,
      header: `${t("Create")} ${t(modelName ?? "")}`,
      pt: {
        header: "custom-dialog-header",
        title: "text-[var(--p-text-color)]",
        root: "custom-dialog-root ",
        content: [
          "bg-[var(--p-surface-card)]",
          createOptions.fullScreen ? "customSizeContentFullScreen" : "customSizeContent",
        ],
      },
      fullScreen: createOptions.fullScreen,
    },
  });
}
</script>

<style>
.custom-dialog-header {
  direction: rtl !important;
  padding: 10px !important;
  background: var(--p-surface-card) !important;
}

.custom-dialog-root {
  border-radius: 0px !important;
  padding: 0px !important;
  background: var(--p-surface-card) !important;
}

.customSizeContentFullScreen {
  height: 80vh !important;
  width: 95vw !important;
  overflow-y: hidden !important;
  padding: unset !important;
}

.customSizeContent {
  padding: unset !important;
  height: 52rem !important;
  width: 46rem !important;
}
</style>
