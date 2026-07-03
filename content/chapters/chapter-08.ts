import type { Chapter } from "../types";

export const chapter08: Chapter = {
  slug: "chapter-08",
  title: "Vertex Shaders",
  subtitle: "Move geometry before it is drawn.",
  learningGoals: [
    "Explain what the vertex shader changes",
    "Use position and projection matrices safely",
    "Displace geometry with waves",
    "Understand why subdivisions matter"
  ],
  plainEnglishExplanation:
    "The vertex shader is for shape, not color. It takes every point in a mesh and decides where that point should end up. If your geometry has enough points, you can bend it into waves, ripples, hills, or cloth-like motion.",
  shaderConcepts: ["position", "gl_Position", "modelViewMatrix", "projectionMatrix", "displacement"],
  interactiveDemos: [
    {
      id: "wave-plane",
      title: "Wave plane",
      explanation: "Move vertices up and down using a sine wave tied to the x coordinate.",
      previewType: "displaced-plane",
      vertexShader: `
uniform float uFrequency;
uniform float uTime;

void main() {
  vec3 newPosition = position;
  newPosition.z += sin(position.x * uFrequency + uTime) * 0.08;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(newPosition, 1.0);
}
`.trim(),
      fragmentShader: "void main() { gl_FragColor = vec4(0.2, 0.9, 0.7, 1.0); }",
      uniforms: [{ name: "uFrequency", type: "float", control: "slider", min: 1, max: 20, step: 0.1, defaultValue: 8 }],
      codePreview: ["newPosition.z += sin(position.x * uFrequency + uTime) * 0.08;"],
      expectedVisual: "A wavy plane that gets tighter or looser as the slider changes."
    }
  ],
  exercises: [
    {
      type: "change-value",
      prompt: "Increase the wave frequency and see how tightly the surface oscillates.",
      code: "newPosition.z += sin(position.x * uFrequency + uTime) * 0.08;",
      targetValue: "frequency",
      suggestedValues: ["4.0", "8.0", "20.0"],
      expectedVisualChanges: ["Lower values create broad waves", "Higher values create tighter waves"]
    },
    {
      type: "fill-blank",
      prompt: "Complete the vertex shader transform.",
      code: "gl_Position = projectionMatrix * modelViewMatrix * vec4(newPosition, ____);",
      blanks: ["____"],
      acceptedAnswers: ["1.0"],
      explanation: "Positions in clip space are represented as vec4 values with w = 1.0."
    },
    {
      type: "debug",
      prompt: "Fix the geometry mistake.",
      brokenCode: "newPosition.z += sin(position.x * 8.0) * 0.08; // using a plane with 1 segment",
      fixedCode: "Use a subdivided plane geometry so the wave has enough vertices to move.",
      errorConcept: "Not enough vertices",
      explanation: "A vertex shader can only move existing points. More segments mean smoother deformation."
    }
  ],
  quizQuestions: [
    {
      prompt: "What does the vertex shader modify?",
      options: ["Pixel colors", "Geometry points", "Browser fonts"],
      correctOption: "Geometry points",
      explanation: "It changes the shape before rasterization."
    }
  ],
  recap: ["Vertex shaders move points.", "Waves are math applied to position.", "Geometry needs enough vertices to deform well."],
  checkpoint: {
    title: "Checkpoint: Bend geometry on purpose",
    summary: "You should be able to explain why the same math looks smooth on one mesh and broken on another.",
    tasks: ["Displace a plane with sin()", "Change the frequency and describe the result", "Explain why subdivisions matter"]
  },
  nextStep: { label: "Continue to Chapter 9", slug: "chapter-09" },
  miniChallenge: {
    prompt: "Make the plane wobble gently instead of strongly.",
    constraints: ["Use sin()", "Keep the amplitude subtle", "Preserve the plane shape"],
    hints: ["Reduce the multiply factor", "Reduce the displacement amount"],
    exampleSolution: "newPosition.z += sin(position.x * uFrequency + uTime) * 0.02;",
    successCriteria: ["Motion is visible but subtle", "The plane still reads clearly", "The wave loops smoothly"]
  }
};

export default chapter08;
