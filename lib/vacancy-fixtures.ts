export type VacancyFixture = Readonly<{
  id: string;
  title: string;
  employer: string;
  workFormat: string;
  salary: string | null;
}>;

const vacancies: readonly VacancyFixture[] = [
  {
    id: "fixture-frontend",
    title: "Фронтенд-разработчик",
    employer: "Учебная команда «Пример»",
    workFormat: "Удалённо",
    salary: null,
  },
];

export function listVacancyFixtures(): readonly VacancyFixture[] {
  return vacancies.map((vacancy) => ({ ...vacancy }));
}
