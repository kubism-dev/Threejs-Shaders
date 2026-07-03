import type { Chapter } from "../types";

export const chapter05: Chapter = {
  slug: "chapter-05",
  title: "Time and Motion",
  subtitle: "Animate shaders with a changing uniform.",
  learningGoals: [
    "Use a time uniform to animate values",
    "Make waves with sin()",
    "Understand speed and amplitude",
    "Combine motion with masks and color"
  ],
  plainEnglishExplanation:
    "Shaders do not need DOM animations. A changing uniform can move color, position, and patterns over time. When you feed time into sin(), you get smooth looping motion that feels natural and endless.",
  shaderConcepts: ["uTime", "sin()", "oscillation", "amplitude", "frequency", "looping motion"],
  interactiveDemos: [
    {
      id: "pulse",
      title: "Breathing pulse",
      explanation: "Time pushes a value back and forth, creating a gentle pulse.",
      previewType: "sphere",
      fragmentShader: `
uniform float uTime;
uniform float uSpeed;

void main() {
  float pulse = 0.5 + 0.5 * sin(uTime * uSpeed);
  gl_FragColor = vec4(vec3(pulse), 1.0);
}
`.trim(),
      uniforms: [
        { name: "uSpeed", type: "float", control: "slider", min: 0.2, max: 5, step: 0.01, defaultValue: 1 }
      ],
      codePreview: ["float pulse = 0.5 + 0.5 * sin(uTime);"],
      expectedVisual: "The sphere should slowly fade brighter and darker."
    }
  ],
  exercises: [
    {
      type: "change-value",
      prompt: "Increase the speed multiplier and watch the animation loop faster.",
      code: "float pulse = 0.5 + 0.5 * sin(uTime * 1.0);",
      targetValue: "speed multiplier",
      suggestedValues: ["0.5", "1.0", "4.0"],
      expectedVisualChanges: ["Lower values slow the motion", "Higher values speed it up"]
    },
    {
      type: "fill-blank",
      prompt: "Complete the wave equation.",
      code: "float wave = sin(vUv.x * 10.0 + ____);",
      blanks: ["____"],
      acceptedAnswers: ["uTime", "uTime * 2.0"],
      explanation: "Adding time shifts the wave every frame.",
      hint: "Try the time uniform from the lesson."
    },
    {
      type: "prediction",
      prompt: "What does multiplying uTime by 4.0 usually do?",
      code: "sin(uTime * 4.0)",
      options: ["Makes the animation faster", "Makes the shader static", "Turns the result into a texture"],
      correctOption: "Makes the animation faster",
      explanation: "A larger multiplier increases the rate of change."
    }
  ],
  quizQuestions: [
    {
      prompt: "Which function is useful for smooth looping motion?",
      options: ["sin()", "floor()", "mix()"],
      correctOption: "sin()",
      explanation: "sin() naturally oscillates between -1 and 1."
    }
  ],
  recap: ["Time is usually sent as a uniform.", "sin() creates looping motion.", "Multipliers control speed and scale."],
  nextStep: { label: "Continue to Chapter 6", slug: "chapter-06" },
  miniChallenge: {
    prompt: "Animate vertical stripes so they drift sideways over time.",
    constraints: ["Use uTime", "Use fract() or sin()", "Keep the movement smooth"],
    hints: ["Offset the coordinates with time", "Try moving the input before repeating it"],
    exampleSolution: "float stripes = fract(vUv.x * 8.0 + uTime * 0.5);",
    successCriteria: ["The stripes animate", "The motion loops smoothly", "The pattern stays readable"]
  }
};

export default chapter05;
