/* eslint-disable @typescript-eslint/no-unused-vars */
import { CrudDataRepository, PaginationOptions, Pagination } from "cints-core";
import { MultiLanguageTextModel } from "./MultiLanguageTextModel";
export const cityNameList: MultiLanguageTextModel[] = [
  { id: 1, fa: "کهک", en: "kek", ar: "کهک" },
  { id: 2, fa: "کهک", en: "kek", ar: "کهک" },
  { id: 3, fa: "کهک", en: "kek", ar: "کهک" },
  { id: 4, fa: "کهک", en: "kek", ar: "کهک" },
];

export class CityCrudDataRepository implements CrudDataRepository {
  create({ entity }: { entity: unknown }) {
    throw new Error("Method not implemented.");
  }
  findById({ id }: { id: string | number }) {
    return cityNameList.find((item) => item.id == id) ?? {};
  }
  findPaginate({ filter, search, sortBy, limit, page }: PaginationOptions): Pagination {
    const limitValue = limit ?? 10;
    const start = ((page ?? 1) - 1) * limitValue;
    const end = start + limitValue;
    const items = cityNameList.slice(start, end);

    return {
      items,
      limit: limitValue,
      itemCount: cityNameList.length,
      pageCount: Math.ceil(cityNameList.length / limitValue),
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
