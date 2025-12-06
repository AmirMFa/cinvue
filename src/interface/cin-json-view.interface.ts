import { CinFieldMetadata } from "cints-core";

export interface IPropsJsonView {
  jsonData: string | boolean | Record<string, unknown>;
  level: number;
}

export interface IPropsJsonViewer {
  height: string;
  mainMenuBar?: boolean;
  readOnly?: boolean;
  presets?: () => { label: string; value: { [key: string]: unknown } }[];
  prettify: boolean;
  translate?: boolean;
  field: CinFieldMetadata;
}
