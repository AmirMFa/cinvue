<template>
  <div class="card">
    <label v-if="label" dir="rtl" :for="name" class="mx-2">
      {{ translate ? $t(label) : label }}
    </label>
    <FileUpload
      v-bind="$attrs"
      name="demo[]"
      @uploader="(file) => uploadFile(file)"
      :multiple="false"
      :customUpload="true"
    >
      <template #empty>
        <div class="flex items-center justify-center flex-col">
          <i class="pi pi-cloud-upload border-2 border-circle p-5 text-8xl text-400 border-400" />
          <p class="mt-4 mb-0">Drag and drop files to here to upload.</p>
        </div>
      </template>
    </FileUpload>
  </div>

  <div class="h-1">
    <Message v-if="inputErrors?.length" severity="error" size="small" variant="outlined">
      <span v-for="error in inputErrors">
        {{ error }}
      </span>
    </Message>
  </div>
</template>

<script setup lang="ts">
import { Message } from "primevue";
import FileUpload, { FileUploadUploaderEvent } from "primevue/fileupload";
interface IProps {
  run: (data: unknown) => void;
  inputErrors?: string[];
  name: string;
  label: string;
  translate: boolean;
}
// const modalID
const props = defineProps<IProps>();
const formData = new FormData();

function uploadFile(data: FileUploadUploaderEvent | null) {
  if (data) {
    formData.append("file", data.files as File);
    props.run(formData);
  } else {
    console.error("No file provided");
  }
}
</script>

<style scoped lang="postcss">
:deep(.p-fileupload-buttonbar) {
  flex-wrap: nowrap !important;
}
:deep(.p-button.p-fileupload-choose) {
  width: 25% !important;
}
</style>
