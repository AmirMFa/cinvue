import { HintedString } from "@primevue/core";

export type PrimevueOperationType =
  | HintedString<
      | "startsWith"
      | "contains"
      | "notContains"
      | "endsWith"
      | "equals"
      | "notEquals"
      | "in"
      | "lt"
      | "lte"
      | "gt"
      | "gte"
      | "between"
      | "dateIs"
      | "dateIsNot"
      | "dateBefore"
      | "dateAfter"
    >
  | undefined;
