import { CinFieldMetadata } from "cints-core";

export type groupFieldsByTabType = {
  label: string;
  sections: {
    fields: CinFieldMetadata[];
    label: string;
  }[];
}[];
