"use client";

import { useMemo, useState } from "react";
import type { ReactNode } from "react";
import type { Exercise, QuizQuestion } from "@/content/types";
import { Panel } from "./primitives";
import { ChangeValuePreview, ShaderPreview } from "./shader-preview";

function ExerciseFrame({
  title,
  prompt,
  preview,
  children
}: {
  title: string;
  prompt: string;
  preview?: ReactNode;
  children: ReactNode;
}) {
  return (
    <Panel className="p-5">
      <div className="grid gap-5 xl:grid-cols-[minmax(0,1fr)_360px] xl:items-start">
        <div className="space-y-4">
          <p className="text-xs uppercase tracking-[0.28em] text-sky-300/70">{title}</p>
          <p className="mt-2 text-sm leading-6 text-slate-300">{prompt}</p>
          {children}
        </div>
        <div className="space-y-3">{preview}</div>
      </div>
    </Panel>
  );
}

export function ExerciseRenderer({ exercise }: { exercise: Exercise }) {
  if (exercise.type === "change-value") {
    return <ChangeValueExerciseCard exercise={exercise} />;
  }
  if (exercise.type === "fill-blank") {
    return <FillBlankExerciseCard exercise={exercise} />;
  }
  if (exercise.type === "prediction") {
    return <PredictionExerciseCard exercise={exercise} />;
  }
  if (exercise.type === "debug") {
    return <DebugExerciseCard exercise={exercise} />;
  }
  return <ComparisonExerciseCard exercise={exercise} />;
}

export function QuizCard({ question }: { question: QuizQuestion }) {
  return <QuizQuestionCard question={question} />;
}

function ChangeValueExerciseCard({
  exercise
}: {
  exercise: Extract<Exercise, { type: "change-value" }>;
}) {
  const [selected, setSelected] = useState(exercise.suggestedValues[0]);
  return (
    <ExerciseFrame
      title="Change the value"
      prompt={exercise.prompt}
      preview={<ChangeValuePreview exercise={exercise} selected={selected} />}
    >
      <pre className="overflow-x-auto rounded-2xl border border-white/[0.08] bg-[#07101d] p-4 text-sm leading-6 text-slate-100">
        <code>{exercise.code}</code>
      </pre>
      <div className="flex flex-wrap gap-2">
        {exercise.suggestedValues.map((value) => (
          <button
            key={value}
            type="button"
            onClick={() => setSelected(value)}
            className={[
              "rounded-full border px-4 py-2 text-sm transition",
              selected === value
                ? "border-sky-300/40 bg-sky-400/15 text-white"
                : "border-white/10 bg-white/5 text-slate-300 hover:bg-white/[0.08]"
            ].join(" ")}
          >
            {value}
          </button>
        ))}
      </div>
      <div className="rounded-2xl border border-white/[0.08] bg-white/[0.03] p-4 text-sm text-slate-300">
        <p className="text-slate-200">Selected: {selected}</p>
        <p className="mt-2">What you should notice: {exercise.expectedVisualChanges.join(". ")}</p>
      </div>
    </ExerciseFrame>
  );
}

