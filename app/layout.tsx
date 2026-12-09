import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "Nanimaut — демо вакансий", template: "%s — Nanimaut" },
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ru">
      <body>
        <a className="skip-link" href="#main">К содержанию</a>
        <header className="site-header">
          <div className="container header-content">
            <Link href="/" className="brand">Nanimaut</Link>
            <nav aria-label="Основная навигация">
              <Link href="/vakansii">Вакансии</Link>
              <Link href="/kompanii">Работодатели</Link>
            </nav>
          </div>
        </header>
        <div className="demo-banner">
          <p className="container">Демонстрационные данные. Все вакансии и работодатели вымышлены.</p>
        </div>
        {children}
      </body>
    </html>
  );
}
