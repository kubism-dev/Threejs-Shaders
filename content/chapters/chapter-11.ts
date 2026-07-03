import type { Chapter } from "../types";

export const chapter11: Chapter = {
  slug: "chapter-11",
  title: "Lighting the Object",
  subtitle: "Use normals and view direction to make the form feel solid.",
  learningGoals: [
    "Pass world position and normals into the fragment shader",
    "Use view direction to build rim lighting",
    "Make a shader object feel more like a real material",
    "Control the look with one or two clear sliders"
  ],
  plainEnglishExplanation:
    "A flat color can show shape, but lighting makes the shape feel like an object. Rim light catches the edges, the center falls into shadow, and suddenly the thing on screen feels like something you could spin in your hand.",
  shaderConcepts: ["vNormal", "cameraPosition", "rim light", "view direction", "surface depth"],
  interactiveDemos: [
    {
      id: "rim-light",
      title: "Rim light knot",
      explanation: "A torus knot gives the shader a richer silhouette, and rim lighting makes the edges glow.",
      previewType: "knot",
      vertexShader: `
varying vec3 vNormal;
varying vec3 vWorldPosition;

void main() {
  vNormal = normalize(normalMatrix * normal);
  vec4 worldPosition = modelMatrix * vec4(position, 1.0);
  vWorldPosition = worldPosition.xyz;
  gl_Position = projectionMatrix * viewMatrix * worldPosition;
}
`.trim(),
      fragmentShader: `
uniform float uRimPower;
uniform vec3 uCoreColor;
uniform vec3 uRimColor;

varying vec3 vNormal;
varying vec3 vWorldPosition;

void main() {
  vec3 viewDir = normalize(cameraPosition - vWorldPosition);
  float rim = pow(1.0 - max(dot(normalize(vNormal), viewDir), 0.0), uRimPower);
  vec3 color = mix(uCoreColor, uRimColor, rim);
  gl_FragColor = vec4(color, 1.0);
}
`.trim(),
      uniforms: [
        { name: "uRimPower", type: "float", control: "slider", min: 1, max: 8, step: 0.1, defaultValue: 3 },
        { name: "uCoreColor", type: "vec3", control: "color-picker", defaultValue: [0.05, 0.08, 0.16] },
        { name: "uRimColor", type: "vec3", control: "color-picker", defaultValue: [0.16, 0.86, 1.0] }
      ],
      codePreview: ["float rim = pow(1.0 - max(dot(normalize(vNormal), viewDir), 0.0), uRimPower);"],
      expectedVisual: "A glossy knot with a darker core and bright glowing edges."
    }
  ],
  exercises: [
    {
      type: "change-value",
      prompt: "Change the rim power and see how tightly the glow hugs the edges.",
      code: "float rim = pow(1.0 - max(dot(normalize(vNormal), viewDir), 0.0), uRimPower);",
      targetValue: "rim power",
      suggestedValues: ["1.5", "3.0", "6.0"],
      expectedVisualChanges: ["Lower values spread the glow wider", "Higher values concentrate the glow on the edge"]
    },
    {
      type: "fill-blank",
      prompt: "Complete the view direction calculation.",
      code: "vec3 viewDir = normalize(____ - vWorldPosition);",
      blanks: ["____"],
      acceptedAnswers: ["cameraPosition"],
      explanation: "cameraPosition gives the fragment a reference for where the viewer is sitting."
    },
    {
      type: "prediction",
      prompt: "What happens when the rim power gets very high?",
      code: "pow(1.0 - dot(normalize(vNormal), viewDir), 8.0)",
      options: ["The rim becomes very thin", "The object turns transparent", "The knot stops rotating"],
      correctOption: "The rim becomes very thin",
      explanation: "A higher exponent focuses the highlight toward the silhouette."
    }
  ],
  quizQuestions: [
    {
      prompt: "Why do normals matter for the final object?",
      options: ["They help the shader understand surface direction", "They only work on text", "They replace UVs completely"],
      correctOption: "They help the shader understand surface direction",
      explanation: "Normals are essential for lighting and depth cues."
    }
  ],
  recap: ["Normals describe which way the surface faces.", "cameraPosition helps build a view direction.", "Rim lighting makes the object feel tangible."],
  nextStep: { label: "Continue to Chapter 12", slug: "chapter-12" },
  miniChallenge: {
    prompt: "Make the rim glow feel more like polished glass instead of neon.",
    constraints: ["Use the same rim formula", "Keep the colors subtle", "Preserve the knot silhouette"],
    hints: ["Use darker core colors", "Keep the rim color bright but not pure white"],
    exampleSolution: "A deep blue core with a pale cyan rim and rimPower around 5.0.",
    successCriteria: ["The object reads as solid", "The edge glow feels intentional", "The shader still looks interactive"]
  }
};

export default chapter11;
