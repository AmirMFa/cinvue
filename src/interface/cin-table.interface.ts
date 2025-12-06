import {
  CinFieldMetadata,
  colorHandler,
  CrudModelOption,
  Pagination,
  PaginationOptions,
} from "cints-core";
import { TextOverflowEnum } from "../enums/TextOverflow.enum";

export interface IPropsCinTable<T extends Record<string, unknown>> {
  resizableColumns?: boolean;
  dataKey?: string;
  textOverflow?: TextOverflowEnum;
  exportable?: {
    enable?: boolean;
    path?: string;
  };
  enableActions?: boolean;
  // TODO remove columns
  columns: CinFieldMetadata[];
  multipleSelect?: boolean;
  colorHandler?: colorHandler;
  tableHeight?: string;

  paginator: boolean;
  rowsPerPageOptions?: number[];
  enableFilters?: boolean;
  enableSort?: boolean;
  enableGlobalSearch?: boolean;
  loadData?: (options: PaginationOptions) => Promise<Pagination<T>>;
  selectionMode?: "multiple" | "single";
}

export interface IPropsCinTableActions {
  data: Record<string, unknown>;
  index: number;
  enableActions: Pick<
    CrudModelOption,
    "actionOptions" | "createOptions" | "deleteOptions" | "updateOptions" | "viewPageOptions"
  >;
  contextMenu: boolean;
  targetFun?: () => void;
}

export interface IPropsTableCell {
  data: Record<string, unknown>;
  field: CinFieldMetadata;
  index?: number;
  textOverflow: TextOverflowEnum;
}
