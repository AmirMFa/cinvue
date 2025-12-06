<template>
  <Dialog v-model:visible="dialog.visible" modal :style="{ width: '30rem' }">
    <slot v-if="$slots.default" />
    <component
      v-else-if="dialog.component"
      :is="dialog.component"
      v-bind="dialog.props"
    />
  </Dialog>
</template>

<script setup lang="ts">
import Dialog from "primevue/dialog"
import { useDialog } from "../../composables/useDialog";

const props = defineProps<{ modalId: string }>()
const { getDialog } = useDialog()

const dialog = getDialog(props.modalId)
</script>