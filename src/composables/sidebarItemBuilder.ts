import { getCinMetaData } from "cints-core";
import { RouteRecordRaw } from "vue-router";
import { RouterBuilderItem } from "../types";
import { isCinModel, isCinRouterGroup } from "../utils";
import { CinRouterGroup } from "../interface";
import { sidebarType } from "../types/sidebar-item.type";

export function sidebarItemBuilder(options: {
  routesItem: RouterBuilderItem[];
  parentPath?: string;
  basePath?: string;
}): sidebarType[] {
  return options.routesItem.flatMap((item: RouterBuilderItem): sidebarType[] => {
    if (isCinModel(item)) {
      const itemMetaData = getCinMetaData(item);
      let path = `${options.basePath ?? ""}/${itemMetaData.path.toLocaleLowerCase()}`;

      const name = itemMetaData.modelName.toLocaleLowerCase()!;
      if (options.basePath == "/") {
        path = `${itemMetaData.path.toLocaleLowerCase()}`;
      }
      const icon = itemMetaData.icon ?? "";
      return [
        {
          path,
          name,
          model:item,
          label: name,
          icon,
          basePath: options.basePath,
          key: `${name}sidebarId-${Math.random()}`,
        } as sidebarType,
      ];
    } else if (isCinRouterGroup(item)) {
      return [
        {
          path: options.basePath + (item as CinRouterGroup)?.path,
          // name: (item as CinRouterGroup)?.label,
          label: (item as CinRouterGroup)?.label,
          key: `${(item as CinRouterGroup)?.label}sidebarId-${Math.random()}`,
          icon: (item as CinRouterGroup)?.icon,
          basePath: options.basePath as string,
          children: sidebarItemBuilder({
            routesItem: (item as CinRouterGroup).children,
            basePath:
              options.basePath == "/" || ""
                ? (item as CinRouterGroup)?.path
                : `${options.basePath}/${(item as CinRouterGroup)?.path}`,
          }),
        },
      ];
    } else if (!isCinRouterGroup(item) && !isCinModel(item)) {
      (item as RouteRecordRaw)["path"] = `${options.basePath}/${item["path"]}`;
      (item as { basePath: string })["basePath"] = item["basePath"];

      return [item];
    }
    return [];
  });
}
