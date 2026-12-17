"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Float, RoundedBox, Sparkles } from "@react-three/drei";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";

const CODE = [
  "const engineer = {",
  '  name: "Mahalakshmi",',
  '  based: "London, UK",',
  '  stack: ["React", "Next.js",',
  '          "Node.js", "MongoDB"],',
  "};",
  "",
  "async function build(idea) {",
  "  const product = await ship(idea);",
  "  return measure(product);",
  "}",
];

const colourFor = (tok: string) =>
  /^"/.test(tok) ? "#3fd8f5"
  : /^(const|async|function|await|return)$/.test(tok) ? "#b78aff"
  : /^(build|ship|measure)$/.test(tok) ? "#7da2ff"
  : "#cfd6ee";

function useCodeTexture(animate: boolean) {
  const { canvas, texture } = useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = 1024; canvas.height = 640;
    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.anisotropy = 4;
    return { canvas, texture };
  }, []);
  const tex = useRef(texture);
  useEffect(() => {
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const total = CODE.join("\n").length;
    let n = animate ? 0 : total;
    let hold = 0;
    const draw = () => {
      ctx.fillStyle = "#080a18"; ctx.fillRect(0, 0, 1024, 640);
      ctx.font = '30px "JetBrains Mono Variable", monospace';
      let left = n;
      CODE.forEach((line, i) => {
        if (left < 0) return;
        const shown = line.slice(0, left);
        let x = 92; const y = 100 + i * 46;
        ctx.fillStyle = "#434c70"; ctx.fillText(String(i + 1).padStart(2), 28, y);
        for (const tok of shown.match(/"[^"]*"?|\w+|\s+|[^\w\s"]+/g) ?? []) {
          ctx.fillStyle = colourFor(tok); ctx.fillText(tok, x, y);
          x += ctx.measureText(tok).width;
        }
        if (left <= line.length) { ctx.fillStyle = "#3fd8f5"; ctx.fillRect(x + 3, y - 26, 14, 32); }
        left -= line.length + 1;
      });
      tex.current.needsUpdate = true;
    };
    draw();
    document.fonts?.ready.then(draw);
    if (!animate) return;
    const id = setInterval(() => {
      if (n >= total) { if (++hold > 70) { n = 0; hold = 0; } else return; }
      else n++;
      draw();
    }, 55);
    return () => clearInterval(id);
  }, [animate, canvas]);
  useEffect(() => () => texture.dispose(), [texture]);
  return texture;
}

function Laptop({ animate }: { animate: boolean }) {
  const screen = useCodeTexture(animate);
  const metal = <meshStandardMaterial color="#1b2038" metalness={0.75} roughness={0.32} />;
  return (
    <group rotation={[0.16, -0.38, 0]}>
      <RoundedBox args={[3.3, 0.14, 2.2]} radius={0.06} position={[0, -0.95, 0.55]}>{metal}</RoundedBox>
      {Array.from({ length: 5 }).map((_, r) =>
        Array.from({ length: 12 }).map((_, c) => (
          <mesh key={`${r}-${c}`} position={[-1.375 + c * 0.25, -0.865, -0.2 + r * 0.22]}>
            <boxGeometry args={[0.19, 0.035, 0.16]} />
            <meshStandardMaterial color="#0b0e1f" emissive={(r + c) % 7 === 0 ? "#9b5cff" : "#1d2a55"} emissiveIntensity={0.8} />
          </mesh>
        )))}
      <mesh position={[0, -0.875, 1.25]}>
        <boxGeometry args={[0.95, 0.02, 0.5]} />
        <meshStandardMaterial color="#252c4b" metalness={0.5} roughness={0.4} />
      </mesh>
      <group position={[0, -0.9, -0.5]} rotation={[-0.2, 0, 0]}>
        <RoundedBox args={[3.3, 2.15, 0.1]} radius={0.05} position={[0, 1.07, 0]}>{metal}</RoundedBox>
        <mesh position={[0, 1.07, 0.056]}>
          <planeGeometry args={[3.1, 1.94]} />
          <meshBasicMaterial map={screen} toneMapped={false} />
        </mesh>
      </group>
    </group>
  );
}

function ReactAtom() {
  const ref = useRef<THREE.Group>(null);
  useFrame((_, dt) => { if (ref.current) ref.current.rotation.z += dt * 0.25; });
  return (
    <group ref={ref}>
      <mesh><sphereGeometry args={[0.13, 24, 24]} /><meshBasicMaterial color="#3fd8f5" /></mesh>
      {[0, Math.PI / 3, -Math.PI / 3].map((a) => (
        <mesh key={a} rotation={[0, 0, a]} scale={[1, 0.38, 1]}>
          <torusGeometry args={[0.62, 0.022, 10, 90]} /><meshBasicMaterial color="#3fd8f5" />
        </mesh>
      ))}
    </group>
  );
}

