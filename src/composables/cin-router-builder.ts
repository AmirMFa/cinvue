import { RouteRecordRaw } from "vue-router";
import indexPage from "../pages/CinIndexPage.vue";
import viewPage from "../pages/CinViewPage.vue";
import { isCinModel, isCinRouterGroup } from "../utils";
import { RouterBuilderItem } from "../types";
import { CinRouterGroup } from "../interface";
import { CinModel, getCinMetaData, isFunction } from "cints-core";
import _ from "lodash";

export function CinRouterBuilder(options: {
  routesItem: RouterBuilderItem[];
  parentModel?: CinModel | typeof isFunction;
  basePath?: string;
}): RouteRecordRaw[] {
  return options.routesItem.flatMap(
    (item: RouterBuilderItem): (RouteRecordRaw & { label?: string; icon?: string })[] => {
      if (isCinModel(item) || isFunction(item)) {
        const isItemFunctionType = isFunction(item) ? true : false;

        const {
          modelName,
          customComponent,
          path: modelPath,
          icon: modelIcon,
          children,
          viewPageOptions,
        } = getCinMetaData(isFunction(item) ? (item as () => CinModel)() : item);

        let name = _.camelCase(modelName);
        if (options.parentModel) {
          const { modelName: parentModelName } = getCinMetaData(options.parentModel);

          name += parentModelName;
        }
        const path = (options.basePath ?? "") + modelPath.toLocaleLowerCase()!;

        const label = name;
        const icon = modelIcon ?? "";

        const props = {
          parentModel: options.parentModel,
          model: isItemFunctionType ? (item as () => CinModel)() : item,
        };

        const indexPageComponent = customComponent?.component ?? indexPage;

        const indexPageProps = {
          ...(customComponent?.props ?? []),
          ...props,
        };
        const indexRoute = {
          path,
          name,
          label,
          icon,
          component: indexPageComponent,
          props: indexPageProps,
        };

        if (viewPageOptions.enable) {
          const viewPageComponent = viewPageOptions?.customComponent?.component ?? viewPage;

          const viewPageProps = {
            ...viewPageOptions?.customComponent?.props,
            ...props,
          };

          return [
            indexRoute,
            {
              path: `${path}/:${name}id`,
              name: `${name}-id`,
              label,
              component: viewPageComponent,
              props: viewPageProps,
            },
            ...(children
              ? CinRouterBuilder({
                  routesItem: children,
                  parentModel: isItemFunctionType ? (item as () => CinModel)() : item,
                  basePath: `${path}/:${name}id/`,
                })
              : []),
          ];
        } else {
          return [indexRoute];
        }
      } else if (isCinRouterGroup(item)) {
        return [
          {
            path: `${options.basePath}${(item as CinRouterGroup)?.path}`,
            name: (item as CinRouterGroup)?.label,
            label: (item as CinRouterGroup)?.label,
            children: CinRouterBuilder({
              routesItem: (item as CinRouterGroup).children,
              // parentModel: item,
              basePath: "",
            }),
          },
        ];
      } else {
        return [item];
      }
    },
  );
}
