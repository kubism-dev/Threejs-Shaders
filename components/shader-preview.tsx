"use client";

import { useMemo, useRef } from "react";
import * as THREE from "three";
import { Canvas, useFrame } from "@react-three/fiber";
import { cn } from "@/lib/utils";
import type { ChangeValueExercise } from "@/content/types";

const vertexShader = `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`.trim();

function PreviewMesh({
  preset
}: {
  preset: "solid" | "gradient" | "stripes" | "circle" | "wave" | "texture";
}) {
  const fragmentShader = useMemo(() => {
    switch (preset) {
      case "gradient":
        return `
varying vec2 vUv;
void main() {
  vec3 color = vec3(vUv.x, vUv.y, 1.0 - vUv.x);
  gl_FragColor = vec4(color, 1.0);
}
`.trim();
      case "stripes":
        return `
varying vec2 vUv;
void main() {
  float value = step(0.5, fract(vUv.x * 8.0));
  gl_FragColor = vec4(vec3(value), 1.0);
}
`.trim();
      case "circle":
        return `
varying vec2 vUv;
void main() {
  float d = distance(vUv, vec2(0.5));
  float circle = 1.0 - smoothstep(0.24, 0.28, d);
  gl_FragColor = vec4(vec3(circle), 1.0);
}
`.trim();
      case "wave":
        return `
uniform float uTime;
varying vec2 vUv;
void main() {
  float wave = 0.5 + 0.5 * sin(vUv.y * 12.0 + uTime * 2.0);
  gl_FragColor = vec4(vec3(wave), 1.0);
}
`.trim();
      case "texture":
        return `
varying vec2 vUv;
void main() {
  vec3 colorA = vec3(0.06, 0.12, 0.25);
  vec3 colorB = vec3(0.65, 0.25, 0.95);
  float mask = smoothstep(0.2, 0.9, vUv.y);
  gl_FragColor = vec4(mix(colorA, colorB, mask), 1.0);
}
`.trim();
      case "solid":
      default:
        return `
void main() {
  gl_FragColor = vec4(0.6, 0.2, 1.0, 1.0);
}
`.trim();
    }
  }, [preset]);

  function MeshContent() {
    const materialRef = useRef<THREE.ShaderMaterial | null>(null);

    useFrame((state) => {
      const material = materialRef.current;
      if (!material) return;
      if (material.uniforms.uTime) {
        material.uniforms.uTime.value = state.clock.elapsedTime;
      }
    });

    return (
      <mesh>
        <planeGeometry args={[1, 1, 1, 1]} />
        <shaderMaterial ref={materialRef} vertexShader={vertexShader} fragmentShader={fragmentShader} uniforms={{ uTime: { value: 0 } }} />
      </mesh>
    );
  }

  return (
    <div className={cn("h-44 overflow-hidden rounded-2xl border border-slate-800 bg-slate-950/80", preset === "texture" && "h-48")}>
      <Canvas camera={{ position: [0, 0, 2.3], fov: 45 }}>
        <MeshContent />
      </Canvas>
    </div>
  );
}

export function ShaderPreview({
  preset
}: {
  preset: "solid" | "gradient" | "stripes" | "circle" | "wave" | "texture";
}) {
  return <PreviewMesh preset={preset} />;
}

export function ValuePreview({
  value
}: {
  value: number;
}) {
  const fragmentShader = useMemo(
    () => `
void main() {
  gl_FragColor = vec4(vec3(${value.toFixed(2)}), 1.0);
}
`.trim(),
    [value]
  );

  function ValueMesh() {
    return (
      <mesh>
        <planeGeometry args={[1, 1, 1, 1]} />
        <shaderMaterial vertexShader={vertexShader} fragmentShader={fragmentShader} />
      </mesh>
    );
  }

  return (
    <div className="h-44 overflow-hidden rounded-2xl border border-slate-800 bg-slate-950/80">
      <Canvas camera={{ position: [0, 0, 2.3], fov: 45 }}>
        <ValueMesh />
      </Canvas>
    </div>
  );
}