function JsTile() {
  const texture = useMemo(() => {
    const c = document.createElement("canvas"); c.width = c.height = 256;
    const x = c.getContext("2d")!;
    x.fillStyle = "#171236"; x.fillRect(0, 0, 256, 256);
    x.fillStyle = "#c5a3ff"; x.font = "600 112px monospace"; x.textAlign = "center"; x.textBaseline = "middle";
    x.fillText("JS", 128, 136);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
  }, []);
  return (
    <mesh rotation={[0.3, -0.5, 0.15]}>
      <boxGeometry args={[0.75, 0.75, 0.75]} />
      <meshStandardMaterial map={texture} emissiveMap={texture} emissive="#ffffff" emissiveIntensity={0.55} roughness={0.35} />
    </mesh>
  );
}

function Orb({ color, size }: { color: string; size: number }) {
  return (
    <group>
      <mesh><sphereGeometry args={[size, 32, 32]} /><meshStandardMaterial color={color} emissive={color} emissiveIntensity={1.3} roughness={0.25} /></mesh>
      <mesh><sphereGeometry args={[size * 1.45, 32, 32]} /><meshBasicMaterial color={color} transparent opacity={0.1} depthWrite={false} blending={THREE.AdditiveBlending} /></mesh>
    </group>
  );
}

function World({ animate }: { animate: boolean }) {
  const root = useRef<THREE.Group>(null);
  const far = useRef<THREE.Group>(null);
  const mouse = useRef({ x: 0, y: 0 });
  useEffect(() => {
    if (!animate) return;
    const move = (e: PointerEvent) => {
      mouse.current.x = (e.clientX / innerWidth) * 2 - 1;
      mouse.current.y = (e.clientY / innerHeight) * 2 - 1;
    };
    addEventListener("pointermove", move, { passive: true });
    return () => removeEventListener("pointermove", move);
  }, [animate]);
  useFrame(({ clock }, dt) => {
    if (!root.current || !far.current || !animate) return;
    const k = 1 - Math.exp(-dt * 3.5);
    root.current.rotation.y += (mouse.current.x * 0.16 - root.current.rotation.y) * k;
    root.current.rotation.x += (mouse.current.y * 0.08 - root.current.rotation.x) * k;
    far.current.position.x += (-mouse.current.x * 0.25 - far.current.position.x) * k;
    far.current.position.y += (mouse.current.y * 0.18 - far.current.position.y) * k;
    // entrance
    const t = Math.min(1, Math.max(0, (clock.elapsedTime - 0.2) / 1.6));
    root.current.scale.setScalar(0.82 + 0.18 * (1 - Math.pow(1 - t, 3)));
  });
  const speed = animate ? 1.4 : 0;
  return (
    <>
      <ambientLight intensity={0.7} />
      <directionalLight position={[3, 5, 4]} intensity={2} color="#dfe6ff" />
      <pointLight position={[-3.5, 1.5, 2]} intensity={30} color="#9b5cff" />
      <pointLight position={[3.5, -1, 2.5]} intensity={24} color="#3fd8f5" />
      <group ref={root}>
        <Float speed={speed} rotationIntensity={0.22} floatIntensity={0.6}><Laptop animate={animate} /></Float>
        <Float speed={speed * 1.2} floatIntensity={1.1} position={[2.05, 1.65, -0.4]}><ReactAtom /></Float>
        <Float speed={speed} rotationIntensity={1} floatIntensity={1} position={[-2.15, 1.55, -0.2]}><JsTile /></Float>
        <Float speed={speed * 1.5} floatIntensity={1.4} position={[-2.05, -1.35, 1]}><Orb color="#9b5cff" size={0.25} /></Float>
        <Float speed={speed * 1.1} floatIntensity={1.2} position={[2.25, -1.25, 0.9]}><Orb color="#3fd8f5" size={0.17} /></Float>
      </group>
      <group ref={far}>
        <Float speed={speed * 0.8} rotationIntensity={1.4} position={[0.1, 2.3, -2]}>
          <mesh><icosahedronGeometry args={[0.5, 0]} /><meshBasicMaterial color="#9b5cff" wireframe transparent opacity={0.45} /></mesh>
        </Float>
        <Float speed={speed * 0.7} rotationIntensity={1.2} position={[1, -2.15, -1.5]}>
          <mesh><octahedronGeometry args={[0.42, 0]} /><meshBasicMaterial color="#3fd8f5" wireframe transparent opacity={0.4} /></mesh>
        </Float>
        <Sparkles count={90} scale={[9, 6, 4]} size={2.2} speed={animate ? 0.3 : 0} color="#9db6ff" opacity={0.55} />
      </group>
    </>
  );
}

export default function Scene({ animate, active }: { animate: boolean; active: boolean }) {
  return (
    <Canvas
      camera={{ position: [0, 0.35, 7.4], fov: 42 }}
      dpr={[1, 1.75]}
      frameloop={!active ? "never" : animate ? "always" : "demand"}
      gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
      style={{ touchAction: "pan-y" }}
    >
      <World animate={animate} />
    </Canvas>
  );
}
