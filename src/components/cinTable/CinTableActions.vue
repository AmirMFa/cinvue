<template>
  <div :key="`menu-wrapper-${index}`">
    <template v-if="enableActions?.actionOptions?.flatRowAction">
      <Button
        v-for="(item, index) in getMenuItems(data)"
        type="button"
        :icon="item.icon"
        :label="item.label ? $t(item.label) : ''"
        @click="item.command?.($event as any)"
        aria-haspopup="true"
        outlined
        :aria-controls="`overlay_menu-${index}`"
        class="mx-1 max-sm:my-1"
        :key="`btn-menu-${index}`"
      />
    </template>

    <template v-else>
      <Button
        type="button"
        icon="pi pi-ellipsis-v"
        @click="(e: unknown) => menuRef.toggle(e)"
        aria-haspopup="true"
        text
        :aria-controls="`overlay_menu-${index}`"
        :key="`btn-menu-${index}`"
      />
      <Menu
        :key="`menu-${index}`"
        ref="menuRef"
        :id="`overlay_menu`"
        :model="getMenuItems(data)"
        :popup="true"
      />
    </template>
  </div>

  <!-- <ContextMenu v-if="contextMenu" ref="contextMenuRef" :model="getMenuItems(data!)" id="overlay_menu" /> -->
</template>

<script setup lang="ts">
import { IPropsCinTableActions } from "../../interface/cin-table.interface";
import { CinActionInterface, CinCrudModelMetadata, CrudActionsEnum } from "cints-core";
import { CinCustomComponentInterface } from "cints-core";
import { useI18n } from "vue-i18n";
import { inject, ref, getCurrentInstance, Component, unref } from "vue";
import { useCopy } from "../../composables/useCopy";
import { Button, Menu, useDialog, useToast } from "primevue";
import { MenuItem } from "primevue/menuitem";
import { useRouter } from "vue-router";
import _ from "lodash";
import { FormController } from "../../controller";
import { useSetValidationForm } from "../../composables";
import CinForm from "../cinForm/CinForm.vue";
import CinConfirmComponent from "../common/CinConfirmComponent.vue";
// import { filterExposeValue } from "../../utils";

const appInstance = getCurrentInstance();
const structure = inject("structure") as CinCrudModelMetadata;
const { actions, copyable, modelName, fields, updateOptions, deleteOptions, dataRepository } =
  structure;

const props = withDefaults(defineProps<IPropsCinTableActions>(), {});

const { t } = useI18n();

const menuRef = ref();
const router = useRouter();

function getMenuItems(data: Record<string, unknown>): MenuItem[] {
  const items: MenuItem[] = [];

  function pushActionIfEnabled(
    action:
      | {
          enable: boolean;
          customComponent?: CinCustomComponentInterface | undefined;
        }
      | undefined,
    object: Record<string, unknown>,
  ) {
    if (action?.enable) {
      items.push(object);
    }
  }

  // pushActionIfEnabled(props.enableActions.updateOptions, );
  pushActionIfEnabled(props.enableActions.viewPageOptions, {
    icon: "pi pi-eye",
    name: "view",
    label: t("View"),
    command: () => {
      if (!data || !router) return;
      router.push({
        name: `${_.camelCase(modelName)}-id`,
        params: {
          // id: data?.id as number | string,
          [`${_.camelCase(modelName)}id`]: data.id as string | number,
        },
      });
    },
  });

  // pushActionIfEnabled(props.enableActions.deleteOptions, getDeleteAction);
  if (copyable) {
    const { copy } = useCopy(data);
    items.push({
      label: `${t("copy")}`,
      icon: "pi pi-clone",
      command: copy,
    });
  }

  if (updateOptions.enable) {
    items.push({
      label: `${t("update")}`,
      icon: "pi pi-pencil",
      command: updateFormDialog,
    });
  }

  if (deleteOptions?.enable) {
    items.push({
      label: `${t("delete")}`,
      icon: "pi pi-trash",
      command: deleteFromDialog,
    });
  }

  actions?.rowActions?.forEach((action: CinActionInterface) => {
    const { label, icon, run } = action;
    const command = run ? () => run(data, appInstance) : undefined;
    items.push({
      label: t(label!),
      icon,
      command,
    });
  });

  return items;
}

const dialog = useDialog();
const formProps = updateOptions.customComponent
  ? {
      ...updateOptions.customComponent?.props,
      fields,
    }
  : {
      formState: CrudActionsEnum.Update,
      // model: props.model,
    };

const { setValidationSchema, updateFormSchema } = useSetValidationForm(fields);
setValidationSchema();
const toast = useToast();

async function updateSubmit(entity: Record<string, unknown>) {
  // const formData = filterExposeValue(unref(entity), Object.values(fields), CrudActionsEnum.Update);

  await dataRepository?.update({
    entity: unref(entity),
    id: unref(entity).id as string | number,
  });
  toast.add({ severity: "success", summary: "اضافه شد", life: 3000 });
}
const formController = new FormController<Record<string, unknown>>({
  submit: updateSubmit,
  schema: updateFormSchema.value!,
});

async function updateFormDialog() {
  const data: Record<string, unknown> = updateOptions.getValue
    ? await dataRepository?.findById({ id: props.data.id as string | number })
    : props.data;

  dialog.open((updateOptions.customComponent?.component as Component) ?? CinForm, {
    props: {
      // custom props
      ...formProps,
      //@ts-ignore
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

      // dialog props

      modal: true,
      header: `${t("Create")} ${t(modelName ?? "")}`,
      pt: {
        header: "custom-dialog-header",
        title: "text-[var(--p-text-color)]",
        root: "custom-dialog-root",
        content: [
          "bg-[var(--p-surface-card)] ",
          updateOptions.fullScreen ? "customSizeContentFullScreen" : "customSizeContent",
        ],
      },
      fullScreen: updateOptions.fullScreen,
    },
    data,
  });
}

function deleteFromDialog() {
  dialog.open(CinConfirmComponent, {});
}
</script>
