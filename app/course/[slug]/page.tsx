import { notFound } from "next/navigation";
import { chapterBySlug, chapters } from "@/content";
import { ChapterPage } from "@/components/chapter-page";
import { CourseShell, Sidebar } from "@/components/course-shell";

export function generateStaticParams() {
  return chapters.map((chapter) => ({ slug: chapter.slug }));
}

export default async function ChapterRoute({
  params
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const chapter = chapterBySlug.get(slug);

  if (!chapter) {
    notFound();
  }

  return (
    <CourseShell>
      <div className="grid gap-8 xl:grid-cols-[360px_minmax(0,1fr)]">
        <aside className="xl:sticky xl:top-24 xl:self-start">
          <Sidebar currentSlug={chapter.slug} />
        </aside>
        <ChapterPage chapter={chapter} />
      </div>
    </CourseShell>
  );
}
