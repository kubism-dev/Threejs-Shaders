"use client";

import { useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { Canvas, useFrame } from "@react-three/fiber";
import { Panel } from "./primitives";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Slider } from "./ui/slider";
import type { ShaderDemo, UniformControl } from "@/content/types";

const defaultVertexShader = `
varying vec2 vUv;

void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`.trim();

function normalizeFragmentShader(fragmentShader: string) {
  const needsVUv = /\bvUv\b/.test(fragmentShader);
  const hasVUvDeclaration = /varying\s+vec2\s+vUv\s*;/.test(fragmentShader) || /in\s+vec2\s+vUv\s*;/.test(fragmentShader);

  if (needsVUv && !hasVUvDeclaration) {
    return `varying vec2 vUv;\n${fragmentShader}`;
  }

  return fragmentShader;
}

function makeFallbackTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;
  const gradient = ctx.createLinearGradient(0, 0, 128, 128);
  gradient.addColorStop(0, "#0ea5e9");
  gradient.addColorStop(1, "#a855f7");
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 128, 128);
  ctx.fillStyle = "rgba(255,255,255,0.18)";
  for (let i = 0; i < 10; i += 1) {
    ctx.fillRect(i * 12, 0, 2, 128);
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

function ShaderPlane({
  demo,
  uniforms,
  mouse
}: {
  demo: ShaderDemo;
  uniforms: Record<string, unknown>;
  mouse: THREE.Vector2;
}) {
  const materialRef = useRef<THREE.ShaderMaterial | null>(null);
  const meshRef = useRef<THREE.Mesh | null>(null);
  const isThreeD = demo.previewType === "sphere" || demo.previewType === "blob" || demo.previewType === "knot";

  useFrame((state, delta) => {
    const material = materialRef.current;
    if (!material) return;
    if (material.uniforms.uTime) {
      material.uniforms.uTime.value = state.clock.elapsedTime;
    }
    if (material.uniforms.uMouse) {
      material.uniforms.uMouse.value.copy(mouse);
    }
    const mesh = meshRef.current;
    if (mesh && isThreeD) {
      mesh.rotation.y += delta * 0.35;
      mesh.rotation.x += delta * 0.08;
      mesh.rotation.z = THREE.MathUtils.lerp(mesh.rotation.z, (mouse.x - 0.5) * 0.25, 0.08);
    }
  });

  return (
    <mesh ref={meshRef} scale={demo.previewType === "blob" ? 1.45 : demo.previewType === "knot" ? 1.25 : 1.6}>
      {demo.previewType === "sphere" ? <sphereGeometry args={[0.85, 64, 64]} /> : null}
      {demo.previewType === "blob" ? <icosahedronGeometry args={[0.92, 4]} /> : null}
      {demo.previewType === "knot" ? <torusKnotGeometry args={[0.56, 0.2, 160, 24]} /> : null}
      {demo.previewType === "plane" ? <planeGeometry args={[1, 1, 1, 1]} /> : null}
      {demo.previewType === "grid" ? <planeGeometry args={[1, 1, 32, 32]} /> : null}
      {demo.previewType === "displaced-plane" ? <planeGeometry args={[1, 1, 128, 128]} /> : null}
      {demo.previewType === "image" ? <planeGeometry args={[1, 1, 1, 1]} /> : null}
      <shaderMaterial
        ref={materialRef}
        vertexShader={demo.vertexShader ?? defaultVertexShader}
        fragmentShader={normalizeFragmentShader(demo.fragmentShader)}
        uniforms={uniforms as any}
      />
    </mesh>
  );
}

function buildInitialValues(uniforms: UniformControl[] | undefined) {
  const result: Record<string, unknown> = {};
  for (const uniform of uniforms ?? []) {
    if (uniform.type === "texture") {
      result[uniform.name] = null;
      continue;
    }
    if (uniform.type === "color" && Array.isArray(uniform.defaultValue)) {
      const [r, g, b] = uniform.defaultValue as [number, number, number];
      result[uniform.name] = new THREE.Color(r, g, b);
      continue;
    }
    result[uniform.name] = uniform.defaultValue;
  }
  return result;
}

function colorToHex(value: unknown) {
  if (value instanceof THREE.Color) {
    return `#${value.getHexString()}`;
  }
  if (typeof value === "string" && value.startsWith("#")) {
    return value;
  }
  return "#ffffff";
}

export function ShaderPlayground({ demo }: { demo: ShaderDemo }) {
  const [values, setValues] = useState<Record<string, unknown>>(() => buildInitialValues(demo.uniforms));
  const [mouse, setMouse] = useState(() => new THREE.Vector2(0.5, 0.5));
  const initialValues = useMemo(() => buildInitialValues(demo.uniforms), [demo.uniforms]);
  const fallbackTexture = useMemo(() => {
    if (typeof document === "undefined") return null;
    return makeFallbackTexture();
  }, []);

  const uniforms = useMemo(() => {
    const current: Record<string, { value: unknown }> = {};
    for (const control of demo.uniforms ?? []) {
      const value = values[control.name];
      if (control.type === "texture") {
        current[control.name] = { value: (value as THREE.Texture | null) ?? fallbackTexture };
      } else if (control.type === "color" && value instanceof THREE.Color) {
        current[control.name] = { value };
      } else if (control.type === "color" && typeof value === "string") {
        current[control.name] = { value: new THREE.Color(value) };
      } else {
        current[control.name] = { value };
      }
    }
    if (demo.uniforms?.some((uniform) => uniform.name === "uMouse")) {
      current.uMouse = { value: new THREE.Vector2(0.5, 0.5) };
    }
    if (demo.uniforms?.some((uniform) => uniform.name === "uTime")) {
      current.uTime = { value: 0 };
    }
    return current as any;
  }, [demo.uniforms, fallbackTexture, values]);

  const updateUniform = (name: string, value: unknown) => {
    setValues((current) => ({ ...current, [name]: value }));
  };

  return (
    <Panel className="overflow-hidden">
      <div className="grid gap-0 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="border-b border-white/10 bg-[#0a1320] p-5 lg:border-b-0 lg:border-r">
          <div className="flex items-center justify-between gap-3">
            <p className="text-xs uppercase tracking-[0.28em] text-sky-300/70">{demo.title}</p>
            <Button type="button" variant="outline" size="sm" onClick={() => setValues(initialValues)} className="h-8 rounded-full px-3 text-xs">
              Reset
            </Button>
          </div>
          <Badge className="mt-2 border-slate-800 bg-slate-900 text-[10px] uppercase tracking-[0.25em] text-slate-400">
            {demo.previewType}
          </Badge>
          <p className="mt-3 text-sm leading-6 text-slate-300">{demo.explanation}</p>
          <div className="mt-5 space-y-3 rounded-2xl border border-white/[0.08] bg-black/20 p-4 text-xs leading-5 text-slate-300">
            <p className="text-slate-200">Expected visual</p>
            <p>{demo.expectedVisual}</p>
          </div>
          <div className="mt-5 space-y-3">
            {(demo.uniforms ?? []).map((uniform) => {
              if (uniform.control === "slider") {
                const value = Number(values[uniform.name] ?? uniform.defaultValue);
                return (
                  <div key={uniform.name} className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <Label className="text-slate-300">{uniform.name}</Label>
                      <span className="text-xs text-slate-500">{value.toFixed(2)}</span>
                    </div>
                    <Slider
                      min={uniform.min}
                      max={uniform.max}
                      step={uniform.step}
                      value={value}
                      onChange={(event) => updateUniform(uniform.name, Number(event.target.value))}
                    />
                  </div>
                );
              }
              if (uniform.control === "color-picker") {
                const value = colorToHex(values[uniform.name]);
                return (
                  <div key={uniform.name} className="flex items-center justify-between gap-4 text-sm">
                    <span className="text-sm font-medium leading-none text-slate-200">{uniform.name}</span>
                    <Input
                      type="color"
                      value={value}
                      onChange={(event) => updateUniform(uniform.name, new THREE.Color(event.target.value))}
                      className="h-10 w-14 rounded-lg border-slate-800 bg-transparent p-1"
                    />
                  </div>
                );
              }
              if (uniform.control === "image-upload") {
                return (
                  <div key={uniform.name} className="block space-y-2 text-sm">
                    <span className="text-sm font-medium leading-none text-slate-200">{uniform.name}</span>
                    <Input
                      type="file"
                      accept="image/*"
                      onChange={(event) => {
                        const file = event.target.files?.[0];
                        if (!file) return;
                        const objectUrl = URL.createObjectURL(file);
                        const texture = new THREE.TextureLoader().load(objectUrl, () => URL.revokeObjectURL(objectUrl));
                        texture.colorSpace = THREE.SRGBColorSpace;
                        updateUniform(uniform.name, texture);
                      }}
                      className="block w-full text-xs text-slate-400 file:mr-4 file:rounded-full file:border-0 file:bg-slate-800 file:px-3 file:py-2 file:text-slate-100 hover:file:bg-slate-700"
                    />
                  </div>
                );
              }
              return null;
            })}
          </div>
        </div>
        <div
          className="relative min-h-[320px] bg-black/20"
          onPointerMove={(event) => {
            const rect = event.currentTarget.getBoundingClientRect();
            const x = (event.clientX - rect.left) / rect.width;
            const y = 1 - (event.clientY - rect.top) / rect.height;
            setMouse(new THREE.Vector2(x, y));
          }}
          onPointerLeave={() => setMouse(new THREE.Vector2(0.5, 0.5))}
        >
          <div className="absolute inset-0 opacity-40 [background-image:radial-gradient(circle_at_center,rgba(125,211,252,0.16),transparent_55%)]" />
          <Canvas camera={{ position: [0, 0, 2.7], fov: 45 }}>
            <ambientLight intensity={0.7} />
            <ShaderPlane demo={demo} uniforms={uniforms} mouse={mouse} />
          </Canvas>
        </div>
      </div>
      {demo.codePreview?.length ? (
        <div className="border-t border-white/10 bg-black/[0.15] p-5">
          <p className="mb-3 text-xs uppercase tracking-[0.28em] text-slate-500">Focus lines</p>
          <pre className="overflow-x-auto rounded-2xl border border-white/[0.08] bg-[#07101d] p-4 text-sm leading-6 text-slate-100">
            <code>{demo.codePreview.join("\n")}</code>
          </pre>
        </div>
      ) : null}
    </Panel>
  );
}
