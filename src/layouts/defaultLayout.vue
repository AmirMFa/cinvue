<template>
  <slot name="fixed right-0 top-0 transition-all duration-500 ease-in-out ml-4">
    <!-- <sidebarComponent
      dir="rtl"
      class="z-50 fixed top-0 right-0"
      @is-open-sidebar="(isOpenSidebar: boolean) => (isOpen = isOpenSidebar)"
    /> -->
  </slot>
  <div
    dir="rtl"
    :class="[
      'mr-24 mt-40 transition-all duration-500 ease-in-out  !max-md:mr-0 max-md:w-full',
      { '!mr-[19.5rem] mt-40 !max-md:mr-0 max-md:w-full': isOpen },
    ]"
  >
    <slot class="w-full" name="default"> </slot>
  </div>
</template>

<script lang="ts" setup>
import { ref } from "vue";
// import { inject } from "vue";
// const sidebarComponent = inject("sidebarComponent");
const isOpen = ref(true);
</script>
