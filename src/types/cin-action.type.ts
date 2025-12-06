import { HintedString } from "@primevue/core";

export type FromActionsType = {
  icon?: string;
  label?: string;
  run: () => void;
  severity?: HintedString<"secondary" | "info" | "success" | "warn" | "danger" | "contrast">;
  outlined?: boolean;
  rounded?: boolean;
  size?: HintedString<"small" | "large">;
  class?: string;
};
