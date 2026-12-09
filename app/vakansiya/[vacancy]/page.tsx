import Link from "next/link";
import { notFound } from "next/navigation";
import {
  getApplyUrl,
  getEmployer,
  getOccupation,
  listVacancyFixtures,
  vacancyKey,
} from "../../../lib/vacancy-fixtures";
import { VacancyFacts, VacancyStatus } from "../../components/vacancies";

export const dynamicParams = false;

export function generateStaticParams() {
  return listVacancyFixtures().map((vacancy) => ({ vacancy: vacancyKey(vacancy) }));
}

async function getVacancy(params: PageProps<"/vakansiya/[vacancy]">["params"]) {
  const { vacancy: key } = await params;
  const vacancy = listVacancyFixtures().find((item) => vacancyKey(item) === key);
  if (!vacancy) notFound();

  return vacancy;
}

export async function generateMetadata({ params }: PageProps<"/vakansiya/[vacancy]">) {
  return { title: (await getVacancy(params)).title };
}

const dateFormat = new Intl.DateTimeFormat("ru-RU", { dateStyle: "long", timeZone: "UTC" });

function FixtureDate({ date }: { date: string }) {
  return <time dateTime={date}>{dateFormat.format(new Date(date))}</time>;
}

export default async function Page({ params }: PageProps<"/vakansiya/[vacancy]">) {
  const vacancy = await getVacancy(params);
  const employer = getEmployer(vacancy.employer);
  const occupation = getOccupation(vacancy.occupation);
  const applyUrl = getApplyUrl(vacancy);

  return (
    <main id="main" className="container">
      <Link href="/vakansii">Все вакансии</Link>
      <article className="card detail">
        <h1>{vacancy.title}</h1>
        <VacancyStatus status={vacancy.status} />
        <p>{vacancy.description}</p>
        <VacancyFacts vacancy={vacancy} />
        <dl className="facts detail-facts">
          <div>
            <dt>Работодатель</dt>
            <dd><Link href={`/kompanii/${vacancy.employer}`}>{employer?.name}</Link></dd>
          </div>
          <div>
            <dt>Профессия</dt>
            <dd><Link href={`/vakansii/${vacancy.occupation}`}>{occupation?.name}</Link></dd>
          </div>
          <div>
            <dt>Источник</dt>
            <dd>Демонстрационный карьерный сайт работодателя</dd>
          </div>
          <div>
            <dt>Опубликовано</dt>
            <dd>{vacancy.publishedAt ? <FixtureDate date={vacancy.publishedAt} /> : "Дата неизвестна"}</dd>
          </div>
          <div>
            <dt>Последнее наблюдение</dt>
            <dd><FixtureDate date={vacancy.lastObservedAt} /></dd>
          </div>
        </dl>
        {applyUrl && (
          <p>
            <a href={applyUrl} rel="noreferrer">Оригинал вакансии (демо-ссылка)</a>.
            {" "}Адрес предназначен для примера.
          </p>
        )}
      </article>
    </main>
  );
}
