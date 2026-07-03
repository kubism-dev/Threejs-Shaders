import Link from "next/link";
import { chapters, courseTitle } from "@/content";
import type { ReactNode } from "react";
import { Panel } from "./primitives";

export function CourseShell({
  children
}: {
  children: ReactNode;
}) {
  return (
    <div className="relative min-h-screen text-slate-100">
      <div className="absolute inset-0 -z-10 opacity-60 [background-image:linear-gradient(rgba(148,163,184,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(148,163,184,0.06)_1px,transparent_1px)] [background-size:32px_32px]" />
      <header className="sticky top-0 z-30 border-b border-white/10 bg-[#07101d]/80 backdrop-blur-xl">
        <div className="mx-auto flex w-full max-w-[2200px] items-center justify-between gap-4 px-6 py-4 sm:px-8 lg:px-10">
          <Link href="/course" className="text-sm font-semibold tracking-[0.25em] text-white/90 uppercase">
            {courseTitle}
          </Link>
          <nav className="hidden items-center gap-2 md:flex">
            {chapters.slice(0, 5).map((chapter) => (
              <Link
                key={chapter.slug}
                href={`/course/${chapter.slug}`}
                className="rounded-full px-3 py-1.5 text-sm text-slate-300 transition hover:bg-white/5 hover:text-white"
              >
                {chapter.slug.replace("chapter-", "Ch ")}
              </Link>
            ))}
          </nav>
        </div>
      </header>
      <main className="mx-auto w-full max-w-[2200px] px-6 py-10 sm:px-8 lg:px-10">{children}</main>
    </div>
  );
}

export function Sidebar({
  currentSlug
}: {
  currentSlug?: string;
}) {
  return (
    <Panel className="p-4">
      <div className="mb-4 flex items-center justify-between">
        <p className="text-xs uppercase tracking-[0.25em] text-slate-400">Course map</p>
        <span className="text-xs text-slate-500">12 chapters</span>
      </div>
      <div className="space-y-2">
        {chapters.map((chapter, index) => {
          const active = currentSlug === chapter.slug;
          return (
            <Link
              key={chapter.slug}
              href={`/course/${chapter.slug}`}
              className={[
                "group flex items-start gap-3 rounded-2xl border px-3 py-3 transition",
                active ? "border-sky-400/30 bg-sky-400/10" : "border-white/5 bg-white/[0.02] hover:bg-white/[0.04]"
              ].join(" ")}
            >
              <span className="mt-0.5 text-xs font-medium text-slate-400">{String(index + 1).padStart(2, "0")}</span>
              <span className="min-w-0">
                <span className="block text-sm font-medium text-white">{chapter.title}</span>
                <span className="mt-0.5 block text-xs leading-5 text-slate-400">{chapter.subtitle}</span>
              </span>
            </Link>
          );
        })}
      </div>
    </Panel>
  );
}
