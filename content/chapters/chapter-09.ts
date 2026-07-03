import type { Chapter } from "../types";

export const chapter09: Chapter = {
  slug: "chapter-09",
  title: "Textures and UV Distortion",
  subtitle: "Sample images, then bend the coordinates before you read them.",
  learningGoals: [
    "Sample textures with UV coordinates",
    "Distort an image by offsetting UVs",
    "Understand texture lookups as coordinate reads",
    "Use mouse or time to drive image motion"
  ],
  plainEnglishExplanation:
    "A texture lookup asks for the color at a coordinate. If you alter that coordinate first, you do not move the image, you move the question. That is the heart of every shader distortion trick.",
  shaderConcepts: ["sampler2D", "texture()", "UV distortion", "channel split", "mouse interaction"],
  interactiveDemos: [
    {
      id: "image-sample",
      title: "Image sample",
      explanation: "Read the color directly from the texture at vUv.",
      previewType: "sphere",
      fragmentShader: `
uniform sampler2D uTexture;

void main() {
  gl_FragColor = texture2D(uTexture, vUv);
}
`.trim(),
      uniforms: [{ name: "uTexture", type: "texture", control: "image-upload", defaultValue: "" }],
      codePreview: ["gl_FragColor = texture2D(uTexture, vUv);"],
      expectedVisual: "The uploaded image should appear wrapped around a sphere."
    }
  ],
  exercises: [
    {
      type: "change-value",
      prompt: "Offset the UVs and watch the image slide.",
      code: "vec2 uv = vUv; uv.x += 0.1;",
      targetValue: "x offset",
      suggestedValues: ["0.02", "0.1", "-0.1"],
      expectedVisualChanges: ["Positive values slide the sample one way", "Negative values slide it the opposite way"]
    },
    {
      type: "fill-blank",
      prompt: "Complete the texture lookup.",
      code: "vec4 image = texture2D(____, vUv);",
      blanks: ["____"],
      acceptedAnswers: ["uTexture"],
      explanation: "uTexture is the image source sent into the shader."
    },
    {
      type: "code-comparison",
      prompt: "Which version distorts the image before sampling it?",
      leftLabel: "No distortion",
      leftCode: "gl_FragColor = texture2D(uTexture, vUv);",
      rightLabel: "Distorted",
      rightCode: "vec2 uv = vUv; uv.x += sin(uv.y * 20.0) * 0.03; gl_FragColor = texture2D(uTexture, uv);",
      correctChoice: "right",
      explanation: "Only the modified UV path bends the image."
    }
  ],
  quizQuestions: [
    {
      prompt: "What changes first in image distortion?",
      options: ["The coordinate", "The monitor", "The browser tab"],
      correctOption: "The coordinate",
      explanation: "You move the lookup position before sampling the texture."
    }
  ],
  recap: ["Texture sampling reads color at a coordinate.", "Distortion changes the coordinate first.", "UV offsets create waves, shifts, and splits."],
  nextStep: { label: "Continue to Chapter 10", slug: "chapter-10" },
  miniChallenge: {
    prompt: "Create a subtle water-like distortion on an image.",
    constraints: ["Use sine or cosine", "Modify UVs before sampling", "Keep the effect gentle"],
    hints: ["Move both x and y a little", "Keep the offsets small"],
    exampleSolution: "uv.x += sin(uv.y * 18.0 + uTime * 1.5) * 0.015;",
    successCriteria: ["The image ripples", "The distortion is subtle", "The source image remains recognizable"]
  }
};

export default chapter09;
