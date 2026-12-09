import type { Metadata } from "next";
import type { SearchParams } from "../../../lib/vacancy-search";
import VacancySearch from "../../components/vacancy-search";

export const metadata: Metadata = { title: "Поиск вакансий" };

export default function Page({ searchParams }: { searchParams: Promise<SearchParams> }) {
  return <VacancySearch searchParams={searchParams} />;
}
