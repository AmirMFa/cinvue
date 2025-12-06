<template>
  <default-layout>
    <div class="text-red-700 text-9xl flex justify-center">{{ testProps }}</div>
  </default-layout>
</template>

<script setup lang="ts">
import { computed } from "vue";
import { defaultLayout } from "cinvue";
interface IProps {
  test: string;
}

const props = withDefaults(defineProps<IProps>(), {
  tets: "test",
});

const testProps = computed(() => props.test);

//console.log("props.test32145678", testProps.value);
</script>
