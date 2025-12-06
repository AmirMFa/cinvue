// /* eslint-disable @typescript-eslint/no-unused-vars */
import {
  CinFieldMetadata,
  CinFieldType,
  FilterOperation,
  FilterOption,
  getCinMetaData,
  Pagination,
  PaginationOptions,
} from "cints-core";
import { FilterMatchMode, FilterMatchModeOptions, FilterOperator } from "@primevue/core";
import { chain, compact } from "lodash";
import moment from "moment";
import { DataTableFilterMeta, DataTableSortMeta } from "primevue";
import { Ref, watch } from "vue";
import { RouteLocationNormalizedLoadedGeneric, Router, useRoute, useRouter } from "vue-router";
import {
  isDataTableFilterMetaData,
  isDataTableOperatorFilterMetaData,
  isObjectField,
  isRelationField,
} from "../utils";
import _ from "lodash";

const primevueFilterMatchModeMap: {
  [key in keyof FilterMatchModeOptions]: FilterOperation;
} = {
  STARTS_WITH: FilterOperation.LIKE,
  CONTAINS: FilterOperation.IN,
  NOT_CONTAINS: FilterOperation.NOT_IN,
  ENDS_WITH: FilterOperation.LIKE,
  EQUALS: FilterOperation.EQ,
  NOT_EQUALS: FilterOperation.NE,
  IN: FilterOperation.IN,
  LESS_THAN: FilterOperation.LT,
  LESS_THAN_OR_EQUAL_TO: FilterOperation.LTE,
  GREATER_THAN: FilterOperation.GT,
  GREATER_THAN_OR_EQUAL_TO: FilterOperation.GTE,
  BETWEEN: FilterOperation.BETWEEN,
  DATE_IS: FilterOperation.EQ,
  DATE_IS_NOT: FilterOperation.NOT,
  DATE_BEFORE: FilterOperation.LTE,
  DATE_AFTER: FilterOperation.GTE,
};

export function getQuery(route: RouteLocationNormalizedLoadedGeneric) {
  return {
    query: route.query.query?.toString(),
    limit: route.query.limit ? Number(route.query.limit) : 20,
    page: route.query.page ? Number(route.query.page) : 1,
    sortBy: (route.query.sortBy ? JSON.parse(atob(route.query.sortBy?.toString())) : []).map(
      (sort: string) =>
        sort[0] === "-" ? { order: -1, filed: sort.substring(1) } : { order: 1, filed: sort },
    ),
    filter: Object.fromEntries(
      chain(
        (route.query.filter
          ? JSON.parse(decodeURIComponent(atob(route.query.filter?.toString())))
          : undefined) as FilterOption[],
      )
        .groupBy("field")
        .map((filters, field) => [
          field,
          {
            operator: FilterOperator.AND,
            constraints: filters.map((filter) => ({
              value: filter.value,
              matchMode: (
                Object.keys(
                  primevueFilterMatchModeMap,
                ) as (keyof typeof primevueFilterMatchModeMap)[]
              ).find((k) => primevueFilterMatchModeMap[k] === filter.operation),
            })),
          },
        ])
        .value(),
    ),
  };
}

function setQuery(router: Router, options: PaginationOptions) {
  router.push({
    query: {
      page: options.page,
      limit: options.limit,
      filter:
        (options.filter ?? []).length > 0
          ? btoa(encodeURIComponent(JSON.stringify(options.filter)))
          : undefined,
      query: options.search?.[0].value as string,
      sortBy: (options.sortBy ?? []).length > 0 ? btoa(JSON.stringify(options.sortBy)) : undefined,
    },
  });
}

function createFilter(targetFilter: DataTableFilterMeta, fields: CinFieldMetadata[]) {
  return Object.entries(targetFilter)
    .flatMap(([field, filter]) => {
      if (typeof filter === "string") {
        return [{ field: field, value: filter, operation: FilterOperation.EQ }];
      } else if (isDataTableFilterMetaData(filter)) {
        return [
          {
            field: field,
            value: filter.value,
            operation:
              primevueFilterMatchModeMap[
                (filter.matchMode ? "EQUALS" : filter.matchMode!) as keyof FilterMatchModeOptions
              ],
          },
        ];
      } else if (isDataTableOperatorFilterMetaData(filter)) {
        return filter.constraints.map((filter) => ({
          field: field,
          value: filter.value,
          operation:
            primevueFilterMatchModeMap[
              (filter.matchMode ? "EQUALS" : filter.matchMode!) as keyof FilterMatchModeOptions
            ],
        }));
      }
      return [{ field: field, value: "", operation: FilterOperation.ELM_MTC }];
    })
    .flatMap((v) => {
      const filedType: CinFieldType | undefined = fields.find((f) => f.name === v.field)?.type;

      if (filedType === CinFieldType.Date && v.operation === FilterOperation.EQ) {
        const date = moment(v.value);
        const startTime = date.add(0, "hours").add(0, "minutes").add(0, "second").toISOString();
        const endTime = date.add(23, "hours").add(59, "minutes").add(59, "second").toISOString();
        return [
          {
            field: v.field,
            value: startTime,
            operation: FilterOperation.GTE,
          },
          {
            field: v.field,
            value: endTime,
            operation: FilterOperation.LTE,
          },
        ];
      } else if (filedType === CinFieldType.Relation) {
        return [{ field: `${v.field}.id`, value: v.value?.id, operation: v.operation }];
      } else if (v.operation === FilterOperation.LIKE) {
        return [{ ...v, value: `%${v.value}%` }];
      } else {
        return [v];
      }
    })
    .filter((filter) => filter.value);
}

