import type { Chapter } from "../types";

export const chapter10: Chapter = {
  slug: "chapter-10",
  title: "Final Project: Build the object",
  subtitle: "Turn the earlier lessons into a real 3D shader form.",
  learningGoals: [
    "Turn shader ideas into a tangible 3D object",
    "Use vertex displacement to establish form",
    "Connect color, motion, and shape into one asset",
    "Prepare the piece for lighting and polish"
  ],
  plainEnglishExplanation:
    "This is where the course stops feeling like isolated tricks and starts feeling like construction. You begin with a real 3D shape, push and bend it with shader math, and shape it into something that feels like an object you could hold in your hand.",
  shaderConcepts: ["composition", "object form", "vertex displacement", "interactive art direction"],
  interactiveDemos: [
    {
      id: "artifact-base",
      title: "Starting form",
      explanation: "A displaced blob gives the final project a real shape to build on.",
      previewType: "blob",
      vertexShader: `
uniform float uTime;
uniform float uBloat;

varying vec2 vUv;
varying float vHeight;

void main() {
  vUv = uv;
  float wave = sin(position.y * 6.0 + uTime) * 0.5 + 0.5;
  vHeight = wave;
  vec3 newPosition = position + normal * (wave - 0.5) * uBloat;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(newPosition, 1.0);
}
`.trim(),
      fragmentShader: `
varying vec2 vUv;
varying float vHeight;

void main() {
  vec3 shadow = vec3(0.05, 0.08, 0.16);
  vec3 light = vec3(0.22, 0.76, 1.0);
  vec3 color = mix(shadow, light, vHeight);
  gl_FragColor = vec4(color, 1.0);
}
`.trim(),
      uniforms: [{ name: "uBloat", type: "float", control: "slider", min: 0.04, max: 0.32, step: 0.01, defaultValue: 0.14 }],
      codePreview: ["vec3 newPosition = position + normal * (wave - 0.5) * uBloat;"],
      expectedVisual: "A soft 3D blob that shifts from dark to bright as it breathes."
    }
  ],
  exercises: [
    {
      type: "prediction",
      prompt: "Which part gives a shader project its physical silhouette?",
      code: "position + normal * displacement",
      options: ["Vertex displacement", "A color picker", "A file name"],
      correctOption: "Vertex displacement",
      explanation: "The vertex shader changes the actual shape before color is applied."
    },
    {
      type: "fill-blank",
      prompt: "Complete the 3D displacement line.",
      code: "vec3 newPosition = position + normal * (wave - 0.5) * ____;",
      blanks: ["____"],
      acceptedAnswers: ["uBloat"],
      explanation: "The bloat uniform controls how far the object can swell and shrink."
    }
  ],
  quizQuestions: [
    {
      prompt: "What is the biggest goal of the final project?",
      options: ["Turn the lessons into one believable 3D object", "Avoid all uniforms", "Use only text"],
      correctOption: "Turn the lessons into one believable 3D object",
      explanation: "The final project should feel like a finished shader artifact."
    }
  ],
  recap: ["Final shaders are systems, not isolated tricks.", "Shape comes from the vertex stage.", "A real object makes the lesson feel tangible."],
  checkpoint: {
    title: "Checkpoint: Start the object",
    summary: "You should be able to describe the shape, surface, and motion of the final asset before polishing it.",
    tasks: ["Name the final object", "Describe the base silhouette", "Choose one motion source for the form"]
  },
  nextStep: { label: "Continue to Chapter 11", slug: "chapter-11" },
  miniChallenge: {
    prompt: "Decide what your final object should feel like before adding color.",
    constraints: ["Name the object", "Choose one shape source", "Describe the motion in one sentence"],
    hints: ["Think orb, crystal, relic, or shell", "Keep the silhouette simple"],
    exampleSolution: "A floating blob that pulses gently and swells around the edges.",
    successCriteria: ["The object is easy to imagine", "The shape is specific", "The project could be built from the course tools"]
  }
};

export default chapter10;
