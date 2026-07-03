import Link from "next/link";
import { Panel, PrimaryLink } from "@/components/primitives";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-xl py-20">
      <Panel className="p-8">
        <p className="text-xs uppercase tracking-[0.28em] text-slate-500">Not found</p>
        <h1 className="mt-4 text-3xl font-semibold text-white">That chapter does not exist</h1>
        <p className="mt-4 text-sm leading-6 text-slate-300">
          The course only has Chapter 01 through Chapter 12 right now.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <PrimaryLink href="/course">Back to course</PrimaryLink>
          <Link href="/course/chapter-01" className="rounded-full border border-white/10 bg-white/5 px-5 py-2.5 text-sm text-slate-100">
            Start Chapter 1
          </Link>
        </div>
      </Panel>
    </div>
  );
}
