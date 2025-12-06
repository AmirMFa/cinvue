<template>
  <div class="flex flex-col w-full">
    <div v-for="(item, index) in data" :key="`key-${index}`">
      <div v-if="showItem(item)" class="flex items-start">
        <span
          class="text-typo-light"
          :class="
            level == 1 && getComponentName(item) != 'span'
              ? 'text-sm font-bold'
              : 'text-xs font-medium'
          "
        >
          {{ index + 1 }}.</span
        >
        <component class="ml-1" :is="getComponentName(item)" :jsonData="item" :level="level + 1">{{
          item
        }}</component>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { useJsonView } from "../../composables/useJsonView";
import { IPropsJsonView } from "../../interface/cin-json-view.interface";

const props = withDefaults(defineProps<IPropsJsonView>(), {
  jsonData: "",
  level: 1,
});
const { data, getComponentName, showItem } = useJsonView(props.jsonData);
</script>
