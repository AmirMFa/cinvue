import { CinDateStructure, CinFieldMetadata } from "cints-core";

export interface IPropsCalender {
  dateCalendarStructure?: CinDateStructure;
  range: boolean;
  clearable: boolean;
  placeholder: string;
  translate: boolean;
  field?: CinFieldMetadata;
  name?: string;
  label?: string;
  disabled?: boolean;
  modelValue?: string;
}
