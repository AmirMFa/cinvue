import { CinFieldMetadata } from "cints-core";

export interface IPropsDynamicInput {
  field: CinFieldMetadata;
  placeholderPrefix?: string;
  formModelValue?: Record<string, unknown>;
  initOptions?: Record<string, unknown>[];
  disabled?: boolean;
  modelValue?: unknown;
}
