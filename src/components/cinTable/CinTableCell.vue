<template>
  <div v-if="field.isArray && val" class="flex justify-center">
    <div v-for="(item, index) in val" :key="`cell-item-${index}`" class="mx-1">
      <component
        :is="component"
        dir="rtl"
        :key="`toast-${field.name}-${index}`"
        v-bind="binds[index] ?? {}"
      >
        <span class="flex justify-center" @click.stop="copyCellValue(field.type)">
          <Badge
            class="my-1"
            :value="field.translate?.enable && item ? $t(item) : item"
            severity="contrast"
          ></Badge>
        </span>
      </component>
    </div>
  </div>
  <template
    v-else-if="field.type == CinFieldType.Object && !(field as CinObjectFieldMetadata).tableMode"
  >
    <Button
      class="w-full min-w-40"
      type="button"
      aria-haspopup="true"
      text
      :label="field.translate?.enable && val ? $t(val) : val"
      :aria-controls="`overlay_menu-${index}`"
      :key="`btn-menu-${index}`"
    />
  </template>
  <component
    v-else
    :is="component"
    dir="rtl"
    :key="`toast-${field.name}-${index}`"
    v-bind="binds[0] ?? {}"
  >
    <div
      v-if="field.type == CinFieldType.Relation && val"
      class="flex justify-center w-auto"
      @click.stop="copyCellValue(field.type)"
    >
      <Badge class="my-1 w-auto" :value="val" severity="contrast" />
    </div>
    <div v-else-if="field.type == CinFieldType.Boolean">
      <div class="flex justify-center align-items-center">
        <i
          class="pi"
          :class="{
            'pi-check-circle text-green-500 ': val,
            'pi-times-circle text-red-500': !val,
          }"
        ></i>
      </div>
    </div>

    <div
      class="flex justify-center items-center"
      v-else-if="field.type == CinFieldType.LongText && isHtmlValue"
    >
      <div v-if="textOverflow == TextOverflowEnum.ellipsis">
        <span
          v-if="showFullText == true"
          :key="`key-${showFullText}`!"
          class="m-0 max-w-screen-lg [&_p]:whitespace-pre-wrap"
          v-html="val"
        ></span>
        <span
          v-else
          :key="`key-${showFullText}-short`"
          class="m-0 max-w-screen-md [&_p]:whitespace-pre-wrap"
          v-html="shortTextValue"
        ></span>
        <Button class="mx-1" link label="..." @click="() => (showFullText = !showFullText)" />
      </div>
      <div v-else>
        <span
          :key="`key-${showFullText}`!"
          class="m-0 max-w-screen-md [&_p]:whitespace-pre-wrap"
          v-html="val"
        >
        </span>
      </div>
    </div>

    <div v-else-if="field.type == CinFieldType.Json && val" class="w-full h-screen">
      <CinJsonViewer
        :key="`json-${field.name}`"
        :name="field.name"
        :modelValue="val"
        :read-only="true"
        height="100%"
        :main-menu-bar="false"
        :label="field.label"
        :field="field"
        :prettify="false"
      />
    </div>

    <div v-else-if="field.type == CinFieldType.LongText && isMarkdownValue" v-html="val"></div>

    <div v-else class="flex justify-center" @click.stop="copyCellValue(field.type)">
      {{ val && field.translate?.enable ? $t(val) : val }}
    </div>
  </component>
</template>

<script setup lang="ts">
import {
  CinEditorParser,
  CinFieldType,
  CinObjectFieldMetadata,
  getCinMetaData,
} from "cints-core";
import { ref } from "vue";
import { useToast } from "primevue";
import { _RouterLinkI, RouterLink } from "vue-router";
import { IPropsTableCell } from "../../interface";
import { isDateField, isLongTextField, isObjectField, isRelationField } from "../../utils";
import { watch } from "vue";
import moment from "moment-jalaali";
import { onMounted } from "vue";
import Button from "primevue/button";
import _ from "lodash";
import MarkdownIt from "markdown-it";
import { TextOverflowEnum } from "../../enums/TextOverflow.enum";
import CinJsonViewer from "../CniJsonView/CinJsonViewer.vue";
import { toRaw } from "vue";
import { getLabel, getModel } from "../../utils/dynamicModel.utils";
import { Badge } from "primevue";
// import { computed } from "vue";
const clickCounter = ref<number>(0);
const props = withDefaults(defineProps<IPropsTableCell>(), {});

