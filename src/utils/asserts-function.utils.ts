import {
  CinDateFieldMetadata,
  CinEnumFieldMetadata,
  CinFieldMetadata,
  CinFieldType,
  CinFileFieldMetadata,
  CinModel,
  CinRelationFieldMetadata,
  CinTextFieldMetadata,
  CinObjectFieldMetadata,
  getCinMetaData,
} from "cints-core";
import { CinRouterGroup } from "../interface";
import { RouterBuilderItem } from "../types";
import { DataTableFilterMetaData, DataTableOperatorFilterMetaData } from "primevue";

export function isLongTextField(value: CinFieldMetadata): asserts value is CinTextFieldMetadata {
  if (value.type != CinFieldType.LongText) throw new Error("Not a Long Text");
}
export function isFileTypeField(value: CinFieldMetadata): asserts value is CinFileFieldMetadata {
  if (value.type != CinFieldType.File) throw new Error("Not a File");
}
export function isRelationField(
  value: CinFieldMetadata,
): asserts value is CinRelationFieldMetadata {
  if (value.type != CinFieldType.Relation) throw new Error("Not a Relation");
}

export function isObjectField(value: CinFieldMetadata): asserts value is CinObjectFieldMetadata {
  if (value.type != CinFieldType.Object) throw new Error("Not a Relation");
}

export function isEnumField(value: CinFieldMetadata): asserts value is CinEnumFieldMetadata {
  if (value.type != CinFieldType.Enum) throw new Error("Not a Enum");
}
export function isDateField(value: CinFieldMetadata): asserts value is CinDateFieldMetadata {
  if (value.type != CinFieldType.Date) throw new Error("Not a Date");
}

export function isCinRouterGroup(value: RouterBuilderItem): value is CinRouterGroup {
  return (
    Object.keys(value).includes("label") &&
    Object.keys(value).includes("icon") &&
    Object.keys(value).includes("children")
  );
}

export function isCinModel(value: RouterBuilderItem): value is CinModel {
  try {
    return getCinMetaData(value) !== undefined;
  } catch (error) {
    console.error(error);

    return false;
  }
}

export function isDataTableFilterMetaData(
  value: string | DataTableFilterMetaData | DataTableOperatorFilterMetaData,
): value is DataTableFilterMetaData {
  return Object.keys(value).includes("matchMode") && Object.keys(value).includes("value");
}

export function isDataTableOperatorFilterMetaData(
  value: string | DataTableFilterMetaData | DataTableOperatorFilterMetaData,
): value is DataTableOperatorFilterMetaData {
  return Object.keys(value).includes("operator") && Object.keys(value).includes("constraints");
}
