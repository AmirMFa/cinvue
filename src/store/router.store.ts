import { defineStore, StoreDefinition } from "pinia";
import { RouterBuilderItem } from "../types";

type routersStoreState = {
  routes: RouterBuilderItem[];
};

const defaultState = (): routersStoreState => ({
  routes: [],
});

export const useRouterStore: StoreDefinition = defineStore("useRouterStore", {
  state: defaultState,
  getters: {
    getRoutes(state: { routes: RouterBuilderItem[] }) {
      return state.routes;
    },
  },
  actions: {
    setRoutes(routes: RouterBuilderItem[]) {
      this.routes = routes;
    },
  },
});