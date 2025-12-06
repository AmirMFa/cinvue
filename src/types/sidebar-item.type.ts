import { CinModel } from "cints-core";
import { RouteRecordRaw } from "vue-router";

export type sidebarType = (RouteRecordRaw & {
  label?: string;
  icon?: string;
  key: string;
  basePath: string;
  model?:CinModel;
});
