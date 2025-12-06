import { CinFieldMetadata, CinModel, Pagination } from "cints-core";
import { defineStore, StoreDefinition } from "pinia";



type ModelStoreState = {
  model?: CinModel;
  dataModel: Pagination<Record<string,unknown>> | CinFieldMetadata[];
};

const defaultState: () => ModelStoreState = () => ({
  model: undefined,
  dataModel: [],
});
export const useModelStore: StoreDefinition = defineStore<string, ModelStoreState>("useModelStore", {

  state: defaultState,

  getters: {

    getModel(state): CinModel | undefined {
      return state.model;
    },

    getModelData(state): unknown {
      return state.dataModel;
    },
  },

  actions: {
    setModel(model: CinModel) {
      this.model = model;
    },
    setModelData(data: CinFieldMetadata[]) {
      this.dataModel = data;
    },
    clearStore() {
      this.model = undefined;
    },
  },
});
