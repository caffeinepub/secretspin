import { Environment, MeshTransmissionMaterial } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import { useCallback, useRef, useState } from "react";
import * as THREE from "three";

interface BottleProps {
  isSpinning: boolean;
  targetAngle: number;
  onSpinComplete: () => void;
}

function Bottle({ isSpinning, targetAngle, onSpinComplete }: BottleProps) {
  const groupRef = useRef<THREE.Group>(null!);
  const currentAngleRef = useRef(0);
  const startAngleRef = useRef(0);
  const spinProgressRef = useRef(0);
  const hasCompletedRef = useRef(false);

  useFrame(() => {
    if (!groupRef.current) return;

    if (isSpinning) {
      hasCompletedRef.current = false;
      spinProgressRef.current = Math.min(spinProgressRef.current + 0.008, 1);
      const eased = easeOutCubic(spinProgressRef.current);
      const totalRotation = Math.PI * 6 + targetAngle; // 3 full rotations + target
      currentAngleRef.current = startAngleRef.current + totalRotation * eased;
      groupRef.current.rotation.y = currentAngleRef.current;

      if (spinProgressRef.current >= 1 && !hasCompletedRef.current) {
        hasCompletedRef.current = true;
        onSpinComplete();
      }
    } else {
      spinProgressRef.current = 0;
      startAngleRef.current = currentAngleRef.current;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Bottle body */}
      <mesh position={[0, 0, 0]} castShadow>
        <cylinderGeometry args={[0.22, 0.25, 1.6, 32]} />
        <MeshTransmissionMaterial
          color="#9b30ff"
          transmission={0.92}
          thickness={0.3}
          roughness={0.05}
          chromaticAberration={0.08}
          anisotropy={0.1}
          distortion={0.05}
          distortionScale={0.3}
          temporalDistortion={0.02}
          iridescence={0.5}
          iridescenceIOR={1.4}
          iridescenceThicknessRange={[100, 400]}
          emissive="#6020c0"
          emissiveIntensity={0.3}
        />
      </mesh>

      {/* Bottle neck */}
      <mesh position={[0, 1.05, 0]} castShadow>
        <cylinderGeometry args={[0.1, 0.22, 0.5, 32]} />
        <MeshTransmissionMaterial
          color="#7060ee"
          transmission={0.9}
          thickness={0.2}
          roughness={0.05}
          emissive="#4020a0"
          emissiveIntensity={0.3}
        />
      </mesh>

      {/* Bottle top */}
      <mesh position={[0, 1.4, 0]} castShadow>
        <cylinderGeometry args={[0.08, 0.1, 0.2, 32]} />
        <meshStandardMaterial
          color="#30a0ff"
          emissive="#1060cc"
          emissiveIntensity={0.8}
          metalness={0.5}
          roughness={0.1}
        />
      </mesh>

      {/* Bottom sphere for aesthetics */}
      <mesh position={[0, -0.8, 0]}>
        <sphereGeometry args={[0.25, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <MeshTransmissionMaterial
          color="#9b30ff"
          transmission={0.9}
          thickness={0.2}
          roughness={0.05}
        />
      </mesh>

      {/* Pointing indicator */}
      <mesh position={[0.35, 0, 0]} rotation={[0, 0, -Math.PI / 2]}>
        <coneGeometry args={[0.06, 0.2, 16]} />
        <meshStandardMaterial
          color="#00eeff"
          emissive="#00ccdd"
          emissiveIntensity={2}
        />
      </mesh>
    </group>
  );
}

function easeOutCubic(t: number): number {
  return 1 - (1 - t) ** 3;
}

function Scene({
  isSpinning,
  targetAngle,
  onSpinComplete,
}: {
  isSpinning: boolean;
  targetAngle: number;
  onSpinComplete: () => void;
}) {
  return (
    <>
      <ambientLight intensity={0.4} />
      <pointLight position={[2, 4, 2]} intensity={3} color="#a050ff" />
      <pointLight position={[-2, -2, 2]} intensity={2} color="#3060ff" />
      <pointLight position={[0, -3, -2]} intensity={1.5} color="#00ccff" />
      <spotLight
        position={[0, 5, 0]}
        intensity={4}
        color="#cc80ff"
        angle={0.6}
        penumbra={0.5}
        castShadow
      />
      <Environment preset="night" />
      <Bottle
        isSpinning={isSpinning}
        targetAngle={targetAngle}
        onSpinComplete={onSpinComplete}
      />

      {/* Glow ring at base */}
      <mesh position={[0, -0.85, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.35, 0.55, 64]} />
        <meshStandardMaterial
          color="#8040ff"
          emissive="#6020ee"
          emissiveIntensity={1.5}
          transparent
          opacity={0.6}
          side={THREE.DoubleSide}
        />
      </mesh>
    </>
  );
}

interface SpinBottle3DProps {
  players: string[];
  onPlayerSelected: (player: string) => void;
  disabled?: boolean;
}

export default function SpinBottle3D({
  players,
  onPlayerSelected,
  disabled,
}: SpinBottle3DProps) {
  const [isSpinning, setIsSpinning] = useState(false);
  const [targetAngle, setTargetAngle] = useState(0);
  const selectedPlayerRef = useRef<string>("");

  const handleSpin = useCallback(() => {
    if (isSpinning || disabled || players.length < 2) return;

    const selectedIndex = Math.floor(Math.random() * players.length);
    selectedPlayerRef.current = players[selectedIndex];

    // Calculate angle to point at that player
    const anglePerPlayer = (Math.PI * 2) / players.length;
    const randomExtra = Math.random() * anglePerPlayer * 0.8;
    const angle = selectedIndex * anglePerPlayer + randomExtra;

    setTargetAngle(angle);
    setIsSpinning(true);
  }, [isSpinning, disabled, players]);

  const handleSpinComplete = useCallback(() => {
    setIsSpinning(false);
    onPlayerSelected(selectedPlayerRef.current);
  }, [onPlayerSelected]);

  return (
    <div
      className="relative w-full flex flex-col items-center"
      style={{ height: "300px" }}
    >
      {/* Player dots around the bottle */}
      {players.length >= 2 && (
        <div className="absolute inset-0 pointer-events-none">
          {players.map((player, i) => {
            const angle = (i / players.length) * Math.PI * 2 - Math.PI / 2;
            const radius = 115;
            const cx = 50 + (Math.cos(angle) * radius) / 2.6;
            const cy = 48 + (Math.sin(angle) * radius) / 3.0;
            return (
              <div
                key={player}
                className="absolute transform -translate-x-1/2 -translate-y-1/2 flex flex-col items-center"
                style={{ left: `${cx}%`, top: `${cy}%` }}
              >
                <div
                  className="w-9 h-9 rounded-full flex items-center justify-center text-xs font-black"
                  style={{
                    background: "oklch(0.68 0.28 300 / 0.18)",
                    border: "1.5px solid oklch(0.68 0.28 300 / 0.55)",
                    color: "oklch(0.85 0.2 300)",
                    boxShadow: "0 0 8px oklch(0.68 0.28 300 / 0.3)",
                    backdropFilter: "blur(4px)",
                  }}
                >
                  {player.slice(0, 1).toUpperCase()}
                </div>
                <span
                  className="text-[9px] font-semibold mt-0.5 max-w-[52px] truncate"
                  style={{ color: "oklch(0.75 0.1 285)" }}
                >
                  {player}
                </span>
              </div>
            );
          })}
        </div>
      )}

      {/* Radial glow platform under bottle */}
      <div
        className="absolute pointer-events-none"
        style={{
          bottom: "28px",
          left: "50%",
          transform: "translateX(-50%)",
          width: "130px",
          height: "18px",
          borderRadius: "50%",
          background: "oklch(0.68 0.28 300 / 0.18)",
          filter: "blur(10px)",
        }}
      />

      {/* 3D Canvas */}
      <button
        type="button"
        data-ocid="home.spin_button"
        className="relative w-44 h-56 cursor-pointer bg-transparent p-0 border-none outline-none"
        onClick={handleSpin}
        aria-label="Spin the bottle"
        disabled={disabled}
        style={{
          filter: isSpinning
            ? "drop-shadow(0 0 24px oklch(0.68 0.28 300 / 0.9))"
            : "drop-shadow(0 0 14px oklch(0.68 0.28 300 / 0.55))",
          transition: "filter 0.3s ease",
        }}
      >
        <Canvas
          camera={{ position: [0, 1.5, 4], fov: 35 }}
          gl={{ antialias: true, alpha: true }}
          style={{ background: "transparent" }}
        >
          <Scene
            isSpinning={isSpinning}
            targetAngle={targetAngle}
            onSpinComplete={handleSpinComplete}
          />
        </Canvas>
      </button>

      {/* TAP TO SPIN label */}
      {!disabled && !isSpinning && (
        <div
          className="absolute bottom-1 flex flex-col items-center pointer-events-none"
          style={{ animation: "neonPulse 2s ease-in-out infinite" }}
        >
          <div
            className="flex items-center gap-1.5 px-4 py-1.5 rounded-full text-[11px] font-black tracking-widest uppercase"
            style={{
              background: "oklch(0.68 0.28 300 / 0.12)",
              border: "1px solid oklch(0.68 0.28 300 / 0.45)",
              color: "oklch(0.88 0.22 300)",
              textShadow: "0 0 10px oklch(0.68 0.28 300 / 0.8)",
              boxShadow: "0 0 14px oklch(0.68 0.28 300 / 0.2)",
              backdropFilter: "blur(6px)",
            }}
          >
            <span>👆</span>
            <span>Tap to Spin</span>
          </div>
        </div>
      )}

      {/* Spinning indicator */}
      {isSpinning && (
        <div className="absolute bottom-1 pointer-events-none">
          <div
            className="text-[11px] font-black tracking-widest uppercase"
            style={{
              color: "oklch(0.88 0.22 300)",
              textShadow: "0 0 10px oklch(0.68 0.28 300 / 0.9)",
              animation: "neonPulse 0.6s ease-in-out infinite",
            }}
          >
            ✨ Spinning...
          </div>
        </div>
      )}
    </div>
  );
}