function FillBlankExerciseCard({
  exercise
}: {
  exercise: Extract<Exercise, { type: "fill-blank" }>;
}) {
  const [answer, setAnswer] = useState("");
  const [result, setResult] = useState<"idle" | "correct" | "try-again">("idle");
  const normalized = answer.replace(/\s+/g, "").toLowerCase();
  const isCorrect = useMemo(
    () => exercise.acceptedAnswers.some((candidate) => candidate.replace(/\s+/g, "").toLowerCase() === normalized),
    [exercise.acceptedAnswers, normalized]
  );

  return (
    <ExerciseFrame title="Fill in the blank" prompt={exercise.prompt} preview={<ShaderPreview preset="gradient" />}>
      <pre className="overflow-x-auto rounded-2xl border border-white/[0.08] bg-[#07101d] p-4 text-sm leading-6 text-slate-100">
        <code>{exercise.code}</code>
      </pre>
      <div className="flex flex-wrap items-center gap-3">
        <input
          value={answer}
          onChange={(event) => setAnswer(event.target.value)}
          placeholder="Type the missing code"
          className="min-w-[240px] flex-1 rounded-full border border-white/10 bg-black/20 px-4 py-2.5 text-sm text-white outline-none placeholder:text-slate-500 focus:border-sky-300/40"
        />
        <button
          type="button"
          onClick={() => setResult(isCorrect ? "correct" : "try-again")}
          className="rounded-full border border-sky-300/30 bg-sky-400/15 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-sky-400/20"
        >
          Check
        </button>
      </div>
      {result !== "idle" ? (
        <div className="rounded-2xl border border-white/[0.08] bg-white/[0.03] p-4 text-sm text-slate-300">
          {result === "correct" ? (
            <p className="text-emerald-300">Correct. {exercise.explanation}</p>
          ) : (
            <div className="space-y-2">
              <p className="text-amber-300">Not quite yet.</p>
              {exercise.hint ? <p>Hint: {exercise.hint}</p> : null}
            </div>
          )}
        </div>
      ) : null}
    </ExerciseFrame>
  );
}

function PredictionExerciseCard({
  exercise
}: {
  exercise: Extract<Exercise, { type: "prediction" }>;
}) {
  const [choice, setChoice] = useState<string | null>(null);
  const correct = choice === exercise.correctOption;

  return (
    <ExerciseFrame title="Predict" prompt={exercise.prompt} preview={<ShaderPreview preset="stripes" />}>
      <pre className="overflow-x-auto rounded-2xl border border-white/[0.08] bg-[#07101d] p-4 text-sm leading-6 text-slate-100">
        <code>{exercise.code}</code>
      </pre>
      <div className="grid gap-2">
        {exercise.options.map((option) => (
          <button
            key={option}
            type="button"
            onClick={() => setChoice(option)}
            className={[
              "rounded-2xl border px-4 py-3 text-left text-sm transition",
              choice === option
                ? "border-sky-300/40 bg-sky-400/15 text-white"
                : "border-white/10 bg-white/[0.03] text-slate-300 hover:bg-white/[0.05]"
            ].join(" ")}
          >
            {option}
          </button>
        ))}
      </div>
      {choice ? (
        <div className="rounded-2xl border border-white/[0.08] bg-white/[0.03] p-4 text-sm">
          <p className={correct ? "text-emerald-300" : "text-amber-300"}>
            {correct ? "Yes, that is the right prediction." : "Not quite."}
          </p>
          <p className="mt-2 text-slate-300">{exercise.explanation}</p>
        </div>
      ) : null}
    </ExerciseFrame>
  );
}

function QuizQuestionCard({ question }: { question: QuizQuestion }) {
  const [choice, setChoice] = useState<string | null>(null);
  const correct = choice === question.correctOption;

  return (
    <ExerciseFrame title="Quiz" prompt={question.prompt} preview={<ShaderPreview preset="circle" />}>
      <div className="grid gap-2">
        {question.options.map((option) => (
          <button
            key={option}
            type="button"
            onClick={() => setChoice(option)}
            className={[
              "rounded-2xl border px-4 py-3 text-left text-sm transition",
              choice === option
                ? "border-sky-300/40 bg-sky-400/15 text-white"
                : "border-white/10 bg-white/[0.03] text-slate-300 hover:bg-white/[0.05]"
            ].join(" ")}
          >
            {option}
          </button>
        ))}
      </div>
      {choice ? (
        <div className="rounded-2xl border border-white/[0.08] bg-white/[0.03] p-4 text-sm">
          <p className={correct ? "text-emerald-300" : "text-amber-300"}>
            {correct ? "Correct." : "Not quite."}
          </p>
          <p className="mt-2 text-slate-300">{question.explanation}</p>
        </div>
      ) : null}
    </ExerciseFrame>
  );
}