export function RepeatPreview({
  repeats
}: {
  repeats: number;
}) {
  const fragmentShader = useMemo(
    () => `
varying vec2 vUv;
void main() {
  float stripes = fract(vUv.x * ${repeats.toFixed(2)});
  gl_FragColor = vec4(vec3(stripes), 1.0);
}
`.trim(),
    [repeats]
  );

  function RepeatMesh() {
    return (
      <mesh>
        <planeGeometry args={[1, 1, 1, 1]} />
        <shaderMaterial vertexShader={vertexShader} fragmentShader={fragmentShader} />
      </mesh>
    );
  }

  return (
    <div className="h-44 overflow-hidden rounded-2xl border border-slate-800 bg-slate-950/80">
      <Canvas camera={{ position: [0, 0, 2.3], fov: 45 }}>
        <RepeatMesh />
      </Canvas>
    </div>
  );
}

export function ChangeValuePreview({
  exercise,
  selected
}: {
  exercise: ChangeValueExercise;
  selected: string;
}) {
  const numeric = Number.parseFloat(selected);

  if (exercise.code.includes("mix(colorA, colorB, vUv.x)") || exercise.code.includes("mix(colorA, colorB, vUv.y)")) {
    const mode = selected.trim();
    const blend = mode === "vUv.y" ? "vUv.y" : mode === "0.5" ? "0.5" : "vUv.x";
    const fragmentShader = `
varying vec2 vUv;
void main() {
  vec3 colorA = vec3(1.0, 0.1, 0.1);
  vec3 colorB = vec3(0.1, 0.2, 1.0);
  vec3 color = mix(colorA, colorB, ${blend});
  gl_FragColor = vec4(color, 1.0);
}
`.trim();

    function BlendMesh() {
      return (
        <mesh>
          <planeGeometry args={[1, 1, 1, 1]} />
          <shaderMaterial vertexShader={vertexShader} fragmentShader={fragmentShader} />
        </mesh>
      );
    }

    return (
      <div className="h-44 overflow-hidden rounded-2xl border border-slate-800 bg-slate-950/80">
        <Canvas camera={{ position: [0, 0, 2.3], fov: 45 }}>
          <BlendMesh />
        </Canvas>
      </div>
    );
  }

  if (exercise.code.includes("distance(vUv, vec2(0.5))") || exercise.code.includes("distance(vUv, ____")) {
    const radius = Number.isFinite(numeric) ? numeric : 0.25;
    const fragmentShader = `
varying vec2 vUv;
void main() {
  float d = distance(vUv, vec2(0.5));
  float circle = 1.0 - step(${radius.toFixed(2)}, d);
  gl_FragColor = vec4(vec3(circle), 1.0);
}
`.trim();

    function CircleMesh() {
      return (
        <mesh>
          <planeGeometry args={[1, 1, 1, 1]} />
          <shaderMaterial vertexShader={vertexShader} fragmentShader={fragmentShader} />
        </mesh>
      );
    }

    return (
      <div className="h-44 overflow-hidden rounded-2xl border border-slate-800 bg-slate-950/80">
        <Canvas camera={{ position: [0, 0, 2.3], fov: 45 }}>
          <CircleMesh />
        </Canvas>
      </div>
    );
  }

  if (exercise.code.includes("fract(vUv.x *")) {
    return <RepeatPreview repeats={Number.isFinite(numeric) ? numeric : 4} />;
  }

  if (exercise.code.includes("random(vUv *")) {
    const scale = Number.isFinite(numeric) ? numeric : 40;
    const fragmentShader = `
float random(vec2 st) {
  return fract(sin(dot(st.xy, vec2(12.9898, 78.233))) * 43758.5453123);
}

varying vec2 vUv;
void main() {
  float n = random(vUv * ${scale.toFixed(2)});
  gl_FragColor = vec4(vec3(n), 1.0);
}
`.trim();

    function NoiseMesh() {
      return (
        <mesh>
          <planeGeometry args={[1, 1, 1, 1]} />
          <shaderMaterial vertexShader={vertexShader} fragmentShader={fragmentShader} />
        </mesh>
      );
    }

    return (
      <div className="h-44 overflow-hidden rounded-2xl border border-slate-800 bg-slate-950/80">
        <Canvas camera={{ position: [0, 0, 2.3], fov: 45 }}>
          <NoiseMesh />
        </Canvas>
      </div>
    );
  }

  if (exercise.code.includes("floor(vUv *")) {
    const size = Number.isFinite(numeric) ? numeric : 8;
    const fragmentShader = `
varying vec2 vUv;
void main() {
  vec2 cell = floor(vUv * ${size.toFixed(2)});
  float checker = mod(cell.x + cell.y, 2.0);
  gl_FragColor = vec4(vec3(checker), 1.0);
}
`.trim();

    function GridMesh() {
      return (
        <mesh>
          <planeGeometry args={[1, 1, 1, 1]} />
          <shaderMaterial vertexShader={vertexShader} fragmentShader={fragmentShader} />
        </mesh>
      );
    }

    return (
      <div className="h-44 overflow-hidden rounded-2xl border border-slate-800 bg-slate-950/80">
        <Canvas camera={{ position: [0, 0, 2.3], fov: 45 }}>
          <GridMesh />
        </Canvas>
      </div>
    );
  }

  if (exercise.code.includes("sin(uTime *") || exercise.code.includes("sin(position.x *")) {
    const speed = Number.isFinite(numeric) ? numeric : 1;
    const fragmentShader = `
uniform float uTime;
varying vec2 vUv;
void main() {
  float wave = 0.5 + 0.5 * sin(vUv.x * 12.0 + uTime * ${speed.toFixed(2)});
  gl_FragColor = vec4(vec3(wave), 1.0);
}
`.trim();

    function WaveMesh() {
      const ref = useRef<THREE.ShaderMaterial | null>(null);

      useFrame((state) => {
        if (ref.current?.uniforms.uTime) {
          ref.current.uniforms.uTime.value = state.clock.elapsedTime;
        }
      });

      return (
        <mesh>
          <planeGeometry args={[1, 1, 1, 1]} />
          <shaderMaterial ref={ref} vertexShader={vertexShader} fragmentShader={fragmentShader} uniforms={{ uTime: { value: 0 } }} />
        </mesh>
      );
    }

    return (
      <div className="h-44 overflow-hidden rounded-2xl border border-slate-800 bg-slate-950/80">
        <Canvas camera={{ position: [0, 0, 2.3], fov: 45 }}>
          <WaveMesh />
        </Canvas>
      </div>
    );
  }

  if (exercise.code.includes("gl_FragColor = vec4(1.0, 0.0, 0.0, 1.0)")) {
    const green = Number.isFinite(numeric) ? numeric : 0;
    const fragmentShader = `
void main() {
  gl_FragColor = vec4(1.0, ${green.toFixed(2)}, 1.0, 1.0);
}
`.trim();

    function ColorMesh() {
      return (
        <mesh>
          <planeGeometry args={[1, 1, 1, 1]} />
          <shaderMaterial vertexShader={vertexShader} fragmentShader={fragmentShader} />
        </mesh>
      );
    }

    return (
      <div className="h-44 overflow-hidden rounded-2xl border border-slate-800 bg-slate-950/80">
        <Canvas camera={{ position: [0, 0, 2.3], fov: 45 }}>
          <ColorMesh />
        </Canvas>
      </div>
    );
  }

  return <ValuePreview value={Number.isFinite(numeric) ? numeric : 0.5} />;
}
