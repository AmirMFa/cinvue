import { CinFieldMetadata } from "cints-core";
import { ref } from "vue";
import * as yup from "yup";

export function useSetValidationForm(fields: Record<string, CinFieldMetadata>) {
  const createFormSchema = ref<yup.Schema | undefined>();
  const updateFormSchema = ref<yup.Schema | undefined>();

  function setValidationSchema() {
    const createFormSchemaObject = {} as Record<string, yup.Schema | unknown>;
    const updateFormSchemaObject = {} as Record<string, yup.Schema | unknown>;

    Object.values(fields).forEach((field) => {
      const validation = field.validation as Record<string, yup.Schema>;
      if (!validation) return;
      let createSchema;
      let updateSchema;
      if (!validation.create && !validation.update) {
        createSchema = field.validation;
        updateSchema = field.validation;
      } else {
        updateSchema = validation.update ?? {};
        createSchema = validation.create ?? {};
      }
      createFormSchemaObject[field.name] = createSchema!;
      updateFormSchemaObject[field.name] = updateSchema!;
    });

    createFormSchema.value = yup.object(createFormSchemaObject as Record<string, yup.Schema>);
    updateFormSchema.value = yup.object(updateFormSchemaObject as Record<string, yup.Schema>);
  }

  return {
    setValidationSchema,
    createFormSchema,
    updateFormSchema,
  };
}
