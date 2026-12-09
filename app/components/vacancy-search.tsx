import Link from "next/link";
import { occupations, workFormats, type Occupation } from "../../lib/vacancy-fixtures";
import { readFilters, resultsHref, searchVacancies, type SearchParams } from "../../lib/vacancy-search";
import { VacancyList } from "./vacancies";

export default async function VacancySearch({
  searchParams,
  occupation,
}: {
  searchParams: Promise<SearchParams>;
  occupation?: Occupation;
}) {
  const path = occupation ? `/vakansii/${occupation.slug}` : "/vakansii";
  const filters = readFilters(await searchParams, occupation?.slug);
  const results = searchVacancies(filters);

  return (
    <main id="main" className="container">
      <h1>{occupation?.name ?? "Поиск вакансий"}</h1>
      <form className="filters" action={path} method="get" role="search" aria-label="Поиск вакансий">
        <label>
          Название вакансии
          <input type="search" name="q" defaultValue={filters.q} maxLength={100} />
        </label>
        {!occupation && (
          <label>
            Профессия
            <select name="occupation" defaultValue={filters.occupation ?? ""}>
              <option value="">Все профессии</option>
              {Object.values(occupations).map(({ slug, name }) => <option key={slug} value={slug}>{name}</option>)}
            </select>
          </label>
        )}
        <label>
          Формат работы
          <select name="format" defaultValue={filters.format ?? ""}>
            <option value="">Любой формат</option>
            {Object.entries(workFormats).map(([id, name]) => <option key={id} value={id}>{name}</option>)}
          </select>
        </label>
        <div className="form-actions">
          <button type="submit">Найти</button>
          <Link href={path}>Сбросить</Link>
        </div>
      </form>

      {results.kind === "unavailable" ? (
        <div role="alert" className="notice">
          <p>Не удалось загрузить вакансии.</p>
          <a href={resultsHref(path, filters, filters.page)}>Повторить запрос</a>
        </div>
      ) : results.total === 0 ? (
        <p className="notice" role="status">Вакансии не найдены. Измените запрос или сбросьте фильтры.</p>
      ) : (
        <>
          <p className="secondary">Вакансий найдено: {results.total}</p>
          <VacancyList vacancies={results.items} />
          {results.pageCount > 1 && (
            <nav className="pagination" aria-label="Страницы результатов">
              {results.page > 1 && <Link href={resultsHref(path, filters, results.page - 1)} rel="prev">Назад</Link>}
              <span aria-current="page">Страница {results.page} из {results.pageCount}</span>
              {results.page < results.pageCount && <Link href={resultsHref(path, filters, results.page + 1)} rel="next">Далее</Link>}
            </nav>
          )}
        </>
      )}

      {!occupation && (
        <nav className="occupations" aria-labelledby="occupations-heading">
          <h2 id="occupations-heading">Профессии</h2>
          <ul className="link-list">
            {Object.values(occupations).map(({ slug, name }) => <li key={slug}><Link href={`/vakansii/${slug}`}>{name}</Link></li>)}
          </ul>
        </nav>
      )}
    </main>
  );
}
