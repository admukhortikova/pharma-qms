import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "PharmaQMS — Система управления отклонениями",
  description: "Демонстрационный прототип регистрации отклонений с учебными сценариями",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru">
      <body>
        <div role="note" style={{ position: 'fixed', right: 12, bottom: 12, zIndex: 1000, maxWidth: 340, padding: '8px 12px', background: '#1f2937', color: '#f9fafb', borderRadius: 8, fontSize: 12, boxShadow: '0 2px 14px #0003', pointerEvents: 'none' }}>
          Демо-проект: оценки и рекомендации не предназначены для реального GMP-применения.
        </div>
        {children}
      </body>
    </html>
  );
}
