import type { Chapter } from "../types";

export const chapter04: Chapter = {
  slug: "chapter-04",
  title: "Drawing Shapes with Math",
  subtitle: "Make circles, rings, and rectangles without images.",
  learningGoals: [
    "Use distance() to create circles",
    "Build soft edges with smoothstep()",
    "Create rings by subtracting masks",
    "Understand shapes as comparisons"
  ],
  plainEnglishExplanation:
    "Procedural shapes are just math talking to coordinates. If a pixel is close enough to the center, it is inside the circle. If it is between two distances, it becomes a ring. Once that clicks, shapes stop feeling magical.",
  shaderConcepts: ["distance()", "centering UVs", "circle mask", "rectangle mask", "ring mask"],
  interactiveDemos: [
    {
      id: "circle-mask",
      title: "Circle mask",
      explanation: "Compare each pixel's distance from the center to decide whether it is inside the shape.",
      previewType: "plane",
      fragmentShader: `
void main() {
  float d = distance(vUv, vec2(0.5));
  float circle = 1.0 - step(0.25, d);
  gl_FragColor = vec4(vec3(circle), 1.0);
}
`.trim(),
      codePreview: ["float d = distance(vUv, vec2(0.5));", "float circle = 1.0 - step(0.25, d);"],
      expectedVisual: "A hard-edged white circle on a black background."
    }
  ],
  exercises: [
    {
      type: "change-value",
      prompt: "Make the circle bigger or smaller by changing the radius.",
      code: "float circle = 1.0 - step(0.25, distance(vUv, vec2(0.5)));",
      targetValue: "radius",
      suggestedValues: ["0.15", "0.25", "0.35"],
      expectedVisualChanges: ["Lower values shrink the circle", "Higher values enlarge the circle"]
    },
    {
      type: "fill-blank",
      prompt: "Complete the distance call that centers the shape.",
      code: "float d = distance(vUv, ____);",
      blanks: ["____"],
      acceptedAnswers: ["vec2(0.5)", "vec2(0.5, 0.5)"],
      explanation: "vec2(0.5) places the center in the middle of the UV space."
    },
    {
      type: "prediction",
      prompt: "What happens when you use smoothstep() instead of step() on the circle edge?",
      code: "float circle = 1.0 - smoothstep(0.24, 0.26, d);",
      options: ["The edge gets softer", "The circle disappears", "The center moves"],
      correctOption: "The edge gets softer",
      explanation: "smoothstep creates a blur-like transition between two values."
    }
  ],
  quizQuestions: [
    {
      prompt: "How is a circle created in this lesson?",
      options: ["By comparing distance to a threshold", "By loading a circle texture", "By changing the camera"],
      correctOption: "By comparing distance to a threshold",
      explanation: "A shape becomes a mask through distance checks."
    }
  ],
  recap: ["distance() measures how far a pixel is from a point.", "Thresholds create shapes.", "smoothstep() softens edges."],
  checkpoint: {
    title: "Checkpoint: Draw a shape from scratch",
    summary: "You should be able to make a circle mask without looking anything up.",
    tasks: ["Center the UVs with vec2(0.5)", "Use distance() to measure from the center", "Switch step() to smoothstep() for a soft edge"]
  },
  nextStep: { label: "Continue to Chapter 5", slug: "chapter-05" },
  miniChallenge: {
    prompt: "Create a glowing dot with a soft edge in the center.",
    constraints: ["Use distance()", "Use smoothstep()", "Keep the center bright"],
    hints: ["Start with a circle mask", "Let the edge fade gradually"],
    exampleSolution: "float glow = 1.0 - smoothstep(0.0, 0.4, distance(vUv, vec2(0.5)));",
    successCriteria: ["The center is bright", "The edge fades softly", "The result feels like a glow"]
  }
};

export default chapter04;
