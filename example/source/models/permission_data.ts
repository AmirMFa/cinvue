/* eslint-disable @typescript-eslint/no-unused-vars */
import { CrudDataRepository, PaginationOptions, Pagination } from "cints-core";
import { PermissionModel } from ".";

export const dataPermission: Partial<PermissionModel>[] = [
  {
    id: 1,
    permission: "root",
    excludeFields: ["test", "test2"],
    cityName2: { fa: "testFA2", en: "testEN2" },
  },
  { id: 2, permission: "root", excludeFields: ["test", "test2"] },
  { id: 3, permission: "other", excludeFields: ["test", "test2"] },
  { id: 4, permission: "other", excludeFields: ["test", "test2"] },
  { id: 5, permission: "root", excludeFields: ["test"] },
  { id: 6, permission: "root", excludeFields: ["test"] },
  { id: 7, permission: "root", excludeFields: ["test"] },
  { id: 8, permission: "root", excludeFields: ["test"] },
  { id: 9, permission: "employee", excludeFields: ["test"] },
  { id: 10, permission: "employee", excludeFields: ["test"] },
  { id: 11, permission: "root", excludeFields: ["test"] },
  { id: 12, permission: "employee", excludeFields: ["test"] },
  { id: 13, permission: "employee", excludeFields: ["test"] },
  { id: 14, permission: "root", excludeFields: ["test"] },
  { id: 15, permission: "root", excludeFields: ["test"] },
  { id: 16, permission: "admin", excludeFields: ["test"] },
  { id: 17, permission: "other", excludeFields: ["test"] },
  { id: 18, permission: "root", excludeFields: ["test"] },
  { id: 19, permission: "root", excludeFields: ["test"] },
  { id: 20, permission: "root", excludeFields: ["test"] },
];

export class PermissionCrudDataRepository implements CrudDataRepository {
  create({ entity }: { entity: unknown }) {
    throw new Error("Method not implemented.");
  }
  findById({ id }: { id: string | number }) {
    return dataPermission.find((item) => item.id == id) ?? {};
  }
  findPaginate({ filter, search, sortBy, limit, page }: PaginationOptions): Pagination {
    const limitValue = limit ?? 10;
    const start = ((page ?? 1) - 1) * limitValue;
    const end = start + limitValue;
    const items = dataPermission.slice(start, end);

    return {
      items,
      limit: limitValue,
      itemCount: dataPermission.length,
      pageCount: Math.ceil(dataPermission.length / limitValue),
      page: page ?? 1,
      filter,
      search,
      sortBy,
    };
  }
  update({ entity, id }: { id: string | number; entity: unknown }) {
    throw new Error("Method not implemented.");
  }
  delete({ id }: { id: string | number }) {
    throw new Error("Method not implemented.");
  }
}
