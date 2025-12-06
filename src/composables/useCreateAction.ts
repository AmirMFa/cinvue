// TODO remove file

import {
  CinCrudModelMetadata,
  cinCustomComponentRoleEnum,
  CrudActionsEnum,
} from "cints-core";
import { useModal } from "vue-final-modal";
import { Component } from "vue";

export function useCreateAction({
  structure,
  reloadData,
}: {
  structure: CinCrudModelMetadata;
  reloadData: () => unknown;
}) {
  const { createOptions, fields, modelName } = structure;

  const isModal = createOptions?.role == cinCustomComponentRoleEnum.MODAL;

  const baseAttrs = {
    fields: fields,
    modelName: modelName,
    id: `modal-${modelName}-create`,
    formState: CrudActionsEnum.Create,
    showTitle: true,
    translate: true,
    fullScreen: createOptions?.fullScreen,
    showButton: createOptions?.customComponent?.props?.showButton ?? true,
    reloadData,
    customComponent: !isModal ? createOptions?.customComponent : undefined,
  };

  const { open } = useModal({
    component: createOptions?.customComponent?.component as Component,
    attrs: {
      ...baseAttrs,
      ...(createOptions?.customComponent?.props as Record<string, unknown>),
    },
  });

  open();
}
