<template>
  <div class="">
    {{ jsonData }}
  </div>
</template>

<script lang="ts" setup>
import { IPropsJsonView } from "../../interface/cin-json-view.interface";

withDefaults(defineProps<IPropsJsonView>(), {
  jsonData: "",
  level: 1,
});
</script>
