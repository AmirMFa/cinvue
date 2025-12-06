import { CinCrudModelMetadata, CinModel, CrudActionsEnum } from "cints-core";
import { FormController } from "../controller/formController";
import { FromActionsType } from "../types";

export interface IPropsCinForm<T extends Record<string, unknown>> {
  actions?: Array<FromActionsType>;
  structure?: CinCrudModelMetadata;
  controller?: FormController<T>;
  formKey?: string;
  formState?: CrudActionsEnum.Create | CrudActionsEnum.Update;
  initData?: Record<string, unknown>;
  model?: CinModel;
  fullScreen?: boolean;
  label?: string;
}

export interface FormErrorInterface {
  fields: [
    {
      property: string;
      errors: string[];
    },
  ];
}
