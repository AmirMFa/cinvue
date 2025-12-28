# CinVue Documentation

Metadata-driven Vue 3 admin UI components built on top of PrimeVue. CinVue consumes `cints-core` models and renders complete CRUD flows (table, form, view) without hand-writing page logic.

## What it delivers

- Dynamic tables and forms generated from `CinCrudModelMetadata` (search, filter, sort, pagination, validation, row/model actions).
- Ready-made pages (`CinIndexPage`, `CinViewPage`) and helpers like `CinRouterBuilder` to auto-wire Vue Router routes from your models.
- `CinVuePlugin` installs Pinia, PrimeVue (Aura preset by default), Vue I18n, dialogs/toasts, Vue Final Modal, and Froala assets so the components work out of the box.
- Customization hooks for layouts, custom components per model/field, and translation overrides.

## Install

```bash
npm install cinvue cints-core primevue primeicons primeflex pinia vue-router vue-i18n yup @primeuix/themes
```

Also include the library styles once in your app entry:

```ts
import "cinvue/dist/index.css";
import "primeicons/primeicons.css";
```

## Quick start (CRUD admin from metadata)

Define your model with `cints-core` decorators:

```ts
import "reflect-metadata";
import {
  CinCrudModel,
  CinModel,
  CinId,
  CinText,
  CinSearchable,
  CinValidation,
  CrudActionsEnum,
} from "cints-core";
import { userRepository } from "./repositories/userRepository"; // implements CrudDataRepository

@CinCrudModel({ path: "users", dataRepository: userRepository })
export class User extends CinModel {
  @CinId() id!: number;
 
 @CinText()
  @CinSearchable()
  name!: string;
 
 @CinValidation({ [CrudActionsEnum.Create]: userCreateSchema })
  @CinText()
  email!: string;
}
```

Bootstrap Vue and let CinVue render the CRUD UI:

```ts
import { createApp } from "vue";
import PrimeVue from "primevue/config";
import { createRouter, createWebHistory } from "vue-router";
import { CinVuePlugin, CinRouterBuilder } from "cinvue";
import App from "./App.vue";
import DefaultLayout from "./layouts/DefaultLayout.vue";

const router = createRouter({
  history: createWebHistory(),
  routes: CinRouterBuilder({ routesItem: [User] }), // index + view routes from metadata
});

createApp(App)
  .use(CinVuePlugin, {
    primeVue: PrimeVue,
    appRouter: router,
    pageLayout: DefaultLayout, // provided to pages/components
    translateMessages: { fa: {}, en: {} }, // optional overrides
  })
  .mount("#app");
```

`CinIndexPage` will render a table backed by `userRepository.findPaginate`, row/model actions, and creation dialogs. `CinViewPage` shows details and actions. You can also use `CinForm` or `CinTable` directly in custom pages.

## Common use cases

- Generate an internal CRUD admin panel from model metadata with almost no page-specific code.
- Keep UI consistent across entities: field renderers (text, number, enum, relation, file, object, JSON, editor, date), validation via Yup, copy/export, and row coloring are all described on the model.
- Compose nested resources: `CinRouterBuilder` handles children configured on a `CinModel`, creating nested routes and passing parent metadata to child pages.

See `docs/codebase-overview.md` for a deeper breakdown of components, composables, and utilities. The `example` directory demonstrates end-to-end usage.

# CinVue Codebase Overview

CinVue is a Vue 3 + TypeScript component library built on top of PrimeVue and `cints-core`. It ships metadata-driven CRUD pages (table, form, view), dynamic inputs, and supporting composables/stores so apps can render admin-style UIs from model definitions.

## Build and Entry Points

- Vite library build; `npm run build` emits `dist/index.js`, `dist/index.css`, and type declarations used by `package.json` exports.
- `src/index.ts` wires the public surface, re-exporting components, composables, interfaces, enums, helpers, layouts, store, types, and utilities.
- `CinVuePlugin` (`src/plugins/CinVuePlugin.ts`) installs Pinia, PrimeVue (Aura preset by default), Vue I18n (merging optional custom messages), Vue Final Modal, PrimeVue dialog/toast/confirmation services, Froala assets, and an optional file-data provider. It also provides the configured `pageLayout` and router to the app.

## Directory Guide

