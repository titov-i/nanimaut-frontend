import Link from "next/link";

export default function NotFound() {
  return (
    <main id="main" className="container">
      <h1>Страница не найдена</h1>
      <Link href="/vakansii">К поиску вакансий</Link>
    </main>
  );
}
