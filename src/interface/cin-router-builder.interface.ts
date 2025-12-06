import { RouterBuilderItem } from "../types";

export interface CinRouterGroup {
  path: string;
  label: string;
  children: RouterBuilderItem[];
  icon?: string;
}
