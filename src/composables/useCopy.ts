import { useToast } from "primevue";
import { Ref, isRef } from "vue";

export function useCopy<T extends Ref<Record<string, unknown>> | Record<string, unknown>>(
  data: T,
  options?: { setValue: (data: T) => void },
) {
  const toast = useToast();

  function copy() {
    try {
      navigator.clipboard.writeText(JSON.stringify(isRef(data) ? data.value : data));
      toast.add({
        severity: "success",
        summary: "کپی شد",
        life: 1000,
        closable: true,
      });
    } catch {
      toast.add({
        severity: "error",
        summary: "کپی نشد",
        life: 1000,
        closable: true,
      });
    }
  }

  function paste(): void {
    navigator.clipboard
      .readText()
      .then((clipboardData) => {
        options?.setValue(JSON.parse(clipboardData));

        toast.add({
          severity: "success",
          summary: "جایگذاری شد",
          life: 1000,
          closable: true,
        });
      })
      .catch((err) => {
        toast.add({
          severity: "error",
          summary: "جایگذاری نشد",
          life: 1000,
          closable: true,
        });
        console.error("Failed to read text: ", err);
      });
  }

  return { copy, paste };
}