- `src/components`: UI building blocks.
  - `cinForm/CinForm.vue`: Dynamic form built from `CinCrudModelMetadata`; groups fields into tabs/sections, renders actions bar, and relies on `CinDynamicInput` for type-specific rendering.
  - `common/CinDynamicInput.vue`: Chooses inputs by `CinFieldType` (text/number/currency/password/masked phone/date/enum/relation/file/object/json/editor/etc.), passing through field metadata and emitting `v-model` updates.
  - `cinTable/CinTable.vue`: PrimeVue `DataTable` wrapper with multi-sort, filter menus, pagination, global search, selectable rows, and custom action column; uses `TextOverflowEnum` and `colorHandler` for styling. `CinTableCell.vue` formats cell content, `CinTableActions.vue` renders row actions/context menu.
  - `CinSelect` (model/enum selectors), `CinFileUpload`, `CinMaskField`, `CinNumberField`, `CinPasswordField`, `CinTextField`, `CinFieldCheckbox`, `CinChips`, `cinObject` (object/array fields), and `CniJsonView` (JSON viewers) cover the field types used by dynamic forms/tables.
  - `common/CinCalendar`, `CinDialog`, `CinConfirmComponent`, `CinEditor` provide supporting widgets.
- `src/pages`: Ready-made CRUD pages driven by model metadata.
  - `CinIndexPage.vue`: Lists entities via `CinTable`, hooks into `dataRepository.findPaginate`, exports/imports data, and opens create forms (default `CinForm` or custom component). Supports row actions (view/update/delete) and bulk selection.
  - `CinViewPage.vue`: Displays record details grouped by tabs/sections using the same metadata and exposes model actions.
- `src/composables`: Logic helpers.
  - `usePaginationOptions` syncs PrimeVue DataTable state with Vue Router query params, translates filter/sort/search into `PaginationOptions`, and formats date/relation filters.
  - `useFormController` wraps `FormController` submit to handle dialog closing and validation, while `useSetValidationForm` builds Yup schemas from field metadata.
  - `useDialog`/`useModal` helpers for local modal state, `useDraft` for persisting form drafts, `useJsonView`, `useCopy`, and `CinRouterBuilder` for deriving Vue Router routes from `CinModel` metadata (auto-wiring index/view routes and nested children).
- `src/controller`: `FormController` validates data with Yup (if provided) before delegating to a submit handler.
- `src/utils`: Metadata/format helpers such as `dynamicModel.utils` (group fields, derive labels, filter exposed values), pagination query parsers/builders, Jalali/Miladi `DateHelper`, type assertions for field kinds, foreground-color contrast, and a BadRequest error helper.
- `src/store`: Pinia stores for router items (`router.store.ts`), model metadata/data (`model.store.ts`), and uploaded file data (`fileData.store.ts`).
- `src/layouts`: `defaultLayout.vue` shell with RTL-aware spacing. `src/i18n` bundles minimal `en`/`fa` strings.

## Typical Usage

```ts
import { createApp } from "vue";
import PrimeVue from "primevue/config";
import { CinVuePlugin, CinForm, CinTable, CinRouterBuilder } from "cinvue";
import { router } from "./router";

const app = createApp(App);
app.use(CinVuePlugin, {
  primeVue: PrimeVue,
  appRouter: router,
  translateMessages: { fa: {}, en: {} }, // optional
  pageLayout: /* custom layout component or element tag */,
});
// Use CinForm/CinTable in pages or build routes from CinModel metadata via CinRouterBuilder
app.mount("#app");
```

Refer to `change-log.md` for recent feature additions and fixes (e.g., PrimeVue v4 migration, filter/sort fixes, new calendar range, and editor updates).


# CinVue | Pass imported PrimeVue config. |
| `appRouter` | `Router` | Optional | Injects router for page navigation. |
| `pageLayout` | `HTMLElement | Component` | Optional | Wrapper for page shells; provided as `pageLayout` injection. |
| `theme` | PrimeUIX `Theme` | Optional | Override PrimeVue theme preset. |
| `translateMessages` | `{ fa: Record<string,string>; en: Record<string,string> }` | Optional | Merged with built-in i18n messages. |
| `fileDataProvide` | `(file: unknown) => void` | Optional | File data provider injected into store. |
| `vueFinalModal` | `Vfm` | Optional | Custom Vue Final Modal instance. |

Example:
```ts
createApp(App).use(CinVuePlugin, {
 primeVue: PrimeVue,
 appRouter: router,
 pageLayout: DefaultLayout,
 translateMessages: { fa: {}, en: {} },
});
```

## Routing helper: `CinRouterBuilder`
Builds Vue Router records from models or groups.

