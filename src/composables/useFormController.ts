import { Ref, watch } from "vue";
import { FormController } from "../controller/formController";

export function useFormController<T extends Record<string, unknown>>({
  controller,
  form,
  validateOnSubmit = true,
  closeDialog,
  errorHandler,
}: {
  controller: FormController<T>;
  form: T;
  validateOnSubmit?: boolean;
  errorHandler?: (...args: unknown[]) => void;
  closeDialog?: Ref<boolean>;
}) {
  const orgMethod = controller.submit;
  controller.submit = async () => {
    try {
      await orgMethod.apply(controller);
      if (closeDialog?.value == false) {
        closeDialog.value = true;
      }
    } catch (error) {
      errorHandler?.(error);
    }
  };
  watch(form, () => {
    controller.data = form;
    if (!validateOnSubmit) {
      try {
        controller.schema?.validate(form);
      } catch (error) {
        console.log("error", error);
      }
    }
  });
}
