<template>
  <div
    class="flex flex-col justify-between mt-0 pt-0 !backdrop-blur-lg bg-card h-full w-full overflow-x-hidden"
  >
    <div dir="rtl" class="relative flex flex-col h-full w-full overflow-y-auto custom.scroll">
      <Tabs value="main" class="w-full h-full">
        <TabList v-if="getGroupFieldsByTab.length > 1">
          <Tab
            v-for="(item, index) in getGroupFieldsByTab"
            :key="`TabList-${index}`"
            :value="item.label"
            >{{ $t(item.label) }}
          </Tab>
        </TabList>

        <TabPanels class="w-full h-full" dir="ltr">
          <TabPanel
            v-for="(item, index) in getGroupFieldsByTab"
            :value="item.label"
            :key="`tabPanel${index}`"
            dir="rtl"
            class="h-full w-full"
          >
            <div
              v-for="(section, index) in item.sections"
              :key="`form-field-wrapper-${index}`"
              class="flex flex-col w-full"
            >
              <div
                v-if="item.sections.length > 1 && section.label != 'main'"
                class="flex items-center w-full mt-2"
              >
                <span class="text-lg">{{ $t(section.label) }}</span>
                <div
                  style="
                    background: var(--p-text-color);
                    height: 0.01rem;
                    width: 100%;
                    margin-right: 0.5rem;
                  "
                ></div>
              </div>
              <div
                class="grid grid-cols-2 gap-4 place-items-start w-full"
                :class="{ 'grid-cols-3': dialogProps.fullScreen }"
              >
                <div
                  class="mt-[0.5rem] !w-full"
                  v-for="(field, index) in section.fields"
                  :key="`key-${index}`"
                  :class="{
                    'col-span-2':
                      field.type == CinFieldType.Json ||
                      field.type == CinFieldType.LongText ||
                      field.type == CinFieldType.custom ||
                      (field.customComponentField?.component && field.type == CinFieldType.File) ||
                      field.type == CinFieldType.Object,
                    '!m-0 !p-0 z-10 !max-h-80': field.type == CinFieldType.Object,
                  }"
                >
                  <!-- <Field :name="field.name" class="w-full h-full" validate-on-input> -->
                  <cin-dynamic-input
                    :key="`key-${field.name}-${index}`"
                    :field="(field as CinFieldMetadata)"
                    :form-model-value="values"
                    class="h-full w-full"
                  ></cin-dynamic-input>
                  <!-- </Field> -->
                </div>
              </div>
            </div>
          </TabPanel>
        </TabPanels>
      </Tabs>
    </div>
    <div class="w-full flex bg-[var(--p-surface-card)] h-12" v-if="dialogProps.actions" dir="ltr">
      <Button
        class="w-full m-1"
        v-for="(action, index) in getActions()"
        :key="`key-${index}-${dialogProps.label}`"
        :label="$t(action?.label ?? '')"
        :icon="action?.icon"
        :size="action?.size"
        :severity="action?.severity"
        :outlined="action?.outlined"
        :class="action?.class"
        @click="action.run()"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { useForm } from "vee-validate";
import { onMounted, ref, watch, Ref, provide, defineAsyncComponent } from "vue";
import {
  CinCrudModelMetadata,
  CinFieldMetadata,
  CinFieldType,
  CrudActionsEnum,
} from "cints-core";
import { IPropsCinForm } from "../../interface";
import { BadRequest } from "../../utils";
import {
  Button,
  DialogProps,
  Tab,
  TabList,
  TabPanel,
  TabPanels,
  Tabs,
  TabViewPassThroughOptionType,
} from "primevue";
import { useDraft } from "../../composables/useDraft";
import { inject } from "vue";
import { groupFieldsByTab } from "../../utils/dynamicModel.utils";
import { useFormController } from "../../composables/useFormController";
import { useCopy } from "../../composables/useCopy";
import { FromActionsType } from "../../types";
const CinDynamicInput = defineAsyncComponent(() => import("../common/CinDynamicInput.vue"));
import { DynamicDialogInstance } from "primevue/dynamicdialogoptions";

const component = ref<string | TabViewPassThroughOptionType>("div");
const dialogRef = inject("dialogRef") as Ref<DynamicDialogInstance>;
const closeDialog = ref(false);

const props = defineProps<IPropsCinForm<Record<string, unknown>>>();
// @ts-ignore
const dialogProps:
  | (IPropsCinForm<Record<string, unknown>> & (DialogProps | undefined))
  | IPropsCinForm<Record<string, unknown>> = dialogRef ? dialogRef.value.options.props : props;

const { fields, modelName, copyable } = dialogProps.structure as CinCrudModelMetadata;
provide("structure", dialogProps.structure);

const dialogData = dialogRef ? dialogRef.value.options.data : props.initData;

const { setFieldError, values, setValues, validate } = useForm({
  validationSchema: dialogProps.controller?.schema,
});
const { copy, paste } = useCopy<Record<string, unknown>>(values, { setValue: setValues });

if (dialogProps.controller) {
  useFormController({
    controller: dialogProps.controller,
    form: values,
    closeDialog,
    // @ts-ignore
    errorHandler: (error: Error | BadRequest) => {
      if (error instanceof BadRequest) {
        error.data.map((item) => {
          setFieldError(item.property as string, item.errors as string[]);
        });
      } else {
        validate(values);
      }
    },
  });
}

if (dialogProps.formState === CrudActionsEnum.Create) {
  useDraft(values, `${dialogProps.formState} ${modelName}`, {
    cacheTTL: 3600000,
    setValue: setValues,
  });
}

const getGroupFieldsByTab = ref(
  groupFieldsByTab(
    fields,
    dialogProps.formState == CrudActionsEnum.Update
      ? CrudActionsEnum.Update
      : CrudActionsEnum.Create,
    values,
  ),
);

if (getGroupFieldsByTab.value.length > 1) {
  component.value = Tabs;
}

watch(values, () => {
  getGroupFieldsByTab.value = groupFieldsByTab(
    fields,
    dialogProps.formState == CrudActionsEnum.Update
      ? CrudActionsEnum.Update
      : CrudActionsEnum.Create,
    values,
  );
  if (getGroupFieldsByTab.value.length > 1) {
    component.value = Tabs;
  }

  // const discriminatorKey = ref("")
  // Object.values(fields).forEach((item) => {
  //   if (item.type == CinFieldType.Relation) {
  //     isRelationField(item);
  //     discriminatorKey.value = item.discriminatorKey as string;
  //     if (field.name == item.discriminatorKey) {
  //       keyForm.value = `key-${field.name}-${e}`;
  //     }
  //   }
  // });

  
});

function getActions(): Array<FromActionsType> | undefined {
  const actions: Array<FromActionsType> = [];
  if (dialogProps.actions) {
    actions.push(...dialogProps.actions);
  }
  if (copyable) {
    actions.push(
      {
        severity: "contrast",
        outlined: true,
        icon: "pi pi-clone",
        run: copy,
        class: "w-8 h-8 mx-1",
      },
      {
        severity: "contrast",
        outlined: true,
        icon: "pi pi-clipboard",
        run: paste,
        class: "w-8 h-8 mx-1",
      },
    );
  }

  return actions;
}
onMounted(() => {
  if (dialogData) {
    setValues(dialogData);
  }
});

watch(closeDialog, () => {
  if (closeDialog.value && dialogRef) dialogRef.value.close(dialogData);
});
</script>

<style scoped lang="postcss">
:deep(.vpd-wrapper.vpd-dir-rtl.vpd-no-footer) {
  background: transparent !important;
}
</style>
