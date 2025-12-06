<template>
  <!-- <ConfirmPopup group="templating"> </ConfirmPopup> -->
  <!-- <Button @click="openConfirm($event)" label="Delete" severity="danger" variant="outlined"></Button> -->
</template>

<script setup lang="ts">
// import { useToast } from "primevue/usetoast";
import { onMounted } from "vue";
// import { useConfirm } from "primevue/useconfirm";
// import ConfirmPopup from "primevue/confirmpopup";

// const toast = useToast();
// // const props = defineProps<IPropsConfirm>();
// const isOpen = ref();

// async function accept() {
//   // eslint-disable-next-line @typescript-eslint/ban-ts-comment
//   // @ts-ignore
//   const data: Record<string, unknown> = await props.target();

//   if (data && data.response && (data.response as Record<string, unknown>).status !== 200) {
//     toast.add({
//       severity: "error",
//       summary: "error",
//       detail: (data.response as Record<string, unknown>).statusText,
//       life: 3000,
//     });
//   } else {
//     toast.add({
//       ...props.accept,
//       life: 3000,
//     });
//   }
//   isOpen.value = false;
// }
// const confirm = useConfirm();
function openConfirm() {
  // confirm.require({
  //   // target: event.currentTarget,
  //   group: "templating",
  //   message: "Do you want to delete this record?",
  //   icon: "pi pi-info-circle",
  //   rejectProps: {
  //     label: "Cancel",
  //     severity: "secondary",
  //     outlined: true,
  //   },
  //   acceptProps: {
  //     label: "Delete",
  //     severity: "danger",
  //   },
  //   accept: () => {
  //     // toast.add({ severity: "info", summary: "Confirmed", detail: "Record deleted", life: 3000 });
  //   },
  //   reject: () => {
  //     // toast.add({
  //     //   severity: "error",
  //     //   summary: "Rejected",
  //     //   detail: "You have rejected",
  //     //   life: 3000,
  //     // });
  //   },
  // });
}

onMounted(() => {
  openConfirm();
});
</script>

<style>
.icon-back-color {
  background-color: var(--p-surface-800) !important;
}
.icon-color {
  color: var(--p-surface-0) !important;
}
</style>
