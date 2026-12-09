import Link from "next/link";
import {
  getEmployer,
  vacancyKey,
  workFormats,
  type VacancyFixture,
} from "../../lib/vacancy-fixtures";

export function VacancyFacts({ vacancy }: { vacancy: VacancyFixture }) {
  return (
    <dl className="facts">
      <div>
        <dt>Формат работы</dt>
        <dd>{vacancy.workFormat ? workFormats[vacancy.workFormat] : "Не указан"}</dd>
      </div>
      <div>
        <dt>Зарплата</dt>
        <dd>{vacancy.salary ?? "Не указана"}</dd>
      </div>
    </dl>
  );
}

export function VacancyStatus({ status }: { status: VacancyFixture["status"] }) {
  if (status === "active") return null;
  return (
    <p className="status">
      {status === "closed" ? "Вакансия закрыта" : "Актуальность не подтверждена"}
    </p>
  );
}

export function VacancyList({ vacancies }: { vacancies: readonly VacancyFixture[] }) {
  return (
    <ul className="cards" role="list">
      {vacancies.map((vacancy) => (
        <li key={vacancy.id}>
          <article className="card">
            <h2><Link href={`/vakansiya/${vacancyKey(vacancy)}`}>{vacancy.title}</Link></h2>
            <p className="secondary">{getEmployer(vacancy.employer)?.name}</p>
            <VacancyStatus status={vacancy.status} />
            <VacancyFacts vacancy={vacancy} />
          </article>
        </li>
      ))}
    </ul>
  );
}
