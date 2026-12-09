export const occupations = {
  frontend: { slug: "frontend", name: "Фронтенд-разработка" },
  backend: { slug: "backend", name: "Бэкенд-разработка" },
  design: { slug: "design", name: "Дизайн" },
} as const;

export const workFormats = {
  remote: "Удалённо",
  hybrid: "Гибрид",
  office: "В офисе",
} as const;

export const employers = [
  { slug: "primer", name: "Учебная команда «Пример»" },
  { slug: "maket", name: "Студия «Макет»" },
  { slug: "kontur-demo", name: "Лаборатория «Черновик»" },
] as const;

export type Employer = (typeof employers)[number];
export type Occupation = (typeof occupations)[keyof typeof occupations];
export type WorkFormat = keyof typeof workFormats;
export type VacancyFixture = Readonly<{
  id: string;
  slug: string;
  title: string;
  employer: Employer["slug"];
  occupation: Occupation["slug"];
  workFormat: WorkFormat | null;
  salary: string | null;
  description: string;
  publishedAt: string | null;
  lastObservedAt: string;
  status: "active" | "stale" | "closed";
  applyUrl: string | null;
}>;

const vacancies: readonly VacancyFixture[] = [
  {
    id: "fixture-001",
    slug: "frontend",
    title: "Фронтенд-разработчик",
    employer: "primer",
    occupation: "frontend",
    workFormat: "remote",
    salary: null,
    description: "Разработка интерфейсов каталога и поддержка библиотеки компонентов.",
    publishedAt: "2026-11-18",
    lastObservedAt: "2026-12-01",
    status: "active",
    applyUrl: "https://primer.example.invalid/jobs/frontend",
  },
  {
    id: "fixture-002",
    slug: "backend",
    title: "Бэкенд-разработчик",
    employer: "primer",
    occupation: "backend",
    workFormat: "hybrid",
    salary: "180 000–230 000 ₽ в месяц до вычета налогов",
    description: "Разработка сервисов каталога и проектирование обмена данными.",
    publishedAt: null,
    lastObservedAt: "2026-11-30",
    status: "active",
    applyUrl: "https://primer.example.invalid/jobs/backend",
  },
  {
    id: "fixture-003",
    slug: "product-designer",
    title: "Продуктовый дизайнер",
    employer: "maket",
    occupation: "design",
    workFormat: "office",
    salary: null,
    description: "Проектирование пользовательских сценариев и проверка прототипов.",
    publishedAt: "2026-11-21",
    lastObservedAt: "2026-11-29",
    status: "active",
    applyUrl: "https://maket.example.invalid/jobs/product-designer",
  },
  {
    id: "fixture-004",
    slug: "ui-developer",
    title: "Разработчик интерфейсов",
    employer: "kontur-demo",
    occupation: "frontend",
    workFormat: null,
    salary: null,
    description: "Поддержка доступной вёрстки и тестирование компонентов.",
    publishedAt: "2026-10-25",
    lastObservedAt: "2026-11-02",
    status: "stale",
    applyUrl: null,
  },
  {
    id: "fixture-005",
    slug: "data-engineer",
    title: "Инженер данных",
    employer: "kontur-demo",
    occupation: "backend",
    workFormat: "remote",
    salary: null,
    description: "Поддержка пакетной обработки и контроля качества данных.",
    publishedAt: "2026-11-05",
    lastObservedAt: "2026-11-22",
    status: "closed",
    applyUrl: null,
  },
  {
    id: "fixture-006",
    slug: "platform-developer",
    title: "Разработчик платформы",
    employer: "kontur-demo",
    occupation: "backend",
    workFormat: "remote",
    salary: "210 000 ₽ в месяц до вычета налогов",
    description: "Поддержка инструментов разработки и общих сервисов платформы.",
    publishedAt: "2026-11-15",
    lastObservedAt: "2026-11-28",
    status: "active",
    applyUrl: "https://kontur-demo.example.invalid/jobs/platform-developer",
  },
];

export function listVacancyFixtures(): readonly VacancyFixture[] {
  return vacancies.map((vacancy) => ({ ...vacancy }));
}

export function vacancyKey(vacancy: VacancyFixture): string {
  return `${vacancy.id}-${vacancy.slug}`;
}

export function getEmployer(slug: string): Employer | undefined {
  return employers.find((employer) => employer.slug === slug);
}

export function getOccupation(slug: string): Occupation | undefined {
  return Object.values(occupations).find((occupation) => occupation.slug === slug);
}

export function getApplyUrl(vacancy: VacancyFixture): string | null {
  if (vacancy.status !== "active" || !vacancy.applyUrl) return null;

  try {
    const url = new URL(vacancy.applyUrl);
    const origin = `https://${vacancy.employer}.example.invalid`;
    const path = `/jobs/${vacancy.slug}`;

    return url.href === origin + path ? url.href : null;
  } catch {
    return null;
  }
}
