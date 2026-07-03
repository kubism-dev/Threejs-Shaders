import type { Chapter } from "../types";

export const chapter03: Chapter = {
  slug: "chapter-03",
  title: "Color Math",
  subtitle: "Blend colors, create masks, and soften edges.",
  learningGoals: [
    "Treat RGB as numbers",
    "Use mix() to blend colors",
    "Use step() for hard thresholds",
    "Use smoothstep() for soft transitions"
  ],
  plainEnglishExplanation:
    "Color in shaders is just math. Once you understand that, you can blend palettes, carve masks out of gradients, and create soft edges for everything from UI highlights to glowing shapes.",
  shaderConcepts: ["vec3 color", "mix()", "step()", "smoothstep()", "masks", "thresholds"],
  interactiveDemos: [
    {
      id: "mix-colors",
      title: "Two color blend",
      explanation: "mix() moves between two colors based on a number from 0 to 1.",
      previewType: "sphere",
      fragmentShader: `
void main() {
  vec3 colorA = vec3(1.0, 0.1, 0.1);
  vec3 colorB = vec3(0.1, 0.2, 1.0);
  vec3 color = mix(colorA, colorB, vUv.x);
  gl_FragColor = vec4(color, 1.0);
}
`.trim(),
      codePreview: ["vec3 color = mix(colorA, colorB, vUv.x);"],
      expectedVisual: "A horizontal blend between warm red and cool blue across a sphere."
    }
  ],
  exercises: [
    {
      type: "change-value",
      prompt: "Move the blend factor and watch the transition shift.",
      code: "vec3 color = mix(colorA, colorB, vUv.x);",
      targetValue: "blend factor",
      suggestedValues: ["vUv.x", "vUv.y", "0.5"],
      expectedVisualChanges: ["vUv.x blends left to right", "vUv.y blends bottom to top", "0.5 creates a flat midpoint mix"]
    },
    {
      type: "fill-blank",
      prompt: "Complete the hard edge mask.",
      code: "float mask = step(____, vUv.x);",
      blanks: ["____"],
      acceptedAnswers: ["0.5"],
      explanation: "step() switches from 0 to 1 at the edge."
    },
    {
      type: "prediction",
      prompt: "Which function gives a softer edge?",
      code: "smoothstep(0.4, 0.6, vUv.x);",
      options: ["step()", "smoothstep()", "fract()"],
      correctOption: "smoothstep()",
      explanation: "smoothstep creates a gradual transition instead of a sharp cut."
    },
    {
      type: "debug",
      prompt: "Fix the color type mismatch.",
      brokenCode: "vec3 color = vec4(1.0, 0.0, 0.0, 1.0);",
      fixedCode: "vec3 color = vec3(1.0, 0.0, 0.0);",
      errorConcept: "Too many vector components",
      explanation: "A vec3 cannot store four values."
    }
  ],
  quizQuestions: [
    {
      prompt: "What does mix() do?",
      options: ["Combines two values by a blend factor", "Creates random numbers", "Draws circles"],
      correctOption: "Combines two values by a blend factor",
      explanation: "mix() interpolates between values."
    }
  ],
  recap: ["RGB channels are numbers.", "mix() blends between values.", "step() is hard, smoothstep() is soft."],
  nextStep: { label: "Continue to Chapter 4", slug: "chapter-04" },
  miniChallenge: {
    prompt: "Build a two-color split background with a sharp vertical center line.",
    constraints: ["Use step()", "Mix two colors", "Keep alpha opaque"],
    hints: ["Use vUv.x as the split axis", "Try mixing with a mask"],
    exampleSolution: "vec3 color = mix(colorA, colorB, step(0.5, vUv.x));",
    successCriteria: ["The image splits in the middle", "Both colors are visible", "The edge is sharp"]
  }
};

export default chapter03;
