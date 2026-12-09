"use client";

import Link from "next/link";

export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <main id="main" className="container">
      <h1>Не удалось загрузить страницу</h1>
      <div className="form-actions">
        <button type="button" onClick={reset}>Повторить</button>
        <Link href="/vakansii">К поиску вакансий</Link>
      </div>
    </main>
  );
}
