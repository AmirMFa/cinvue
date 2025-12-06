/* eslint-disable @typescript-eslint/no-unused-vars */
import { CrudDataRepository, Pagination, PaginationOptions } from "cints-core";
import { CommentModel } from ".";

export const dataComment: CommentModel[] = [
  { id: 1, user: "Gayle Prine", comment: "Like" },
  { id: 2, user: "Naoma Noon", comment: "Good", test: true },
  { id: 3, user: "Johan Cockney", comment: "Bad", test: false },
  { id: 4, user: "Jaquith McGreil", comment: "Good" },
  { id: 5, user: "Damaris Mucillo", comment: "Bad" },
  { id: 6, user: "Izabel Foottit", comment: "Bad" },
  { id: 7, user: "Francis Arthey", comment: "Like" },
  { id: 8, user: "Cecilla Halladay", comment: "Bad" },
  { id: 9, user: "Winfield Foottit", comment: "Bad" },
  { id: 10, user: "Pinchas Boyett", comment: "Good" },
  { id: 11, user: "Alyssa Father", comment: "Bad" },
  { id: 12, user: "Desdemona Trimming", comment: "Like" },
  { id: 13, user: "Georgiana Trehearn", comment: "Good" },
  { id: 14, user: "Elwyn MacCaffrey", comment: "Bad" },
  { id: 15, user: "Agata Townley", comment: "Good" },
  { id: 16, user: "Berrie Burry", comment: "Bad" },
  { id: 17, user: "Nikola Donaghie", comment: "Like" },
  { id: 18, user: "Coleman Basezzi", comment: "Bad" },
  { id: 19, user: "Melamie Eggins", comment: "Good" },
  { id: 20, user: "Alphonse Rubinowitz", comment: "Like" },
  { id: 21, user: "Wyatan Shmyr", comment: "Bad" },
  { id: 22, user: "Chuck Broadbury", comment: "Good" },
  { id: 23, user: "Hulda Clarke-William", comment: "Like" },
  { id: 24, user: "Karney Robecon", comment: "Bad" },
  { id: 25, user: "Carissa Beveridge", comment: "Bad" },
  { id: 26, user: "Tiffie Kettle", comment: "Bad" },
  { id: 27, user: "Katlin Albro", comment: "Bad" },
  { id: 28, user: "Yehudi Petrazzi", comment: "Bad" },
  { id: 29, user: "Lev Goldthorp", comment: "Bad" },
  { id: 30, user: "Delia Tierny", comment: "Good" },
  { id: 31, user: "Gerta Orys", comment: "Like" },
  { id: 32, user: "Kleon Ianni", comment: "Good" },
  { id: 33, user: "Corri Albion", comment: "Bad" },
  { id: 34, user: "Lucy Purdy", comment: "Good" },
  { id: 35, user: "Tabbatha Ripon", comment: "Bad" },
  { id: 36, user: "Mehetabel Meere", comment: "Bad" },
  { id: 37, user: "Ariel Thow", comment: "Good" },
  { id: 38, user: "Giles Farlane", comment: "Bad" },
  { id: 39, user: "Chicky Maddrah", comment: "Bad" },
  { id: 40, user: "Gina Dabnor", comment: "Good" },
  { id: 41, user: "Sherlock Betjes", comment: "Good" },
  { id: 42, user: "Alanna Hartil", comment: "Bad" },
  { id: 43, user: "Merle Ragat", comment: "Like" },
  { id: 44, user: "Jaquelin Priest", comment: "Bad" },
  { id: 45, user: "Rahal Youster", comment: "Bad" },
  { id: 46, user: "Delmer Gerhardt", comment: "Good" },
  { id: 47, user: "Nanice Althrop", comment: "Good" },
  { id: 48, user: "Cilka Kleiser", comment: "Like" },
  { id: 49, user: "Salomi MacCurlye", comment: "Bad" },
  { id: 50, user: "Theresita Sandham", comment: "Good" },
];

export class commentCrudDataRepository implements CrudDataRepository {
  create({ entity }: { entity: unknown }) {
    throw new Error("Method not implemented.");
  }
  findById({ id }: { id: string | number }) {
    return dataComment.find((item) => item.id == id) ?? {};
  }
  findPaginate({ filter, search, sortBy, limit, page }: PaginationOptions): Pagination {
    const limitValue = limit ?? 10;
    const start = ((page ?? 1) - 1) * limitValue;
    const end = start + limitValue;
    const items = dataComment.slice(start, end);

    return {
      items,
      limit: limitValue,
      itemCount: dataComment.length,
      pageCount: Math.ceil(dataComment.length / limitValue),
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