```ts
import { CinRouterBuilder } from "cinvue";
import { User, Company } from "./models";

const routes = CinRouterBuilder({
 routesItem: [
   User,
   {
     path: "settings",
     label: "Settings",
     children: [Company], // CinRouterGroup
   },
 ],
});
// yields /users and /users/:userid (plus nested child routes)
```

Options: `{ routesItem: RouterBuilderItem[]; parentModel?: CinModel; basePath?: string }`

## Ready-made pages
Both pages expect a `model: CinModel` (and optional `parentModel`) and read everything from metadata (`dataRepository`, actions, tabs/sections, validation, expose rules).

| Component | Props | Behavior |
| --- | --- | --- |
| `CinIndexPage` | `{ model: CinModel; parentModel?: CinModel }` | Renders table with global search, filters, sort, pagination, row/model actions, export, create dialog (default `CinForm` or custom component from `createOptions`). Uses `dataRepository.findPaginate`. |
| `CinViewPage` | `{ model: CinModel; parentModel?: CinModel }` | Renders read-only view grouped by tabs/sections, exposes model actions. Uses `dataRepository.findById`. |

Drop them in routes:
```ts
const routes = [
 { path: "/users", component: CinIndexPage, props: { model: User } },
 { path: "/users/:userid", component: CinViewPage, props: { model: User } },
];
```

## Core components
- `CinForm`: Dynamic form built from metadata; respects `CinExpose`, `CinValidation`, tabs/sections, custom components, presets, array/object/relation fields, and action buttons (create/update/delete).
- `CinTable`: PrimeVue-based table with multi-sort, per-column filters, pagination, selection, and action column. Accepts `columns` from `groupFieldsByTab` or metadata.
- `CinDynamicInput`: Internal component used by `CinForm` to render the correct input for each `CinFieldType`.
- Input helpers: `CinSelect` (enum/relation), `CinFileUpload`, `CinMaskField`, `CinNumberField`, `CinPasswordField`, `CinTextField`, `CinFieldCheckbox`, `CinChips`, `CniJsonView`, `CinCalendar`, `CinDialog`, `CinEditor`, `CinConfirmComponent`.

### Minimal CinForm usage
```vue
<template>
 <CinForm
   :structure="User.getMetaData()"
   :controller="controller"
   :actions="[]"
   :formState="CrudActionsEnum.Create"
 />
</template>
<script setup lang="ts">
import { CinForm } from "cinvue";
import { CrudActionsEnum } from "cints-core";
import { FormController } from "cinvue";
import { User } from "../models/User";

const controller = new FormController(async (payload) => {
 await User.getMetaData().dataRepository?.create({ entity: payload });
});
</script>
```

### Minimal CinTable usage
```vue
<cin-table
 :columns="columns"
 paginator
 enableFilters
 enableGlobalSearch
 enableSort
 :load-data="(opts) => repo.findPaginate(opts)"
/>
```

## Composables and utilities
- `usePaginationOptions`: Sync PrimeVue DataTable state with router query params; outputs `PaginationOptions` compatible with `CrudDataRepository.findPaginate`.
- `useFormController` and `FormController`: Wrap submit handler with validation (Yup from metadata) and dialog closing.
- `useSetValidationForm`: Build Yup schemas from metadata.
- `useDialog` / `useModal`: Local modal helpers.
- `useDraft`: Persist form drafts.
- `CinRouterBuilder`: Route generation (see above).
- `groupFieldsByTab` (utility): Organize fields into `{ tab -> section -> fields }`.

## Metadata-to-UI mapping
- `fields` Yup schema applied before submit.
- `copyable`, `copyOptions` Row highlighting in tables.
- `actionOptions`, `createOptions`, `updateOptions`, `deleteOptions`, `viewPageOptions`, `indexPageOptions`, `export` `CinRouterBuilder` uses these to create nested routes with parent params.

## Example: full CRUD UI with router and layout
```ts
import { createRouter, createWebHistory } from "vue-router";
import { CinVuePlugin, CinRouterBuilder } from "cinvue";
import PrimeVue from "primevue/config";
import Layout from "./layouts/AppLayout.vue";
import { User, Order } from "./models";

const routes = CinRouterBuilder({ routesItem: [User, Order] });
const router = createRouter({ history: createWebHistory(), routes });

createApp(App)
 .use(CinVuePlugin, {
   primeVue: PrimeVue,
   appRouter: router,
   pageLayout: Layout,
   translateMessages: { fa: {}, en: {} },
 })
 .mount("#app");
```

Result: `/users` and `/users/:userid` index/view pages with create/update/delete dialogs, all driven by `cints-core` metadata and your `dataRepository` implementations.