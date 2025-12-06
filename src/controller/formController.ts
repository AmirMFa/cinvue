import { Schema } from "yup";

type FormSubmitType<T> = (data: T) => void;

interface IFormController<T extends Record<string, unknown>> {
  submit: FormSubmitType<T>;
}

export class FormController<T extends Record<string, unknown>> implements IFormController<T> {
  private _submit: FormSubmitType<T>;
  schema?: Schema;

  async submit() {
    this.schema?.validateSync(this._data);
    await this._submit(this._data);
  }

  private _data: T;

  public get data(): T {
    return this._data;
  }
  public set data(value: T) {
    this._data = value;
  }

  constructor({ submit, schema }: { submit: FormSubmitType<T>; schema?: Schema }) {
    this._submit = submit;
    this.schema = schema;

    this._data = {} as T;
  }
}
