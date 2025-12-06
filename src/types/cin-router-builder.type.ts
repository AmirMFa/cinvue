import { RouteRecordRaw } from "vue-router";
import { CinRouterGroup } from "../interface";
import { CinModel } from "cints-core";

export type RouterBuilderItem = CinModel | RouteRecordRaw | CinRouterGroup | (() => void);
