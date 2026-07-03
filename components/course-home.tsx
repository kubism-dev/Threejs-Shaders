import { chapters, courseSubtitle, courseTitle } from "@/content";
import { ChapterCard } from "./chapter-card";
import { Panel, PrimaryLink, SectionTitle } from "./primitives";
import { Badge } from "./ui/badge";

export function CourseHome() {
  const checkpointChapters = chapters.filter((chapter) => chapter.checkpoint);

  return (
    <div className="space-y-14">
      <section className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
        <div className="space-y-6">
          <Badge className="border-slate-800 bg-slate-900 px-4 py-2 text-[10px] uppercase tracking-[0.28em] text-sky-300/80">
            Interactive Three.js shader course
          </Badge>
          <div className="space-y-5">
            <h1 className="max-w-3xl text-4xl font-semibold tracking-tight text-white md:text-6xl">
              {courseTitle}
            </h1>
            <p className="max-w-2xl text-base leading-7 text-slate-300 md:text-lg">{courseSubtitle}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <PrimaryLink href="/course/chapter-01">Start Chapter 1</PrimaryLink>
            <a
              href="#chapters"
              className="inline-flex items-center justify-center rounded-full border border-white/10 bg-white/5 px-5 py-2.5 text-sm font-medium text-slate-100 transition hover:border-white/20 hover:bg-white/[0.08]"
            >
              Explore chapters
            </a>
          </div>
        </div>
        <Panel className="p-6">
          <SectionTitle
            eyebrow="Course promise"
            title="Shader intuition, not shader overwhelm"
            description="Every chapter uses tiny edits, visual feedback, and prediction moments so learners can feel how GLSL behaves before they ever try to memorize it."
          />
          <div className="mt-6 space-y-3">
            <div className="rounded-2xl border border-white/5 bg-white/[0.03] p-4">
              <p className="text-xs uppercase tracking-[0.28em] text-slate-500">Build path</p>
              <div className="mt-3 grid gap-3 text-sm md:grid-cols-3">
                <div className="rounded-2xl border border-white/5 bg-black/15 p-3">
                  <p className="text-slate-400">01-04</p>
                  <p className="mt-1 text-slate-100">Learn the language, UVs, and shape math.</p>
                </div>
                <div className="rounded-2xl border border-white/5 bg-black/15 p-3">
                  <p className="text-slate-400">05-09</p>
                  <p className="mt-1 text-slate-100">Animate, repeat, roughen, and bend surfaces.</p>
                </div>
                <div className="rounded-2xl border border-white/5 bg-black/15 p-3">
                  <p className="text-slate-400">10-12</p>
                  <p className="mt-1 text-slate-100">Build and finish a real 3D shader object.</p>
                </div>
              </div>
            </div>
            <dl className="grid grid-cols-2 gap-4 text-sm">
              <div className="rounded-2xl border border-white/5 bg-white/[0.03] p-4">
                <dt className="text-slate-400">Chapters</dt>
                <dd className="mt-2 text-2xl font-semibold text-white">12</dd>
              </div>
              <div className="rounded-2xl border border-white/5 bg-white/[0.03] p-4">
                <dt className="text-slate-400">Format</dt>
                <dd className="mt-2 text-2xl font-semibold text-white">Visual</dd>
              </div>
              <div className="rounded-2xl border border-white/5 bg-white/[0.03] p-4">
                <dt className="text-slate-400">Stack</dt>
                <dd className="mt-2 text-2xl font-semibold text-white">Three.js</dd>
              </div>
              <div className="rounded-2xl border border-white/5 bg-white/[0.03] p-4">
                <dt className="text-slate-400">Mode</dt>
                <dd className="mt-2 text-2xl font-semibold text-white">Hands-on</dd>
              </div>
            </dl>
          </div>
        </Panel>
      </section>

      <section className="space-y-6">
        <SectionTitle
          eyebrow="Learning rhythm"
          title="A built-in cycle of learn, check, and build"
          description="The course now has explicit checkpoints so learners can pause, rebuild from memory, and feel the shape of progress before moving on."
        />
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {checkpointChapters.map((chapter) => (
            <Panel key={chapter.slug} className="p-5">
              <p className="text-xs uppercase tracking-[0.3em] text-amber-300/70">{chapter.checkpoint?.title}</p>
              <h3 className="mt-2 text-lg font-semibold text-white">{chapter.title}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-300">{chapter.checkpoint?.summary}</p>
            </Panel>
          ))}
        </div>
      </section>

      <section id="chapters" className="space-y-6">
          <SectionTitle
            eyebrow="Course map"
            title="A gentle path from first color to a finished 3D relic"
            description="The early chapters focus on intuition, then the lessons layer in UVs, math, shapes, time, patterns, noise, geometry, textures, and a real final object."
          />
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {chapters.map((chapter, index) => (
            <ChapterCard key={chapter.slug} chapter={chapter} index={index} />
          ))}
        </div>
      </section>
    </div>
  );
}
