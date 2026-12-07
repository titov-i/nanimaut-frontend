import { listVacancyFixtures } from "../lib/vacancy-fixtures";

export default function HomePage() {
  const vacancies = listVacancyFixtures();

  return (
    <main className="container">
      <h1>Примеры вакансий</h1>
      <p className="intro">Демонстрационные данные. Все вакансии вымышлены.</p>
      <ul className="vacancies">
        {vacancies.map((vacancy) => (
          <li key={vacancy.id}>
            <article className="vacancy">
              <h2>{vacancy.title}</h2>
              <p>{vacancy.employer}</p>
              <dl>
                <div>
                  <dt>Формат работы</dt>
                  <dd>{vacancy.workFormat}</dd>
                </div>
                <div>
                  <dt>Зарплата</dt>
                  <dd>{vacancy.salary ?? "Не указана"}</dd>
                </div>
              </dl>
            </article>
          </li>
        ))}
      </ul>
    </main>
  );
}
