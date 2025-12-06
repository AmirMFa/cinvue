<template>
  <div class="flex flex-col w-full">
    <div v-for="(value, key) in data" :key="`${key}-${key}`">
      <div
        v-if="showItem(value)"
        class="flex"
        :class="
          getComponentName(value) == 'span' || getComponentName(value) == CinBooleanView
            ? 'items-start'
            : 'flex-col'
        "
      >
        <span
          :class="{
            'text-sm font-bold': level == 1 && getComponentName(value) != 'span',
            'text-xs font-medium': !(level == 1 && getComponentName(value) != 'span'),
          }"
        >
          {{ $t(key.toString().toLocaleLowerCase()) }} :
        </span>
        <component
          :is="getComponentName(value)"
          :jsonData="value"
          :level="level + 1"
          class="ml-1.5"
          :class="{
            'py-1 mt-1':
              getComponentName(value) != 'span' && getComponentName(value) != CinBooleanView,
          }"
        >
          {{ value }}
        </component>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { defineAsyncComponent } from "vue";
import { useJsonView } from "../../composables/useJsonView";
import { IPropsJsonView } from "../../interface/cin-json-view.interface";
const CinBooleanView = defineAsyncComponent(() => import("./CinBooleanView.vue"));

const props = withDefaults(defineProps<IPropsJsonView>(), {
  jsonData: "",
  level: 1,
});
const { data, getComponentName, showItem } = useJsonView(props.jsonData);
</script>

<style lang="scss" scoped></style>
