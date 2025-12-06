import { MaybeRef, computed, defineAsyncComponent, unref } from "vue";
const CinJsonView = defineAsyncComponent(() => import("../components/CniJsonView/CinJsonView.vue"));
const CinBooleanView = defineAsyncComponent(() => import("../components/CniJsonView/CinBooleanView.vue"));


export const useJsonView = (jsonData: MaybeRef<unknown>) => {
  const data = computed(() => JSON.parse(JSON.stringify(unref(jsonData)) ?? "{}"));

  const getComponentName = (value: unknown) => {
    if (typeof value == "boolean") return CinBooleanView;
    if (typeof value == "string" || typeof value == "number") return "span";
    if (Array.isArray(value)) return "AppArrayView";
    if (typeof value == "object") return CinJsonView;
  };

  const showItem = (item: unknown) => {
    const isArray = Array.isArray(item);
    if ((item && !isArray) || item == false) return true;
    if (isArray && item.length > 0) return true;

    return false;
  };

  return {
    data,
    getComponentName,
    showItem,
  };
};
