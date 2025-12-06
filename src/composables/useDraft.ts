import { onMounted, watch, WatchStopHandle } from "vue";

type Draft<T> = {
  savedAt: number;
  formType: string;
  formData: T;
};

type UseDraftOptions<T> = {
  autoSave?: boolean;
  debounce?: number;
  cacheTTL?: number;
  setValue?: (data: T) => void;
};

export function useDraft<T extends Record<string, unknown>>(
  form: T,
  key: string,
  options: UseDraftOptions<T> = {},
) {
  const autoSave = options.autoSave !== false;
  const debounce = options.debounce || 0;
  let timeout: ReturnType<typeof setTimeout>;
  let unwatch: WatchStopHandle | undefined;

  onMounted(() => {
    const saved = localStorage.getItem(key);

    if (saved) {
      try {
        const parsed: Draft<T> = JSON.parse(saved);
        if (
          parsed?.formData &&
          ((options.cacheTTL && Date.now() - parsed.savedAt < options.cacheTTL) ||
            !options?.cacheTTL)
        ) {
          options?.setValue?.(parsed.formData);
          console.info(`[Draft] Loaded: ${key}`);
        } else {
          clearDraft();
        }
      } catch (e) {
        console.error(`[Draft] Failed to parse draft: ${key}`, e);
      }
    }
    if (autoSave) {
      unwatch = watch(
        form,
        (val) => {
          const draft: Draft<Record<string, unknown>> = {
            savedAt: Date.now(),
            formType: key,
            formData: val,
          };
          if (debounce > 0) {
            clearTimeout(timeout);
            timeout = setTimeout(() => {
              localStorage.setItem(key, JSON.stringify(draft));
              console.info(`[Draft] Auto-saved: ${key}`);
            }, debounce);
          } else {
            localStorage.setItem(key, JSON.stringify(draft));
            console.info(`[Draft] Saved: ${key}`);
          }
        },
        { deep: true },
      );
    }
  });

  const clearDraft = () => {
    localStorage.removeItem(key);
    if (unwatch) unwatch();
    console.info(`[Draft] Cleared: ${key}`);
  };

  return {
    clearDraft,
  };
}

export function getAllDrafts<T = unknown>(prefix = "draft_") {
  const drafts: Array<{
    key: string;
    savedAt: number | null;
    formType: string;
    data: T;
  }> = [];

  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i);
    if (key && key.startsWith(prefix)) {
      try {
        const item = localStorage.getItem(key);
        if (item) {
          const parsed: Draft<T> = JSON.parse(item);
          if (parsed?.formData) {
            drafts.push({
              key,
              savedAt: parsed.savedAt || null,
              formType: parsed.formType || key,
              data: parsed.formData,
            });
          }
        }
      } catch (e) {
        console.error(`Failed to parse draft: ${key}`, e);
      }
    }
  }

  return drafts;
}

export function deleteDraft(key: string) {
  localStorage.removeItem(key);
  console.info(`[Draft] Deleted: ${key}`);
}
