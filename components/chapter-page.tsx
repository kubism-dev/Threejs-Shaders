import type { Chapter } from "@/content/types";
import { Panel, SectionTitle, SecondaryLink } from "./primitives";
import { ShaderPlayground } from "./shader-playground";
import { ExerciseRenderer, QuizCard } from "./exercises";

export function ChapterPage({ chapter }: { chapter: Chapter }) {
  const nextHref = chapter.nextStep.slug ? `/course/${chapter.nextStep.slug}` : "/course";
  return (
    <div className="space-y-8">
      <Panel className="p-6 md:p-8">
        <div className="grid gap-8 xl:grid-cols-[0.95fr_1.05fr] xl:items-start">
          <div className="space-y-5">
            <p className="text-xs uppercase tracking-[0.3em] text-sky-300/70">Chapter {chapter.slug.replace("chapter-", "")}</p>
            <h1 className="text-3xl font-semibold tracking-tight text-white md:text-5xl">{chapter.title}</h1>
            <p className="max-w-xl text-base leading-7 text-slate-300">{chapter.subtitle}</p>
            <div className="flex flex-wrap gap-3">
              <SecondaryLink href="/course">Back to course</SecondaryLink>
              <SecondaryLink href={nextHref}>{chapter.nextStep.label}</SecondaryLink>
            </div>
          </div>
          <div className="rounded-3xl border border-white/[0.08] bg-white/[0.03] p-5">
            <p className="text-xs uppercase tracking-[0.28em] text-slate-500">What you will learn</p>
            <ul className="mt-4 space-y-3 text-sm leading-6 text-slate-300">
              {chapter.learningGoals.map((goal) => (
                <li key={goal} className="flex gap-3">
                  <span className="mt-1 h-2.5 w-2.5 rounded-full bg-sky-400/80" />
                  <span>{goal}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Panel>

      <section className="grid gap-6 xl:grid-cols-[0.95fr_1.05fr]">
        <div className="space-y-6">
          <SectionTitle
            eyebrow="Concept"
            title="Plain English explanation"
            description={chapter.plainEnglishExplanation}
          />
          <Panel className="p-6">
            <p className="text-sm uppercase tracking-[0.28em] text-slate-500">Shader concepts</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {chapter.shaderConcepts.map((concept) => (
                <span key={concept} className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-sm text-slate-200">
                  {concept}
                </span>
              ))}
            </div>
          </Panel>
          {chapter.checkpoint ? (
            <Panel className="p-6">
              <p className="text-xs uppercase tracking-[0.28em] text-amber-300/70">Checkpoint</p>
              <h3 className="mt-3 text-xl font-semibold text-white">{chapter.checkpoint.title}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-300">{chapter.checkpoint.summary}</p>
              <ul className="mt-4 space-y-2 text-sm leading-6 text-slate-300">
                {chapter.checkpoint.tasks.map((task) => (
                  <li key={task} className="flex gap-3">
                    <span className="mt-2 h-2 w-2 rounded-full bg-amber-300/80" />
                    <span>{task}</span>
                  </li>
                ))}
              </ul>
            </Panel>
          ) : null}
        </div>
        <div className="space-y-4">
          {chapter.interactiveDemos.map((demo) => (
            <ShaderPlayground key={demo.id} demo={demo} />
          ))}
        </div>
      </section>

      <section className="space-y-6">
        <SectionTitle
          eyebrow="Exercises"
          title="Move from observation to action"
          description="Each task keeps the code small and the feedback immediate, then checks whether you can rebuild it without the demo."
        />
        <div className="grid gap-4">
          {chapter.exercises.map((exercise, index) => (
            <ExerciseRenderer key={`${chapter.slug}-${index}`} exercise={exercise} />
          ))}
        </div>
      </section>

      <section className="space-y-6">
        <SectionTitle
          eyebrow="Quiz"
          title="Quick check"
          description="These short questions help confirm the mental model before moving on."
        />
        <div className="grid gap-4">
          {chapter.quizQuestions.map((question) => (
            <QuizCard key={question.prompt} question={question} />
          ))}
        </div>
      </section>

      <section className="grid gap-6 xl:grid-cols-[0.9fr_1.1fr]">
        <Panel className="p-6">
          <p className="text-xs uppercase tracking-[0.28em] text-slate-500">Recap</p>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-slate-300">
            {chapter.recap.map((item) => (
              <li key={item} className="flex gap-3">
                <span className="mt-1 h-2 w-2 rounded-full bg-white/40" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </Panel>
        <Panel className="p-6">
          <p className="text-xs uppercase tracking-[0.28em] text-slate-500">Mini challenge</p>
          <p className="mt-3 text-base leading-7 text-slate-100">{chapter.miniChallenge.prompt}</p>
          <div className="mt-4 space-y-2 text-sm leading-6 text-slate-300">
            {chapter.miniChallenge.successCriteria.map((item) => (
              <div key={item} className="rounded-2xl border border-white/[0.08] bg-white/[0.03] px-4 py-3">
                {item}
              </div>
            ))}
          </div>
          <div className="mt-5">
            <SecondaryLink href={nextHref}>{chapter.nextStep.label}</SecondaryLink>
          </div>
        </Panel>
      </section>
    </div>
  );
}
