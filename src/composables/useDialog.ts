import { ref, Ref, Component } from "vue";

interface DialogItem {
  visible: boolean;
  component: Component | null;
  props: Record<string, unknown>;
}

const dialogs: Ref<Record<string, DialogItem>> = ref({});

export function useDialog() {
  function open({
    id,
    component,
    props,
  }: {
    id: string;
    component: Component;
    props?: Record<string, unknown>;
  }) {
    dialogs.value[id] = {
      visible: true,
      component,
      props: props ?? {},
    };
  }

  function close(id: string) {
    if (dialogs.value[id]) {
      dialogs.value[id].visible = false;
    }
  }

  function getDialog(id: string): DialogItem {
    return dialogs.value[id] ?? { visible: false, component: null, props: {} };
  }

  return { dialogs, open, close, getDialog };
}
