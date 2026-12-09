import type { Metadata } from "next";
import Link from "next/link";
import { employers } from "../../lib/vacancy-fixtures";

export const metadata: Metadata = { title: "Работодатели" };

export default function Page() {
  return (
    <main id="main" className="container">
      <h1>Работодатели</h1>
      <ul className="cards" role="list">
        {employers.map(({ slug, name }) => (
          <li key={slug} className="card">
            <h2><Link href={`/kompanii/${slug}`}>{name}</Link></h2>
          </li>
        ))}
      </ul>
    </main>
  );
}
