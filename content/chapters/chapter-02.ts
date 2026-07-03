import type { Chapter } from "../types";

export const chapter02: Chapter = {
  slug: "chapter-02",
  title: "UV Coordinates: The Shader Map",
  subtitle: "Learn how a shader knows where a pixel lives on a surface.",
  learningGoals: [
    "Read vUv.x and vUv.y as 0 to 1 coordinates",
    "Create gradients and flips with UV math",
    "Repeat coordinates with multiplication and fract()",
    "Understand why UVs are a map, not pixels"
  ],
  plainEnglishExplanation:
    "UV coordinates give every point on a surface a 2D address. Left to right is U, bottom to top is V. Once you can read UVs, you can make gradients, stripes, checkerboards, and many procedural patterns without any image files.",
  shaderConcepts: ["vUv", "vec2", "fract()", "step()", "coordinate flipping", "repetition"],
  interactiveDemos: [
    {
      id: "uv-gradient",
      title: "Horizontal gradient",
      explanation: "The shader turns the U coordinate into brightness, so the plane fades from dark to light.",
      previewType: "plane",
      fragmentShader: "void main() { gl_FragColor = vec4(vec3(vUv.x), 1.0); }",
      codePreview: ["float value = vUv.x;"],
      expectedVisual: "A left-to-right grayscale gradient."
    },
    {
      id: "uv-repeat",
      title: "Repeating stripes",
      explanation: "Multiply the UVs and keep only the decimal part to make the pattern repeat.",
      previewType: "plane",
      fragmentShader: `
uniform float uRepeats;

void main() {
  float stripes = fract(vUv.x * uRepeats);
  gl_FragColor = vec4(vec3(stripes), 1.0);
}
`.trim(),
      uniforms: [{ name: "uRepeats", type: "float", control: "slider", min: 1, max: 20, step: 1, defaultValue: 8 }],
      codePreview: ["float stripes = fract(vUv.x * 8.0);"],
      expectedVisual: "Vertical grayscale bands that repeat across the plane."
    }
  ],
  exercises: [
    {
      type: "change-value",
      prompt: "Change the repeat count and observe how the stripes compress.",
      code: "float stripes = fract(vUv.x * 4.0);",
      targetValue: "repeat count",
      suggestedValues: ["2.0", "8.0", "16.0"],
      expectedVisualChanges: ["Lower values make fewer stripes", "Higher values make more stripes"]
    },
    {
      type: "fill-blank",
      prompt: "Complete the horizontal gradient.",
      code: "float value = ____;",
      blanks: ["____"],
      acceptedAnswers: ["vUv.x"],
      explanation: "The x coordinate goes from 0 on the left to 1 on the right.",
      hint: "Use the horizontal UV coordinate."
    },
    {
      type: "prediction",
      prompt: "What happens if you replace vUv.x with vUv.y?",
      code: "float value = vUv.y;",
      options: [
        "The gradient becomes vertical.",
        "The gradient disappears.",
        "The plane becomes transparent."
      ],
      correctOption: "The gradient becomes vertical.",
      explanation: "vUv.y measures bottom-to-top instead of left-to-right."
    },
    {
      type: "code-comparison",
      prompt: "Which snippet creates a flipped vertical gradient?",
      leftLabel: "Snippet A",
      leftCode: "float value = vUv.y;",
      rightLabel: "Snippet B",
      rightCode: "float value = 1.0 - vUv.y;",
      correctChoice: "right",
      explanation: "Subtracting from 1.0 flips the coordinate."
    }
  ],
  quizQuestions: [
    {
      prompt: "What range do UV coordinates usually use?",
      options: ["0 to 1", "-100 to 100", "0 to 255"],
      correctOption: "0 to 1",
      explanation: "UVs are normalized coordinates on a surface."
    },
    {
      prompt: "What does fract() keep?",
      options: ["The integer part", "The decimal part", "The square root"],
      correctOption: "The decimal part",
      explanation: "fract() removes the integer portion and leaves the remainder."
    }
  ],
  recap: ["UVs are surface coordinates.", "vUv.x and vUv.y create gradients.", "fract() makes repetition."],
  checkpoint: {
    title: "Checkpoint: Read the map",
    summary: "You should now be able to sketch a gradient or repeated stripe pattern from memory.",
    tasks: ["Build a left-to-right gradient", "Flip it with 1.0 - vUv.y", "Make a repeating stripe with fract()"]
  },
  nextStep: { label: "Continue to Chapter 3", slug: "chapter-03" },
  miniChallenge: {
    prompt: "Make 8 vertical stripes using vUv.x, multiplication, and fract().",
    constraints: ["Use one fragment shader line if possible", "Keep it grayscale", "Show clear repetition"],
    hints: ["Try multiplying by 8.0", "Use fract() to keep the repeating part"],
    exampleSolution: "float stripes = fract(vUv.x * 8.0);",
    successCriteria: ["Eight repeated bands are visible", "The code uses vUv.x", "The pattern is driven by repetition"]
  }
};

export default chapter02;