// const structure = inject("structure") as CinCrudModelMetadata;
// const selectedCategories = ref();
const component = ref<string | _RouterLinkI>("div");

const binds = ref<Record<string, unknown>[]>([]);

type FormattedType = Record<string, unknown> | unknown;
const val = ref();
const isHtmlValue = ref(false);
const isMarkdownValue = ref(false);
const shortTextValue = ref("");
const actionValue = ref();
const showFullText = ref(false);
function getFormattedValue(value: FormattedType) {
  switch (props.field.type) {
    case CinFieldType.Date: {
      isDateField(props.field);
      const dateValue = moment(value as string, "YYYY-M-D HH:mm:ss").format(
        props.field.dateOptions,
      );
      return dateValue;
    }
    case CinFieldType.Currency:
      return (value as number).toLocaleString("en-US", { style: "currency", currency: "IRR" });

    case CinFieldType.Enum:
      return (
        (value as Record<string, unknown>)?.key ??
        (value as Record<string, unknown>)?.value ??
        value
      );

    case CinFieldType.Object:
      isObjectField(props.field);
      actionValue.value = value;

      return getLabel(
        value as Record<string, unknown>,
        Object.values(getCinMetaData(props.field.reference).labels),
      );

    case CinFieldType.Relation: {
      isRelationField(props.field);
      return getLabel(
        typeof value !== "object" ? { id: value } : (value as Record<string, unknown>),
        Object.values(getCinMetaData(props.field.reference(props.data)).labels),
      );
    }

    case CinFieldType.custom: {
      return (value as Record<string, unknown>).value;
    }

    case CinFieldType.Json: {
      return toRaw(value) ?? {};
    }

    case CinFieldType.LongText:
      isLongTextField(props.field);
      if (props.field?.textEditorParser == CinEditorParser.HTML) {
        isHtmlValue.value = true;
        if ((value as string).length >= 50) {
          shortTextValue.value = (value as string).slice(0, 50);
        }
      } else if (props.field?.textEditorParser == CinEditorParser.MARKDOWN) {
        isMarkdownValue.value = true;
        const markdown = new MarkdownIt();
        return markdown.render(value as string);
      }
      return value;

    default:
      return value;
  }
}

function createLinkReferenceModel(relationItem: Record<string, unknown>) {
  isRelationField(props.field);
  const name = _.camelCase(getModel(props.field.reference(props.data))?.modelName);
  return { to: { name: `${name}-id`, params: { [`${name}id`]: relationItem.id } } };
}

onMounted(() => {
  watch(
    [props?.field, props.data],
    () => {
      const { field, data } = props;
      const value = data[field?.name];

      if (typeof value != "boolean" && value !== 0 && !value) {
        val.value = "";
        return;
      }

      if (field.type == CinFieldType.Relation) {
        component.value = RouterLink;
      }
      if (field.isArray && value) {
        val.value = Object.values(value).map((item) => {
          if (field.type == CinFieldType.Relation) {
            binds.value.push(createLinkReferenceModel(item));
          }
          return getFormattedValue(item);
        });
      } else {
        if (field.type == CinFieldType.Relation) {
          if (typeof value !== "object") {
            binds.value.push(createLinkReferenceModel({ id: value }));
          } else {
            binds.value.push(createLinkReferenceModel(value as Record<string, unknown>));
          }
          val.value = getFormattedValue(value);
        } else if (field.type == CinFieldType.Json) {
          val.value = getFormattedValue(value);
        } else {
          val.value = getFormattedValue(value);
        }
      }
    },
    { immediate: true },
  );
});

// const createFormatDate = (value: Date) => {

//   return targetValue;
// };

const toast = useToast();
function showCopyMassage() {
  console.log("test test ");

  toast.add({
    severity: "success",
    summary: "کپی شد",
    life: 1000,
    closable: true,
  });
}

function copyCellValue(type: CinFieldType) {
  if (!props.field.copyable || (typeof val.value != "boolean" && val.value != 0 && !val.value))
    return;
  setTimeout(() => {
    clickCounter.value = 0;
  }, 300);
  clickCounter.value++;
  if (clickCounter.value % 2 != 0) return;

  if (type == CinFieldType.Currency) {
    let replaceCurrency = parseFloat(val.value.replace(/[^0-9.-]+/g, ""));
    navigator.clipboard.writeText(String(replaceCurrency));
  } else {
    navigator.clipboard.writeText(val.value);
  }

  showCopyMassage();
}
</script>
