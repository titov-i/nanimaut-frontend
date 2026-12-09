import Link from "next/link";
import { notFound } from "next/navigation";
import { employers, getEmployer, listVacancyFixtures } from "../../../lib/vacancy-fixtures";
import { VacancyList } from "../../components/vacancies";

export const dynamicParams = false;

export function generateStaticParams() {
  return employers.map(({ slug }) => ({ employer: slug }));
}

async function getPageEmployer(params: PageProps<"/kompanii/[employer]">["params"]) {
  const employer = getEmployer((await params).employer);
  if (!employer) notFound();

  return employer;
}

export async function generateMetadata({ params }: PageProps<"/kompanii/[employer]">) {
  return { title: (await getPageEmployer(params)).name };
}

export default async function Page({ params }: PageProps<"/kompanii/[employer]">) {
  const employer = await getPageEmployer(params);
  const vacancies = listVacancyFixtures().filter((vacancy) => vacancy.employer === employer.slug);

  return (
    <main id="main" className="container">
      <Link href="/kompanii">Все работодатели</Link>
      <h1>{employer.name}</h1>
      <p className="secondary">Вакансии работодателя, включая архивные</p>
      {vacancies.length > 0 ? <VacancyList vacancies={vacancies} /> : <p>У работодателя пока нет вакансий.</p>}
    </main>
  );
}
