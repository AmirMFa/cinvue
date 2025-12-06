import { RouterBuilderItem } from "../types";

export interface sidebar {
  name: string;
  label: string;
  path: string;
  icon?: string;
  children?: RouterBuilderItem[];
}
