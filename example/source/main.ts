import { PermissionModel } from "./models/permission";
import { CommentModel, UserModel } from "./models/index";
import { createApp } from "vue";
import App from "./App.vue";
import { CinVuePlugin, CinRouterBuilder, useRouterStore } from "cinvue";
import "vue-final-modal/style.css";
import { createRouter, createWebHistory } from "vue-router";
import PageNotFound from "./components/PageNotFound.vue";
import login from "./components/login.vue";
import { createPinia } from "pinia";
import messages from "./i18n/index";
import { fileDataProvide } from "./models/file_data_provider";

const app = createApp(App);

const pinia = createPinia();
app.use(pinia);

const routerStore = useRouterStore();

const applicationRoutes = [
  // UserModel,

  {
    label: "test1",
    name: "test1",
    basePath: "",
    icon: "",
    children: [UserModel, CommentModel, PermissionModel],
  },
];

routerStore.setRoutes(applicationRoutes);

const router = createRouter({
  history: createWebHistory(),
  routes: [
    ...CinRouterBuilder({
      routesItem: applicationRoutes,
    }),
    {
      path: "/:catchAll(.*)",
      name: "NotFound",
      component: PageNotFound,
    },
    {
      path: "/login",
      name: "login",
      component: login,
    },
  ],
});


app.use(router);
app.use(CinVuePlugin, {
  appRouter: router,
  translateMessages: messages,
  fileDataProvide,
});

app.mount("#app");
