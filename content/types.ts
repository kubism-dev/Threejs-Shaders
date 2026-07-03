export type PreviewType = "plane" | "sphere" | "blob" | "knot" | "image" | "grid" | "displaced-plane";

export type UniformControl = {
  name: string;
  type: "float" | "vec2" | "vec3" | "color" | "texture";
  control: "slider" | "color-picker" | "mouse" | "toggle" | "image-upload";
  min?: number;
  max?: number;
  step?: number;
  defaultValue: number | string | [number, number] | [number, number, number];
};

export type ShaderDemo = {
  id: string;
  title: string;
  explanation: string;
  previewType: PreviewType;
  vertexShader?: string;
  fragmentShader: string;
  uniforms?: UniformControl[];
  codePreview?: string[];
  expectedVisual: string;
};

export type ChangeValueExercise = {
  type: "change-value";
  prompt: string;
  code: string;
  targetValue: string;
  suggestedValues: string[];
  expectedVisualChanges: string[];
};

export type FillBlankExercise = {
  type: "fill-blank";
  prompt: string;
  code: string;
  blanks: string[];
  acceptedAnswers: string[];
  explanation: string;
  hint?: string;
};

export type PredictionExercise = {
  type: "prediction";
  prompt: string;
  code: string;
  options: string[];
  correctOption: string;
  explanation: string;
};

export type DebugExercise = {
  type: "debug";
  prompt: string;
  brokenCode: string;
  fixedCode: string;
  errorConcept: string;
  explanation: string;
};

export type CodeComparisonExercise = {
  type: "code-comparison";
  prompt: string;
  leftLabel: string;
  leftCode: string;
  rightLabel: string;
  rightCode: string;
  correctChoice: "left" | "right";
  explanation: string;
};

export type MiniChallenge = {
  prompt: string;
  constraints: string[];
  hints: string[];
  exampleSolution: string;
  successCriteria: string[];
};

export type Checkpoint = {
  title: string;
  summary: string;
  tasks: string[];
};

export type QuizQuestion = {
  prompt: string;
  options: string[];
  correctOption: string;
  explanation: string;
};

export type Exercise =
  | ChangeValueExercise
  | FillBlankExercise
  | PredictionExercise
  | DebugExercise
  | CodeComparisonExercise;

export type Chapter = {
  slug: string;
  title: string;
  subtitle: string;
  learningGoals: string[];
  plainEnglishExplanation: string;
  shaderConcepts: string[];
  interactiveDemos: ShaderDemo[];
  exercises: Exercise[];
  quizQuestions: QuizQuestion[];
  recap: string[];
  checkpoint?: Checkpoint;
  nextStep: {
    label: string;
    slug: string;
  };
  miniChallenge: MiniChallenge;
};
