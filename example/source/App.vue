<template>
    <div>
      <modals-container></modals-container>
      <router-view :key="$route.path"></router-view>
    </div>
</template>

<script setup lang="ts">
import { ModalsContainer } from "vue-final-modal";
</script>
