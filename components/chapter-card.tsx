import Link from "next/link";
import { Panel } from "./primitives";
import type { Chapter } from "@/content/types";

export function ChapterCard({
  chapter,
  index
}: {
  chapter: Chapter;
  index: number;
}) {
  return (
    <Link href={`/course/${chapter.slug}`} className="block">
      <Panel className="group h-full p-5 transition hover:-translate-y-0.5 hover:border-sky-300/20 hover:bg-[#111b2f]">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-sky-300/70">Chapter {String(index + 1).padStart(2, "0")}</p>
            <h3 className="mt-2 text-lg font-semibold text-white">{chapter.title}</h3>
            <p className="mt-2 text-sm leading-6 text-slate-300">{chapter.subtitle}</p>
          </div>
          <span className="rounded-full border border-white/10 px-3 py-1 text-xs text-slate-400 transition group-hover:border-sky-400/20 group-hover:text-sky-200">
            Open
          </span>
        </div>
      </Panel>
    </Link>
  );
}
