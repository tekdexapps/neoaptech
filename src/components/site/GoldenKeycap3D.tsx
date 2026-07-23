import { useRef, useState, useMemo, Suspense } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, RoundedBox } from "@react-three/drei";
import * as THREE from "three";

interface GoldenKeycap3DProps {
  isTriggered?: boolean;
  isButtonHovered?: boolean;
}

/* ── Generate 2D Canvas Texture with crisp "AI" text ── */
function useKeycapTextTexture() {
  return useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = 1024;
    canvas.height = 1024;
    const ctx = canvas.getContext("2d")!;

    // Pure gold metallic background
    const grad = ctx.createRadialGradient(512, 512, 0, 512, 512, 600);
    grad.addColorStop(0, "#ffe680");
    grad.addColorStop(0.4, "#d4af37");
    grad.addColorStop(1, "#7a5200");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 1024, 1024);

    // Inner glow around edges
    ctx.strokeStyle = "rgba(255, 245, 180, 0.7)";
    ctx.lineWidth = 18;
    ctx.strokeRect(20, 20, 984, 984);

    // Draw "AI" — massive, perfectly centered, dark emboss
    ctx.font = "900 520px Arial Black, Arial, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";

    // Drop shadow for 3D depth
    ctx.shadowColor = "rgba(0,0,0,0.8)";
    ctx.shadowBlur = 0;
    ctx.shadowOffsetX = 8;
    ctx.shadowOffsetY = 10;
    ctx.fillStyle = "#080500";
    ctx.fillText("AI", 512, 512);

    // Reset shadow, draw main text in dark charcoal
    ctx.shadowOffsetX = 0;
    ctx.shadowOffsetY = 0;
    ctx.shadowBlur = 0;
    ctx.fillStyle = "#0d0800";
    ctx.fillText("AI", 512, 512);

    const texture = new THREE.CanvasTexture(canvas);
    texture.needsUpdate = true;
    return texture;
  }, []);
}

