export class BadRequest extends Error {
  data: Record<string, unknown>[];
  constructor(value: Record<string, unknown>[]) {
    super("Bad Request");
    this.data = value;
  }
}