function DebugExerciseCard({
  exercise
}: {
  exercise: Extract<Exercise, { type: "debug" }>;
}) {
  const [showFix, setShowFix] = useState(false);
  return (
    <ExerciseFrame title="Debug the shader" prompt={exercise.prompt} preview={<ShaderPreview preset="wave" />}>
      <div className="grid gap-3 md:grid-cols-2">
        <div className="rounded-2xl border border-rose-400/15 bg-rose-500/5 p-4">
          <p className="text-xs uppercase tracking-[0.25em] text-rose-200/70">Broken</p>
          <pre className="mt-3 overflow-x-auto text-sm leading-6 text-rose-100">
            <code>{exercise.brokenCode}</code>
          </pre>
        </div>
        <div className="rounded-2xl border border-emerald-400/15 bg-emerald-500/5 p-4">
          <p className="text-xs uppercase tracking-[0.25em] text-emerald-200/70">Fixed idea</p>
          <pre className="mt-3 overflow-x-auto text-sm leading-6 text-emerald-100">
            <code>{showFix ? exercise.fixedCode : "Click to reveal the fix."}</code>
          </pre>
        </div>
      </div>
      <button
        type="button"
        onClick={() => setShowFix((value) => !value)}
        className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-200 transition hover:bg-white/[0.08]"
      >
        {showFix ? "Hide fix" : "Reveal fix"}
      </button>
      <div className="rounded-2xl border border-white/[0.08] bg-white/[0.03] p-4 text-sm text-slate-300">
        <p className="text-slate-200">{exercise.errorConcept}</p>
        <p className="mt-2">{exercise.explanation}</p>
      </div>
    </ExerciseFrame>
  );
}

function ComparisonExerciseCard({
  exercise
}: {
  exercise: Extract<Exercise, { type: "code-comparison" }>;
}) {
  const [choice, setChoice] = useState<"left" | "right" | null>(null);
  const correct = choice === exercise.correctChoice;
  return (
    <ExerciseFrame title="Compare code" prompt={exercise.prompt} preview={<ShaderPreview preset="texture" />}>
      <div className="grid gap-3 md:grid-cols-2">
        <button
          type="button"
          onClick={() => setChoice("left")}
          className={[
            "rounded-2xl border p-4 text-left transition",
            choice === "left" ? "border-sky-300/40 bg-sky-400/10" : "border-white/10 bg-white/[0.03] hover:bg-white/[0.05]"
          ].join(" ")}
        >
          <p className="text-xs uppercase tracking-[0.25em] text-slate-500">{exercise.leftLabel}</p>
          <pre className="mt-3 overflow-x-auto text-sm leading-6 text-slate-100">
            <code>{exercise.leftCode}</code>
          </pre>
        </button>
        <button
          type="button"
          onClick={() => setChoice("right")}
          className={[
            "rounded-2xl border p-4 text-left transition",
            choice === "right" ? "border-sky-300/40 bg-sky-400/10" : "border-white/10 bg-white/[0.03] hover:bg-white/[0.05]"
          ].join(" ")}
        >
          <p className="text-xs uppercase tracking-[0.25em] text-slate-500">{exercise.rightLabel}</p>
          <pre className="mt-3 overflow-x-auto text-sm leading-6 text-slate-100">
            <code>{exercise.rightCode}</code>
          </pre>
        </button>
      </div>
      {choice ? (
        <div className="rounded-2xl border border-white/[0.08] bg-white/[0.03] p-4 text-sm">
          <p className={correct ? "text-emerald-300" : "text-amber-300"}>{correct ? "Correct." : "Not this one."}</p>
          <p className="mt-2 text-slate-300">{exercise.explanation}</p>
        </div>
      ) : null}
    </ExerciseFrame>
  );
}
