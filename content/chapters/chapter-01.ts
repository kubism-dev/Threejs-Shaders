import type { Chapter } from "../types";

export const chapter01: Chapter = {
  slug: "chapter-01",
  title: "What Is a Shader?",
  subtitle: "Start with the smallest useful mental model: one tiny program running many times.",
  learningGoals: [
    "Understand shader code as a tiny function that runs for many pixels or vertices",
    "Tell the difference between fragment shaders and vertex shaders",
    "Understand what uniforms and varyings do in Three.js",
    "Change color values and predict what will happen on screen"
  ],
  plainEnglishExplanation:
    "A shader is a small program that runs over and over on the GPU. A fragment shader decides the color of each pixel. A vertex shader decides where each point of a mesh should go. Three.js sends values into those shaders through uniforms, and the vertex shader can pass values along to the fragment shader through varyings.",
  shaderConcepts: [
    "GPU runs the same shader for many pixels or vertices",
    "Fragment shader colors pixels",
    "Vertex shader moves geometry points",
    "Uniforms come from JavaScript",
    "Varyings pass data from vertex to fragment"
  ],
  interactiveDemos: [
    {
      id: "solid-color",
      title: "Solid color",
      explanation: "A fragment shader can color the whole surface with one line. Every pixel gets the same answer.",
      previewType: "sphere",
      fragmentShader: `
void main() {
  gl_FragColor = vec4(1.0, 0.2, 0.8, 1.0);
}
`.trim(),
      uniforms: [],
      codePreview: ["gl_FragColor = vec4(1.0, 0.2, 0.8, 1.0);"],
      expectedVisual: "The sphere should appear bright purple-pink."
    },
    {
      id: "rgb-slider",
      title: "RGB sliders",
      explanation: "Each color channel is just a number. Drag the sliders and watch the whole canvas react immediately.",
      previewType: "sphere",
      fragmentShader: `
uniform float uRed;
uniform float uGreen;
uniform float uBlue;

void main() {
  gl_FragColor = vec4(uRed, uGreen, uBlue, 1.0);
}
`.trim(),
      uniforms: [
        { name: "uRed", type: "float", control: "slider", min: 0, max: 1, step: 0.01, defaultValue: 1 },
        { name: "uGreen", type: "float", control: "slider", min: 0, max: 1, step: 0.01, defaultValue: 0.2 },
        { name: "uBlue", type: "float", control: "slider", min: 0, max: 1, step: 0.01, defaultValue: 0.8 }
      ],
      codePreview: ["gl_FragColor = vec4(uRed, uGreen, uBlue, 1.0);"],
      expectedVisual: "The sphere color should change as the RGB sliders move."
    },
    {
      id: "vertex-move",
      title: "Vertex movement",
      explanation: "The vertex shader does not color pixels. It changes the shape before the plane is drawn.",
      previewType: "displaced-plane",
      vertexShader: `
uniform float uYOffset;

void main() {
  vec3 newPosition = position;
  newPosition.y += uYOffset;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(newPosition, 1.0);
}
`.trim(),
      fragmentShader: `
void main() {
  gl_FragColor = vec4(0.2, 0.6, 1.0, 1.0);
}
`.trim(),
      uniforms: [{ name: "uYOffset", type: "float", control: "slider", min: -1, max: 1, step: 0.01, defaultValue: 0.15 }],
      codePreview: ["newPosition.y += uYOffset;"],
      expectedVisual: "The plane should slide upward and downward as the slider changes."
    }
  ],
  exercises: [
    {
      type: "change-value",
      prompt: "Change the green channel and observe what happens to the whole plane.",
      code: "gl_FragColor = vec4(1.0, 0.0, 0.0, 1.0);",
      targetValue: "green channel",
      suggestedValues: ["0.0", "0.5", "1.0"],
      expectedVisualChanges: [
        "0.0 keeps the color red",
        "0.5 makes it look yellow-orange",
        "1.0 pushes the plane toward green"
      ]
    },
    {
      type: "fill-blank",
      prompt: "Fill in the missing RGB vector so the shader outputs a purple color.",
      code: "gl_FragColor = vec4(vec3(___), 1.0);",
      blanks: ["___"],
      acceptedAnswers: ["0.6, 0.0, 1.0", "0.5, 0.0, 1.0", "0.7, 0.1, 1.0"],
      explanation: "A purple color can be created by mixing red and blue values while keeping green low.",
      hint: "Try a high blue value and a low green value."
    },
    {
      type: "prediction",
      prompt: "What happens if you set one channel to 0.0 in a fragment shader?",
      code: "gl_FragColor = vec4(1.0, 0.0, 1.0, 1.0);",
      options: [
        "That color channel disappears from the final color.",
        "The entire shader stops running.",
        "The mesh becomes transparent automatically."
      ],
      correctOption: "That color channel disappears from the final color.",
      explanation: "Each channel is independent. Setting one to 0.0 removes that part of the light mix."
    },
    {
      type: "debug",
      prompt: "Find the type mistake in this shader and fix it.",
      brokenCode: "vec3 color = vec2(1.0, 0.5);",
      fixedCode: "vec3 color = vec3(1.0, 0.5, 0.2);",
      errorConcept: "Vector size mismatch",
      explanation: "A vec3 needs three values. A vec2 only has two, so the assignment is invalid."
    }
  ],
  quizQuestions: [
    {
      prompt: "Which shader colors pixels?",
      options: ["Vertex shader", "Fragment shader", "Uniform shader"],
      correctOption: "Fragment shader",
      explanation: "The fragment shader decides the color of each pixel."
    },
    {
      prompt: "What is a uniform?",
      options: ["A value sent from JavaScript", "A type of geometry", "A built-in texture filter"],
      correctOption: "A value sent from JavaScript",
      explanation: "Uniforms are inputs from the app into the shader."
    },
    {
      prompt: "What does a vertex shader affect?",
      options: ["Pixel color", "Geometry points", "Browser layout"],
      correctOption: "Geometry points",
      explanation: "Vertex shaders move the mesh before it is rasterized."
    }
  ],
  recap: [
    "Shaders are tiny programs that run many times in parallel.",
    "Fragment shaders color pixels.",
    "Vertex shaders move geometry points.",
    "Uniforms and varyings connect JavaScript and shader code."
  ],
  nextStep: {
    label: "Continue to Chapter 2",
    slug: "chapter-02"
  },
  miniChallenge: {
    prompt: "Create a purple plane using only RGB values in the fragment shader.",
    constraints: [
      "Use one vec4 output",
      "Keep alpha at 1.0",
      "Make the result clearly purple"
    ],
    hints: [
      "Purple usually means red plus blue",
      "Green should stay low"
    ],
    exampleSolution: "gl_FragColor = vec4(0.6, 0.0, 1.0, 1.0);",
    successCriteria: [
      "The preview is visibly purple",
      "The code uses RGB values directly",
      "Alpha remains opaque"
    ]
  }
};

export default chapter01;
