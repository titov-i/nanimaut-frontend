import type { SearchParams } from "../../../lib/vacancy-search";
import { occupations } from "../../../lib/vacancy-fixtures";
import VacancySearch from "../../components/vacancy-search";

const occupation = occupations.frontend;

export const metadata = { title: occupation.name };

export default function Page({ searchParams }: { searchParams: Promise<SearchParams> }) {
  return <VacancySearch searchParams={searchParams} occupation={occupation} />;
}
