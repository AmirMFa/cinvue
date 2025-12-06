import { set } from "lodash";
import { CinModelIconOptions } from "../interface";
import { CinModel, getCinMetaData, setCinMetaData } from "cints-core";

export function CinModelIcon(options: CinModelIconOptions) {
  return (constructor: CinModel) => {
    const object = getCinMetaData(constructor) ?? {};
    set(object, "icon", options.icon);
    setCinMetaData(object, constructor);
  };
}
