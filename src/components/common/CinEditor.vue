<template>
  <label v-if="field?.label ?? label" dir="rtl" :for="field?.name ?? name" class="mx-2">
    {{ translate ? $t(field?.label ?? label) : field?.label ?? label }}
  </label>
  <froala v-model:value="value" :config="editorConfig" :key="keyField"></froala>
  <div class="h-1">
    <Message v-if="errors.length > 0" severity="error" size="small" variant="outlined">
      <span v-for="error in errors">
        {{ error }}
      </span>
    </Message>
  </div>
</template>
<script setup lang="ts">
import { CinFieldMetadata } from "cints-core";
import { Message } from "primevue";
import { useField } from "vee-validate";
interface IPropsEditor {
  keyField?: string;
  translate: boolean;
  field?: CinFieldMetadata;
  name?: string;
  label?: string;
}

const props = defineProps<IPropsEditor>();
const { value, errors } = useField(() => (props.field?.name ? props.field.name : props.name ?? ""));

const editorConfig = {
  toolbarButtons: {
    moreText: {
      buttons: [
        "italic",
        "underline",
        "bold",
        "strikeThrough",
        "subscript",
        "superscript",
        "fontFamily",
        "fontSize",
        "textColor",
        "backgroundColor",
        "inlineClass",
        "inlineStyle",
        "clearFormatting",
      ],
    },
    moreParagraph: {
      buttons: ["alignLeft", "alignRight", "formatOLSimple"],
    },
    moreRich: {
      buttons: [
        "insertLink",
        "insertImage",
        "insertVideo",
        "insertTable",
        "emoticons",
        "fontAwesome",
        "specialCharacters",
        "embedly",
        "insertFile",
        "insertHR",
      ],
    },
    moreMisc: {
      buttons: [
        "undo",
        "redo",
        "fullscreen",
        "print",
        "getPDF",
        "spellChecker",
        "selectAll",
        "html",
        "help",
      ],
      align: "right",
      buttonsVisible: 2,
    },
  },
};
</script>
