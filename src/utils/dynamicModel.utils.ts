import _, { chain, sortBy } from "lodash";
import {
  CinCrudModelMetadata,
  CinFieldMetadata,
  CinModel,
  CinObjectFieldMetadata,
  CinRelationFieldMetadata,
  CrudActionsEnum,
  LabelOptions,
  getCinMetaData,
  isFunction,
} from "cints-core";
import { groupFieldsByTabType } from "../types/gropFieldsByTabType.type";

export function getModel(reference: CinModel) {
  return isFunction(reference)
    ? (getCinMetaData((reference as () => CinModel)()) as CinCrudModelMetadata)
    : (getCinMetaData(reference) as CinCrudModelMetadata);
}

export function getReferenceLabel(relation: CinModel) {
  return sortBy(getModel(relation)?.labels, ["priority"]);
}

export function getReferenceSearchableField(relation: CinModel) {
  return Object.values(getModel(relation).fields).filter((field) => field.searchable);
}

export function getLabelArray(relation: CinModel) {
  return getReferenceLabel(relation).reduce((result: string[], item: LabelOptions) => {
    if (item?.label) {
      result.push(item.label);
    }

    return result;
  }, []);
}

export function getLabelValue(relationValue: Record<string, unknown>, model: CinModel): string {
  function processField(
    currentModel: CinModel,
    itemLabel: string,
    fieldValueTarget: Record<string, unknown>,
  ): string | undefined {
    const targetModel = (
      getModel(currentModel).fields[itemLabel] as CinRelationFieldMetadata | CinObjectFieldMetadata
    ).reference;
    return getLabelValue(fieldValueTarget, targetModel);
  }

  return (
    getReferenceLabel(model)
      .reduce((result: Array<string | unknown>, item: LabelOptions) => {
        if (item && relationValue && relationValue[item.label]) {
          const fieldValue = relationValue[item.label];

          if (fieldValue instanceof Object) {
            const processedValue = processField(
              model,
              item.label,
              fieldValue as Record<string, unknown>,
            );
            if (processedValue) {
              result.push(processedValue);
            }
          } else {
            result.push(fieldValue);
          }
        }
        return result;
      }, [])
      .join(" , ") || ""
  );
}

export function getLabel(data: Record<string, unknown>, labelKeys: LabelOptions[]) {
  return _.chain(labelKeys)
    .orderBy("priority")
    .map((labelKey) => {
      return _.get(data, labelKey.label);
    })
    .join(" ")
    .value();
}

export function getReferenceModelLabelValue(
  relationValue: Record<string, unknown>,
  relation: CinModel,
): { label: string; value: Record<string, unknown> } {
  return {
    label: getLabelValue(relationValue, relation),
    value: relationValue ?? {},
  };
}

export function groupFieldsByTab(
  fields: Record<string, CinFieldMetadata>,
  exposeType: CrudActionsEnum,
  formValue?: Record<string, unknown>,
  defaultTitleLabel: string = "main",
): groupFieldsByTabType {
  return chain(fields)
    .values()
    .groupBy("tab.label")
    .map((fields, label) => ({
      fields,
      label: label == "undefined" ? defaultTitleLabel! : label,
    }))
    .orderBy("fields[0].tab.priority", "desc")
    .map((tab) => ({
      label: tab.label,
      sections: chain(tab.fields)
        .filter((field) =>
          field.expose[exposeType]?.condition
            ? field.expose[exposeType]?.condition(formValue ?? {})
            : field.expose[exposeType]?.expose ?? false,
        )
        .groupBy("section.label")
        .map((fields, label) => ({
          fields,
          label: label == "undefined" ? defaultTitleLabel : label,
        }))
        .orderBy("fields[0].section.priority", "desc")
        .value(),
    }))
    .value()
    .filter((tab) => tab.sections.length);
}

export function filterExposeValue(
  data: Record<string, unknown>,
  fields: CinFieldMetadata[],
  exposeType: CrudActionsEnum,
) {
  const result: Record<string, unknown> = {};

  fields.forEach((field) => {
    const exposeField = field.expose[exposeType]?.condition
      ? field.expose[exposeType]?.condition(data)
      : field.expose[exposeType]?.expose ?? false;

    if (Object.prototype.hasOwnProperty.call(data, field.name) && exposeField) {
      result[field.name] = data[field.name];
    }
  });

  return result;
}

export function getColumnsSection(section: { label: string; fields: CinFieldMetadata[] }) {
  return section.fields?.filter((field) => field?.expose?.[CrudActionsEnum.View]);
}
