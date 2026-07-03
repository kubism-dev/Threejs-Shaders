import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Card } from "./ui/card";

export function Panel({
  children,
  className
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <Card className={cn("bg-[#0c1423]/90 shadow-glow backdrop-blur-xl", className)}>
      {children}
    </Card>
  );
}

export function SectionTitle({
  eyebrow,
  title,
  description
}: {
  eyebrow?: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="space-y-3">
      {eyebrow ? <p className="text-xs uppercase tracking-[0.32em] text-sky-300/70">{eyebrow}</p> : null}
      <h2 className="text-2xl font-semibold tracking-tight text-white md:text-3xl">{title}</h2>
      {description ? <p className="max-w-2xl text-sm leading-6 text-slate-300 md:text-base">{description}</p> : null}
    </div>
  );
}

export function PrimaryLink({
  href,
  children,
  className
}: {
  href: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <Link
      href={href as never}
      className={cn(
        "inline-flex items-center justify-center rounded-md bg-sky-400 px-5 py-2.5 text-sm font-medium text-slate-950 transition hover:bg-sky-300 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-sky-400",
        className
      )}
    >
      {children}
    </Link>
  );
}

export function SecondaryLink({
  href,
  children,
  className
}: {
  href: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <Link href={href as never} className={cn("inline-flex items-center justify-center rounded-md border border-slate-800 bg-slate-950 px-5 py-2.5 text-sm font-medium text-slate-100 transition hover:bg-slate-900", className)}>
      {children}
    </Link>
  );
}
