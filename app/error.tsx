"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { startTransition } from "react";

export default function ErrorPage({ reset }: { reset: () => void }) {
  const router = useRouter();

  function retry() {
    startTransition(() => {
      router.refresh();
      reset();
    });
  }

  return (
    <main id="main" className="container">
      <h1>Не удалось загрузить страницу</h1>
      <div className="form-actions">
        <button type="button" onClick={retry}>Повторить</button>
        <Link href="/vakansii">К поиску вакансий</Link>
      </div>
    </main>
  );
}
