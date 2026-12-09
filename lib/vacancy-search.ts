import {
  getOccupation,
  listVacancyFixtures,
  workFormats,
  type Occupation,
  type VacancyFixture,
  type WorkFormat,
} from "./vacancy-fixtures.ts";

export type SearchParams = Record<string, string | string[] | undefined>;
const pageSize = 3;

function first(value: SearchParams[string]): string {
  return Array.isArray(value) ? value[0] ?? "" : value ?? "";
}

export function readFilters(params: SearchParams, occupation?: Occupation["slug"]) {
  const format = first(params.format);
  const page = Number(first(params.page));

  return {
    q: first(params.q).trim().slice(0, 100),
    occupation: occupation ?? getOccupation(first(params.occupation))?.slug,
    format: Object.hasOwn(workFormats, format) ? (format as WorkFormat) : undefined,
    page: Number.isSafeInteger(page) && page > 0 ? page : 1,
  };
}

export function searchVacancies(
  filters: ReturnType<typeof readFilters>,
  readVacancies: () => readonly VacancyFixture[] = listVacancyFixtures,
) {
  let vacancies: readonly VacancyFixture[];
  try {
    vacancies = readVacancies();
  } catch {
    return { kind: "unavailable" } as const;
  }

  const query = filters.q.toLocaleLowerCase("ru");
  const matches = vacancies.filter((vacancy) => (
    vacancy.status !== "closed"
    && (!filters.occupation || vacancy.occupation === filters.occupation)
    && (!filters.format || vacancy.workFormat === filters.format)
    && vacancy.title.toLocaleLowerCase("ru").includes(query)
  ));

  const pageCount = Math.ceil(matches.length / pageSize);
  const page = Math.min(filters.page, Math.max(1, pageCount));
  const offset = (page - 1) * pageSize;

  return {
    kind: "results",
    items: matches.slice(offset, offset + pageSize),
    total: matches.length,
    page,
    pageCount,
  } as const;
}

export function resultsHref(
  path: string,
  filters: ReturnType<typeof readFilters>,
  page: number,
): string {
  const params = new URLSearchParams();
  if (filters.q) params.set("q", filters.q);
  if (filters.occupation && path === "/vakansii") params.set("occupation", filters.occupation);
  if (filters.format) params.set("format", filters.format);
  if (page > 1) params.set("page", String(page));

  const query = params.toString();
  return query ? `${path}?${query}` : path;
}
