import type { Chapter } from "../types";

export const chapter12: Chapter = {
  slug: "chapter-12",
  title: "Final Reveal: The Shader Relic",
  subtitle: "Combine shape, light, motion, and color into a finished 3D object.",
  learningGoals: [
    "Blend every previous concept into one object",
    "Use time and mouse input as subtle polish, not distraction",
    "Choose a final palette with intention",
    "Finish with something that feels built, not just demonstrated"
  ],
  plainEnglishExplanation:
    "This chapter is the payoff. The object has a shape, a surface, a pulse, and a glow. The goal is not to show off every trick at once. It is to make one cohesive thing that looks like it belongs on a desk, a pedestal, or a poster.",
  shaderConcepts: ["final composition", "mouse glow", "palette design", "surface polish", "hero object"],
  interactiveDemos: [
    {
      id: "shader-relic",
      title: "Shader relic",
      explanation: "A finished knot combines displacement, rim light, and color control into one hero object.",
      previewType: "knot",
      vertexShader: `
uniform float uTime;
uniform float uPulse;

varying vec2 vUv;
varying vec3 vNormal;
varying vec3 vWorldPosition;
varying float vWave;

void main() {
  vUv = uv;
  float wave = sin(position.y * 8.0 + uTime * 1.8) * 0.5 + 0.5;
  vWave = wave;
  vec3 newPosition = position + normal * (wave - 0.5) * uPulse;
  vec4 worldPosition = modelMatrix * vec4(newPosition, 1.0);
  vWorldPosition = worldPosition.xyz;
  vNormal = normalize(normalMatrix * normal);
  gl_Position = projectionMatrix * viewMatrix * worldPosition;
}
`.trim(),
      fragmentShader: `
uniform vec3 uBaseColor;
uniform vec3 uAccentColor;

varying vec2 vUv;
varying vec3 vNormal;
varying vec3 vWorldPosition;
varying float vWave;

void main() {
  vec3 viewDir = normalize(cameraPosition - vWorldPosition);
  float rim = pow(1.0 - max(dot(normalize(vNormal), viewDir), 0.0), 2.4);
  float band = smoothstep(0.1, 0.9, vUv.y);
  float glow = clamp(rim + band * 0.22 + vWave * 0.18, 0.0, 1.0);
  vec3 color = mix(uBaseColor, uAccentColor, glow);
  gl_FragColor = vec4(color, 1.0);
}
`.trim(),
      uniforms: [
        { name: "uPulse", type: "float", control: "slider", min: 0.02, max: 0.28, step: 0.01, defaultValue: 0.1 },
        { name: "uBaseColor", type: "vec3", control: "color-picker", defaultValue: [0.03, 0.06, 0.14] },
        { name: "uAccentColor", type: "vec3", control: "color-picker", defaultValue: [0.16, 0.88, 1.0] }
      ],
      codePreview: ["float glow = clamp(rim + band * 0.22 + vWave * 0.18, 0.0, 1.0);"],
      expectedVisual: "A finished 3D shader relic with motion, depth, and a polished neon surface."
    }
  ],
  exercises: [
    {
      type: "change-value",
      prompt: "Change the pulse amount and see how the final object becomes calmer or more alive.",
      code: "vec3 newPosition = position + normal * (wave - 0.5) * uPulse;",
      targetValue: "pulse amount",
      suggestedValues: ["0.04", "0.10", "0.24"],
      expectedVisualChanges: ["Lower values keep the object controlled", "Higher values make the surface feel more animated"]
    },
    {
      type: "fill-blank",
      prompt: "Complete the final glow line.",
      code: "float glow = clamp(rim + band * 0.22 + vWave * ____ , 0.0, 1.0);",
      blanks: ["____"],
      acceptedAnswers: ["0.18"],
      explanation: "A small extra wave contribution keeps the object lively without overpowering the rim."
    },
    {
      type: "code-comparison",
      prompt: "Which version feels more like a finished hero object?",
      leftLabel: "Flat",
      leftCode: "gl_FragColor = vec4(uBaseColor, 1.0);",
      rightLabel: "Relic",
      rightCode: "vec3 color = mix(uBaseColor, uAccentColor, glow); gl_FragColor = vec4(color, 1.0);",
      correctChoice: "right",
      explanation: "Layering glow and motion creates a more deliberate object."
    }
  ],
  quizQuestions: [
    {
      prompt: "What makes the final object feel complete?",
      options: ["A combination of shape, surface, motion, and palette", "A blank screen", "Only a texture upload"],
      correctOption: "A combination of shape, surface, motion, and palette",
      explanation: "The piece works because all of the earlier concepts are working together."
    }
  ],
  recap: ["The final object should feel cohesive.", "Small motion is enough when the silhouette is strong.", "A clear palette makes the result feel intentional."],
  checkpoint: {
    title: "Checkpoint: Final reveal",
    summary: "You should be able to explain how the relic works as one complete object, not separate shader tricks.",
    tasks: ["Describe how shape, light, and motion work together", "Point to the strongest visual cue", "Say what you would tweak first to change the mood"]
  },
  nextStep: { label: "Back to the course overview", slug: "" },
  miniChallenge: {
    prompt: "Write a one-sentence art direction brief for the relic.",
    constraints: ["Name the mood", "Name the object", "Mention one visual accent"],
    hints: ["Think of a prop, not an abstract test", "Keep the idea concise"],
    exampleSolution: "A floating neon relic with a deep blue core and a cyan rim that breathes slowly.",
    successCriteria: ["The brief sounds like a real asset", "The mood is clear", "The object could be modeled in the course"]
  }
};

export default chapter12;
