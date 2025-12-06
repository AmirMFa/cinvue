import { defineStore, StoreDefinition } from "pinia";

type FileStoreState = {
  files: File[];
};

const defaultState = (): FileStoreState => ({
  files: [],
});

export const useFileDataStore: StoreDefinition = defineStore("useFileDataStore", {
  state: defaultState,
  getters: {
    getFilesDataProvider(state: FileStoreState) {
      return state.files;
    },
  },
  actions: {
    setFilesDataProvider(files: File[]) {
      this.files = files;
    },
  },
});