/* ── Golden Keycap 3D Mesh Component ── */
function Keycap({ isTriggered, isButtonHovered }: { isTriggered?: boolean; isButtonHovered?: boolean }) {
  const groupRef = useRef<THREE.Group>(null!);
  const [hovered, setHovered] = useState(false);
  const glowRef = useRef<THREE.PointLight>(null!);

  const aiTexture = useKeycapTextTexture();

  // Animation state tracking for "Start Your Project" click
  const animProgress = useRef(0);
  const isAnimatingRef = useRef(false);

  useFrame((state, delta) => {
    if (!groupRef.current) return;

    // Handle "Start Your Project" trigger animation (press down & spin)
    if (isTriggered) {
      isAnimatingRef.current = true;
    }

    if (isAnimatingRef.current) {
      animProgress.current += delta * 2.5; // ~1.2s total animation

      const p = animProgress.current;
      // Key press down (0 to 0.4) then spring back up with spin
      if (p < 0.4) {
        const press = Math.sin((p / 0.4) * Math.PI) * -0.5;
        groupRef.current.position.y = press;
        groupRef.current.rotation.x = (p / 0.4) * 0.2;
      } else if (p < 1.2) {
        const spinP = (p - 0.4) / 0.8;
        groupRef.current.position.y = Math.sin(spinP * Math.PI) * 0.3; // small jump
        groupRef.current.rotation.y = spinP * Math.PI * 2; // full 360 spin
        groupRef.current.rotation.x = Math.sin(spinP * Math.PI) * -0.15;
      } else {
        // Reset animation
        animProgress.current = 0;
        isAnimatingRef.current = false;
        groupRef.current.position.y = 0;
        groupRef.current.rotation.set(0, 0, 0);
      }

      // Flash light during spin
      if (glowRef.current) {
        glowRef.current.intensity = 35 + Math.sin(p * 8) * 15;
      }
    } else {
      // Button hover = energized tilt + scale boost
      const isEnergized = hovered || isButtonHovered;
      const targetRx = isEnergized ? 0.15 : 0;
      const targetRy = isEnergized
        ? Math.sin(state.clock.elapsedTime * 1.8) * 0.25
        : 0;
      groupRef.current.rotation.x += (targetRx - groupRef.current.rotation.x) * 4 * delta;
      groupRef.current.rotation.y += (targetRy - groupRef.current.rotation.y) * 4 * delta;

      const s = isEnergized ? 1.08 : 1;
      groupRef.current.scale.lerp(new THREE.Vector3(s, s, s), 4 * delta);

      if (glowRef.current) {
        const target = isEnergized ? 32 : 12;
        glowRef.current.intensity += (target - glowRef.current.intensity) * 4 * delta;
      }

      // Idle floating (faster when button hovered)
      const speed = isButtonHovered ? 2.2 : 0.9;
      const amp = isButtonHovered ? 0.12 : 0.05;
      groupRef.current.position.y = Math.sin(state.clock.elapsedTime * speed) * amp;
    }
  });

  return (
    <group
      ref={groupRef}
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
    >
      {/* ── Main Keycap Body ── */}
      <RoundedBox args={[5.6, 0.8, 4.0]} radius={0.2} smoothness={4} castShadow>
        <meshPhysicalMaterial
          color="#d4af37"
          metalness={0.95}
          roughness={0.15}
          emissive="#b8860b"
          emissiveIntensity={hovered ? 0.4 : 0.2}
          clearcoat={0.8}
          clearcoatRoughness={0.1}
          reflectivity={1}
        />
      </RoundedBox>

      {/* ── Top gold surface (no texture, just metallic gold) ── */}
      <RoundedBox args={[4.9, 0.07, 3.3]} radius={0.15} smoothness={4} position={[0, 0.42, 0]}>
        <meshPhysicalMaterial
          color="#ffd700"
          metalness={0.95}
          roughness={0.1}
          emissive="#eab308"
          emissiveIntensity={hovered ? 0.4 : 0.2}
          clearcoat={1}
          clearcoatRoughness={0.05}
        />
      </RoundedBox>

      {/* ── Flat plane on top face carrying the "AI" canvas texture ── */}
      {/* PlaneGeometry has perfect UV: entire texture maps 1-to-1 → AI perfectly centered */}
      <mesh position={[0, 0.47, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[4.6, 3.1]} />
        <meshStandardMaterial
          map={aiTexture}
          transparent
          metalness={0.5}
          roughness={0.15}
        />
      </mesh>

      {/* ── Bottom Stem Base ── */}
      <RoundedBox args={[6.1, 0.25, 4.5]} radius={0.1} smoothness={4} position={[0, -0.52, 0]}>
        <meshPhysicalMaterial
          color="#8b6508"
          metalness={0.9}
          roughness={0.3}
          emissive="#5c4305"
          emissiveIntensity={0.1}
        />
      </RoundedBox>

      {/* ── Glowing Edge Rims (top perimeter) ── */}
      {[
        { pos: [0, 0.45, 1.65] as [number, number, number], args: [4.9, 0.05, 0.05] as [number, number, number] },
        { pos: [0, 0.45, -1.65] as [number, number, number], args: [4.9, 0.05, 0.05] as [number, number, number] },
        { pos: [-2.45, 0.45, 0] as [number, number, number], args: [0.05, 0.05, 3.3] as [number, number, number] },
        { pos: [2.45, 0.45, 0] as [number, number, number], args: [0.05, 0.05, 3.3] as [number, number, number] },
      ].map((edge, i) => (
        <mesh key={i} position={edge.pos}>
          <boxGeometry args={edge.args} />
          <meshStandardMaterial
            color="#fde047"
            emissive="#fbbf24"
            emissiveIntensity={hovered ? 5 : 2.5}
            toneMapped={false}
          />
        </mesh>
      ))}

      {/* ── Point Lights for Golden Glow ── */}
      <pointLight ref={glowRef} color="#eab308" intensity={12} distance={15} position={[0, -1, 0]} />
      <pointLight color="#fbbf24" intensity={hovered ? 8 : 4} distance={10} position={[0, 4, 3]} />
      <pointLight color="#f59e0b" intensity={hovered ? 5 : 2} distance={8} position={[3, 1, -2]} />
    </group>
  );
}

/* ── Canvas wrapper component ── */
export function GoldenKeycap3D({ isTriggered, isButtonHovered }: GoldenKeycap3DProps) {
  return (
    <div className="relative w-full h-full flex items-center justify-center cursor-pointer">
      {/* CSS Radial Soft Glow behind 3D Canvas */}
      <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
        <div className="w-[450px] h-[250px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(234,179,8,0.25)_0%,rgba(234,179,8,0.05)_50%,transparent_70%)] blur-2xl" />
      </div>

      <Suspense
        fallback={
          <div className="w-full h-full flex items-center justify-center">
            <div className="w-12 h-12 rounded-full border-2 border-[#eab308]/30 border-t-[#eab308] animate-spin" />
          </div>
        }
      >
        <Canvas
          camera={{ position: [0, 5.2, 5.8], fov: 36 }}
          gl={{
            antialias: true,
            toneMapping: THREE.ACESFilmicToneMapping,
            toneMappingExposure: 1.3,
          }}
          style={{ background: "transparent" }}
          onCreated={({ camera }) => {
            camera.lookAt(0, 0.1, 0);
          }}
        >
          <ambientLight intensity={0.6} color="#fffbee" />
          <directionalLight position={[6, 12, 6]} intensity={1.8} color="#ffffff" />
          <directionalLight position={[-6, 8, -4]} intensity={0.7} color="#eab308" />
          <directionalLight position={[0, -3, 6]} intensity={0.5} color="#f59e0b" />
          <spotLight
            position={[0, 10, 0]}
            angle={0.5}
            penumbra={0.5}
            intensity={2.5}
            color="#fde047"
          />

          <Float speed={1.2} rotationIntensity={0.01} floatIntensity={0.08}>
            <Keycap isTriggered={isTriggered} isButtonHovered={isButtonHovered} />
          </Float>
        </Canvas>
      </Suspense>
    </div>
  );
}
