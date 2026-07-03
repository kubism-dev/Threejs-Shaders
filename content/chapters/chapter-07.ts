import type { Chapter } from "../types";

export const chapter07: Chapter = {
  slug: "chapter-07",
  title: "Noise and Organic Randomness",
  subtitle: "Turn neat patterns into living surfaces.",
  learningGoals: [
    "Understand pseudo-randomness and noise",
    "Use noise as a mask",
    "Animate noise by moving coordinates",
    "Create organic shapes and grain"
  ],
  plainEnglishExplanation:
    "Noise is controlled randomness. It gives shaders a natural feel by introducing detail that is not perfectly regular. That is how you move from simple math patterns to clouds, fire, water, and rough surfaces.",
  shaderConcepts: ["hash functions", "value noise", "animated noise", "organic masks"],
  interactiveDemos: [
    {
      id: "grain",
      title: "Organic blob",
      explanation: "A tiny random function can roughen a mesh into something that feels alive.",
      previewType: "blob",
      vertexShader: `
uniform float uTime;
uniform float uStrength;

varying vec2 vUv;
varying float vNoise;

float random(vec3 p) {
  return fract(sin(dot(p, vec3(12.9898, 78.233, 37.719))) * 43758.5453123);
}

void main() {
  vUv = uv;
  float n = random(position + vec3(uTime * 0.35));
  vNoise = n;
  vec3 newPosition = position + normal * (n - 0.5) * uStrength;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(newPosition, 1.0);
}
`.trim(),
      fragmentShader: `
varying vec2 vUv;
varying float vNoise;

void main() {
  vec3 colorA = vec3(0.12, 0.78, 0.94);
  vec3 colorB = vec3(0.94, 0.36, 0.76);
  vec3 color = mix(colorA, colorB, vNoise);
  gl_FragColor = vec4(color, 1.0);
}
`.trim(),
      uniforms: [{ name: "uStrength", type: "float", control: "slider", min: 0.05, max: 0.45, step: 0.01, defaultValue: 0.22 }],
      codePreview: ["vec3 newPosition = position + normal * (n - 0.5) * uStrength;"],
      expectedVisual: "An organic blob that breathes and shifts as the strength slider changes."
    }
  ],
  exercises: [
    {
      type: "change-value",
      prompt: "Change the displacement strength and see the blob become smoother or wilder.",
      code: "vec3 newPosition = position + normal * (n - 0.5) * uStrength;",
      targetValue: "displacement strength",
      suggestedValues: ["0.08", "0.22", "0.40"],
      expectedVisualChanges: ["Lower values keep the shape rounder", "Higher values make the surface more irregular"]
    },
    {
      type: "fill-blank",
      prompt: "Use the displacement amount in the vertex shader.",
      code: "vec3 newPosition = position + normal * (n - 0.5) * ____;",
      blanks: ["____"],
      acceptedAnswers: ["uStrength"],
      explanation: "The strength uniform controls how far the blob can move from its base shape."
    },
    {
      type: "prediction",
      prompt: "What happens if you add time to the noise coordinates?",
      code: "random(position + vec3(uTime * 0.35))",
      options: ["The blob animates", "The blob becomes a flat plane", "The shader stops working"],
      correctOption: "The blob animates",
      explanation: "Moving the coordinates changes the sampled noise over time."
    }
  ],
  quizQuestions: [
    {
      prompt: "Why is noise more useful than raw randomness for visuals?",
      options: ["It has structure and continuity", "It always returns 1.0", "It only works on textures"],
      correctOption: "It has structure and continuity",
      explanation: "Noise feels organic because nearby values tend to relate to each other."
    }
  ],
  recap: ["Noise adds organic variation.", "Pseudo-random values are deterministic by coordinate.", "Moving the coordinates animates the pattern."],
  nextStep: { label: "Continue to Chapter 8", slug: "chapter-08" },
  miniChallenge: {
    prompt: "Use noise to carve out a blob-like shape.",
    constraints: ["Use a distance field", "Use a noise value as an offset", "Keep the edges soft"],
    hints: ["Start with a circle", "Let noise perturb the radius"],
    exampleSolution: "vec3 newPosition = position + normal * (n - 0.5) * uStrength;",
    successCriteria: ["The shape feels organic", "Noise affects the contour", "The edge remains readable"]
  }
};

export default chapter07;
