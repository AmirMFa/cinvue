import { CinFieldMetadata, CinModel } from "cints-core";
import { DataTableFilterMeta, DataTableSortMeta } from "primevue";

export interface IPropsCinSelectorBase {
  model?: CinModel | (() => void);
  placeholder: string;
  optionLabel?: string;
  optionValue?: string;
  isArray?: boolean;
  translate: boolean;
  field?: CinFieldMetadata;
  name?: string;
  label?: string;
  disabled?: boolean;
}

export interface IPropsCinModelSelector extends IPropsCinSelectorBase {
  requestConfig?: {
    query?: string;
    filter?: DataTableFilterMeta;
    limit?: number;
    sortBy?: DataTableSortMeta[];
  };
  maxSelectedLabels?: number;
  filter?: boolean;
  translate: boolean;
  showClear?: boolean;
  initOptions?: Record<string, unknown>[];
  model?: CinModel;
  modelValue?: Record<string, unknown>;
}

export interface IPropsCinEnumSelector extends IPropsCinSelectorBase {
  enum: Record<string, string | number>;
  modelValue?: string;
}
