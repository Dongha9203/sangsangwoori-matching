import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "상상우리 — 시니어 일자리 매칭",
  description: "시니어와 일자리를 연결하는 자동 매칭 시스템",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" className="h-full">
      <body className="min-h-full flex flex-col bg-white text-gray-900">
        <header className="bg-blue-700 text-white shadow-md">
          <nav className="max-w-5xl mx-auto px-6 py-4 flex items-center gap-8">
            <Link href="/" className="text-2xl font-bold tracking-tight">
              상상우리
            </Link>
            <Link
              href="/register"
              className="text-xl font-medium hover:underline"
            >
              프로필 등록
            </Link>
            <Link
              href="/recommendations"
              className="text-xl font-medium hover:underline"
            >
              추천 목록
            </Link>
            <Link
              href="/admin"
              className="text-xl font-medium hover:underline"
            >
              담당자 대시보드
            </Link>
          </nav>
        </header>
        <main className="flex-1">{children}</main>
        <footer className="bg-gray-100 border-t py-4 text-center text-lg text-gray-600">
          © 2026 상상우리 — 시니어 일자리 매칭 시스템
        </footer>
      </body>
    </html>
  );
}
