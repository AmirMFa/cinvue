<template>
  <div class="w-full gap-2 grid grid-cols-4">
    <div v-for="option in options" :key="option">
      <input
        type="radio"
        class="mr-2 h-4 w-4 text-blue-600 border-gray-300 focus:ring-blue-500"
        :id="option"
        :value="option"
        v-model="modelValue"
      />
      <label :for="option">{{ option }}</label>
    </div>
  </div>
</template>

<script lang="ts" setup>
// import { watch } from "vue";
import { ref } from "vue";
import { onMounted } from "vue";

interface IProps {
  items: Record<string, unknown>;
}
defineProps<IProps>();
const modelValue = ref();

const options = {
  testa: "test a",
  testb: "test b",
  testc: "test c",
  testd: "test d",
  teste: "test e",
  testf: "test f",
  testg: "test g",
  testh: "test h",
};

onMounted(() => {
  //console.log("props.items", props.items);
  //console.log(modelValue.value);
});

// watch([modelValue], (val) => {
//   //console.log("val", val);
// });
</script>