export function usePaginationOptions<T extends Record<string, unknown>>({
  query,
  filter,
  limit,
  loadData,
  loading,
  page,
  sortBy,
  tableValue,
  fields,
  totalRecords,
  useRouteQuery = true,
}: {
  query: Ref<string>;
  filter: Ref<DataTableFilterMeta | undefined>;
  sortBy: Ref<DataTableSortMeta[] | []>;
  limit: Ref<number>;
  page: Ref<number | undefined>;
  totalRecords: Ref<number>;
  loading: Ref<boolean>;
  tableValue: Ref<T[]>;
  fields: CinFieldMetadata[];
  loadData: (options: PaginationOptions) => Promise<Pagination<T>>;
  useRouteQuery: boolean;
}) {
  // onMounted(() => {

  if (useRouteQuery) {
    const route = useRoute();
    const queryOption = getQuery(route);

    filter.value = _.merge(filter.value, queryOption.filter);
    limit.value = queryOption.limit;
    page.value = queryOption.page;
    query.value = queryOption.query ?? "";
    sortBy.value = queryOption.sortBy;
  }

  const router = useRouter();
  watch(
    [query, filter, limit, page, sortBy],
    async () => {
      const paginationOptions: PaginationOptions = {};
      paginationOptions.sortBy =
        sortBy.value.map((sort) => `${sort.order === -1 ? "-" : ""}${sort.field}`) ?? [];
      paginationOptions.limit = limit.value;
      paginationOptions.page = page.value;
      paginationOptions.filter = filter.value ? createFilter(filter.value, fields) : undefined;

      if ((query.value ?? "").length > 0) {
        // eslint-disable-next-line @typescript-eslint/ban-ts-comment
        // @ts-ignore
        const searchValues = [];

        fields.map((field) => {
          if (field.type == CinFieldType.Relation && field.searchable) {
            isRelationField(field);
            Object.values(getCinMetaData(field.reference(tableValue.value)).fields).map(
              (relationField) => {
                searchValues.push(
                  relationField.searchable
                    ? {
                        field: `${field.name}.${relationField.name}`,
                        value: `%${query.value}%`,
                        operation: FilterOperation.LIKE,
                      }
                    : undefined,
                );
              },
            );
          } else if (field.type == CinFieldType.Object && field.searchable) {
            isObjectField(field);
            Object.values(getCinMetaData(field.reference).fields).map((relationField) => {
              searchValues.push(
                relationField.searchable
                  ? {
                      field: `${field.name}.${relationField.name}`,
                      value: `%${query.value}%`,
                      operation: FilterOperation.LIKE,
                    }
                  : undefined,
              );
            });
          } else {
            return field.searchable
              ? searchValues.push({
                  field: field.name,
                  value: `%${query.value}%`,
                  operation: FilterOperation.LIKE,
                })
              : undefined;
          }
        });

        paginationOptions.search =
          // eslint-disable-next-line @typescript-eslint/ban-ts-comment
          // @ts-ignore
          compact(searchValues).length > 0 ? compact(searchValues) : undefined;
      }

      if (useRouteQuery) {
        setQuery(router, paginationOptions);
      }
      loading.value = true;

      const paginationResponse = await loadData(paginationOptions);
      tableValue.value = paginationResponse.items;
      totalRecords.value = paginationResponse.itemCount;
      loading.value = false;
    },
    { immediate: true },
  );
  // });

  function clearFilters() {
    filter.value = Object.fromEntries(
      chain(fields)
        .filter("filterable")
        .map((field) => [
          field.name,
          {
            operator: FilterOperator.AND,
            constraints: [
              {
                value: null,
                matchMode:
                  field.type === CinFieldType.Date
                    ? FilterMatchMode.DATE_IS
                    : field.type === CinFieldType.Relation
                    ? FilterMatchMode.EQUALS
                    : FilterMatchMode.STARTS_WITH,
              },
            ],
          },
        ])
        .value(),
    );
  }

  return { clearFilters };
}
