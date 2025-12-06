import { FilterOperationEnum } from "../enums/filter.operation.enum";
import { LocationQuery } from "vue-router";
import { CinFieldMetadata, FilterOption } from "cints-core";
import { ref } from "vue";

export function getFilterQuery(query?: LocationQuery): FilterOption[] | undefined {
  if (!query) return undefined;
  const filterRequest = ref<FilterOption[] | Record<string, unknown>[]>([]);
  for (const key in query) {
    const filterMatch = key.match(/filter\[(\d+)]\[(.+)]/);

    if (filterMatch) {
      const index = Number(filterMatch[1]);
      const fieldName = filterMatch[2];
      filterRequest.value[index] = filterRequest.value[index] || {};
      // eslint-disable-next-line @typescript-eslint/ban-ts-comment
      //@ts-ignore
      filterRequest.value[index][fieldName] = query[key];
    }
  }
  return filterRequest.value.length ? (filterRequest.value as FilterOption[]) : undefined;
}

export function getPaginationOptionsFromQuery(
  routeQuery: LocationQuery,
  fields: CinFieldMetadata[],
) {
  const searchRequest: Record<string, unknown>[] = [];

  for (const key in routeQuery) {
    const searchMatch = key.match(/search\[(\d+)]\["(.+)"]/);

    if (searchMatch) {
      const index = Number(searchMatch[1]);
      const fieldName = searchMatch[2];
      searchRequest[index] = searchRequest[index] || {};
      searchRequest[index][fieldName] = routeQuery[key];
    }
  }

  const searchTarget: Record<string, unknown>[] = [];
  if (routeQuery.search) {
    fields.filter((item?) => {
      if (item?.searchable) {
        searchTarget.push({
          field: item.name,
          value: `%${routeQuery.search}%`,
          operation: FilterOperationEnum.LIKE,
        });
      }
    });
  }

  const options = {
    filter: getFilterQuery(routeQuery),
    search: searchTarget.length ? searchTarget : [],
    sortBy: typeof routeQuery.sort == "string" ? [routeQuery.sort] : routeQuery.sort,
    page: routeQuery.page,
    limit: routeQuery.limit ?? 20,
  };

  return options;
}

export function buildFilterQuery(
  filterItems: Array<{ field: string; operation: string; value: unknown }>,
  prefix: string,
) {
  return filterItems.reduce((acc, { field, operation, value }, index) => {
    acc[`${prefix}[${index}][field]`] = field;
    acc[`${prefix}[${index}][operation]`] = operation;
    acc[`${prefix}[${index}][value]`] = value;
    return acc;
  }, {} as Record<string, unknown>);
}
