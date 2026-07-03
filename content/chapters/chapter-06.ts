import type { Chapter } from "../types";

export const chapter06: Chapter = {
  slug: "chapter-06",
  title: "Patterns and Repetition",
  subtitle: "Build grids, stripes, and layered motifs from simple coordinate tricks.",
  learningGoals: [
    "Stack repeated shapes into richer patterns",
    "Use floor() and mod() to organize space",
    "Compose masks instead of painting directly",
    "Make patterns feel intentional instead of noisy"
  ],
  plainEnglishExplanation:
    "Once you can repeat coordinates, you can build whole pattern systems. Grids, stripes, and checkerboards are just the beginning. The trick is to layer simple rules until the result feels designed.",
  shaderConcepts: ["floor()", "mod()", "grid cells", "layered masks", "pattern composition"],
  interactiveDemos: [
    {
      id: "checker",
      title: "Checkerboard",
      explanation: "Split UV space into cells and alternate between two states.",
      previewType: "grid",
      fragmentShader: `
void main() {
  vec2 cell = floor(vUv * 8.0);
  float checker = mod(cell.x + cell.y, 2.0);
  gl_FragColor = vec4(vec3(checker), 1.0);
}
`.trim(),
      codePreview: ["vec2 cell = floor(vUv * 8.0);", "float checker = mod(cell.x + cell.y, 2.0);"],
      expectedVisual: "A clean black-and-white checkerboard."
    }
  ],
  exercises: [
    {
      type: "change-value",
      prompt: "Change the grid size and observe how the cells scale.",
      code: "vec2 cell = floor(vUv * 8.0);",
      targetValue: "grid size",
      suggestedValues: ["4.0", "8.0", "16.0"],
      expectedVisualChanges: ["Lower values make larger cells", "Higher values make smaller cells"]
    },
    {
      type: "fill-blank",
      prompt: "Finish the checkerboard formula.",
      code: "float checker = mod(cell.x + cell.y, ____);",
      blanks: ["____"],
      acceptedAnswers: ["2.0"],
      explanation: "mod(..., 2.0) alternates between 0 and 1."
    },
    {
      type: "code-comparison",
      prompt: "Which snippet creates repeating cells instead of a smooth gradient?",
      leftLabel: "Smooth",
      leftCode: "float value = vUv.x;",
      rightLabel: "Repeated",
      rightCode: "float value = fract(vUv.x * 8.0);",
      correctChoice: "right",
      explanation: "fract() creates repeating regions by keeping the decimal portion."
    }
  ],
  quizQuestions: [
    {
      prompt: "What does floor() do to a coordinate?",
      options: ["Rounds it down to the nearest whole number", "Makes it brighter", "Adds noise"],
      correctOption: "Rounds it down to the nearest whole number",
      explanation: "floor() is useful for making discrete cells."
    }
  ],
  recap: ["Repeated coordinates create patterns.", "floor() groups pixels into cells.", "mod() alternates between states."],
  checkpoint: {
    title: "Checkpoint: Build a pattern",
    summary: "You should be able to combine floor(), mod(), and fract() into a repeatable grid.",
    tasks: ["Make a 4x4 cell grid", "Alternate cells with mod()", "Compare that to a repeating stripe pattern"]
  },
  nextStep: { label: "Continue to Chapter 7", slug: "chapter-07" },
  miniChallenge: {
    prompt: "Create a grid of 16 cells and color every other cell white.",
    constraints: ["Use floor()", "Use mod()", "Keep the pattern crisp"],
    hints: ["Start with cell coordinates", "Alternate based on x + y"],
    exampleSolution: "float checker = mod(floor(vUv.x * 4.0) + floor(vUv.y * 4.0), 2.0);",
    successCriteria: ["The pattern reads as a grid", "Alternating cells are visible", "The result is procedural"]
  }
};

export default chapter06;
