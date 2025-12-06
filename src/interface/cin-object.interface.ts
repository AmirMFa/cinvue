import { CinModel, CinObjectFieldMetadata, CrudActionsEnum } from "cints-core";

export interface IPropsCinObjectField {
  formState: CrudActionsEnum;
  model: CinModel;
  placeholder: string;
  field: CinObjectFieldMetadata;
  translate: boolean;
}

export interface IPropsCinArrayObjectField {
  field: CinObjectFieldMetadata;
  translate: boolean;
}
