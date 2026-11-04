"use client";

import { MotionConfigContext } from "motion/react";
import { useRef, useMemo, useSyncExternalStore, useContext, useLayoutEffect } from "react";
import { Canvas, useFrame, useThree, extend } from "@react-three/fiber";
import { OrbitControls, Effects } from "@react-three/drei";
import { UnrealBloomPass, type OrbitControls as OrbitControlsImpl } from "three-stdlib";
import * as THREE from "three";
import { cn } from "@/lib/utils";

/**
 * "user" (the default) follows a surrounding <MotionConfig reducedMotion>,
 * then the visitor's "reduce motion" device setting. "always" and "never"
 * force the calm or the full version.
 */
export type ReducedMotion = "user" | "always" | "never";

const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

function subscribeToReducedMotion(onChange: () => void) {
  const query = window.matchMedia(REDUCED_MOTION_QUERY);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

// The prop wins, then MotionConfig, then the device setting. The device is
// read as "no" while server rendering, so hydration always matches.
function useShouldReduceMotion(mode: ReducedMotion = "user") {
  const device = useSyncExternalStore(
    subscribeToReducedMotion,
    () => window.matchMedia(REDUCED_MOTION_QUERY).matches,
    () => false,
  );
  const config = useContext(MotionConfigContext).reducedMotion;
  if (mode !== "user") return mode === "always";
  if (config === "always" || config === "never") return config === "always";
  return device;
}

// Extend Three.js with UnrealBloomPass
extend({ UnrealBloomPass });

// Declare the extended JSX elements
declare module "@react-three/fiber" {
  interface ThreeElements {
    unrealBloomPass: {
      threshold?: number;
      strength?: number;
      radius?: number;
    };
  }
}

// Moon shape. Crater depth 0 keeps the surface smooth; raise it for pits.
const RADIUS = 60;
const CRATER = 0;
const SPIN = 0.25;

// Seeded random numbers, so the starting scatter is the same on every render
// (and the component stays pure).
function seededRandom(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const ParticleSwarm = ({ reduce = false }: { reduce?: boolean }) => {
  const meshRef = useRef<THREE.InstancedMesh>(null!);
  const count = 3000;
  const speedMult = 1;
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const target = useMemo(() => new THREE.Vector3(), []);
  const pColor = useMemo(() => new THREE.Color(), []);

  const positions = useMemo(() => {
    const random = seededRandom(1);
    const pos: THREE.Vector3[] = [];
    for (let i = 0; i < count; i++) {
      pos.push(
        new THREE.Vector3(
          (random() - 0.5) * 100,
          (random() - 0.5) * 100,
          (random() - 0.5) * 100,
        ),
      );
    }
    return pos;
  }, []);

  // Material & Geometry
  const material = useMemo(
    () => new THREE.MeshBasicMaterial({ color: 0xffffff }),
    [],
  );
  const geometry = useMemo(() => new THREE.TetrahedronGeometry(0.25), []);

  useFrame((state) => {
    if (!meshRef.current) return;
    // Reduced motion holds the moon still; it can still be dragged and zoomed.
    const time = reduce ? 0 : state.clock.getElapsedTime() * speedMult;

    for (let i = 0; i < count; i++) {
      const radius = RADIUS;
      const crater = CRATER;
      const spin = SPIN;

      const t = time * spin;
      const f = i / (count - 1);

      // Fibonacci sphere distribution
      const ga = 2.399963229728653; // golden angle
      const y = 1 - 2 * f;
      const r = Math.sqrt(1 - y * y);
      const theta = i * ga + t * 0.25;

      let x = Math.cos(theta) * r;
      let z = Math.sin(theta) * r;

      // procedural crater field
      const n =
        Math.sin(x * 18.0 + t * 0.2) * Math.sin(y * 22.0) * Math.sin(z * 18.0);

      const displacement = 1 + n * crater * 0.05;

      // scale to moon radius
      x *= radius * displacement;
      const yy = y * radius * displacement;
      z *= radius * displacement;

      // slow planetary rotation
      const ct = Math.cos(t);
      const st = Math.sin(t);

      const rx = x * ct - z * st;
      const rz = x * st + z * ct;

      target.set(rx, yy, rz);

      // approximate normal for lighting
      const invLen = 1 / Math.sqrt(rx * rx + yy * yy + rz * rz);
      const nx = rx * invLen;
      const ny = yy * invLen;
      const nz = rz * invLen;

      // fixed sunlight direction
      const lx = 0.4;
      const ly = 0.7;
      const lz = 0.5;

      const light = Math.max(0, nx * lx + ny * ly + nz * lz);

      // moon gray shading
      const l = 0.25 + light * 0.55 + n * 0.05;

      pColor.setHSL(0, 0, l);

      positions[i].lerp(target, 0.1);
      dummy.position.copy(positions[i]);
      dummy.updateMatrix();
      meshRef.current.setMatrixAt(i, dummy.matrix);
      meshRef.current.setColorAt(i, pColor);
    }
    meshRef.current.instanceMatrix.needsUpdate = true;
    if (meshRef.current.instanceColor)
      meshRef.current.instanceColor.needsUpdate = true;
  });

  return <instancedMesh ref={meshRef} args={[geometry, material, count]} />;
};

/**
 * Places the camera so the moon spans `fill` of the canvas's shorter side,
 * whatever the container's size or aspect ratio, and scales the zoom limits
 * to match. Runs again whenever the canvas is resized.
 */
const FitCamera = ({ fill }: { fill: number }) => {
  // Subscribed to so the effect re-runs when they change; the instances are
  // read through get() so they are mutated outside React's render data.
  const get = useThree((s) => s.get);
  const hasControls = useThree((s) => s.controls !== null);
  const width = useThree((s) => s.size.width);
  const height = useThree((s) => s.size.height);

  useLayoutEffect(() => {
    if (!width || !height) return;
    const state = get();
    const camera = state.camera as THREE.PerspectiveCamera;
    const controls = state.controls as OrbitControlsImpl | null;
    const vHalf = THREE.MathUtils.degToRad(camera.fov / 2);
    const hHalf = Math.atan(Math.tan(vHalf) * (width / height));
    const half = Math.min(vHalf, hHalf);
    // The sphere's silhouette subtends asin(R / d); solve d for the angle
    // that covers `fill` of the narrower half-view.
    const silhouette = Math.atan(Math.tan(half) * Math.min(Math.max(fill, 0.1), 1.5));
    const distance = RADIUS / Math.sin(Math.min(silhouette, Math.PI / 2 - 0.01));

    camera.position.setLength(distance);
    camera.updateProjectionMatrix();
    if (controls) {
      controls.minDistance = distance * 0.45;
      controls.maxDistance = distance * 2;
      controls.update();
    }
  }, [get, hasControls, width, height, fill]);

  return null;
};

const SphereShader = ({
  className,
  fill = 0.8,
  reducedMotion = "user",
}: {
  className?: string;
  /**
   * How much of the container's shorter side the moon spans, from 0.1 to
   * 1.5 (above 1 it overflows the edges). @default 0.8
   */
  fill?: number;
  /** Reduced-motion behaviour; see ReducedMotion. @default "user" */
  reducedMotion?: ReducedMotion;
}) => {
  const reduce = useShouldReduceMotion(reducedMotion);
  return (
    <div className={cn("relative w-full h-screen bg-black overflow-hidden", className)}>
      {/* Optional overlay text */}
      {/* <div className="absolute bottom-4 left-4 text-white/30 text-xs font-mono z-10">
        Procedural Moon • {new Date().getFullYear()}
      </div> */}

      {/* Canvas container */}
      <Canvas
        aria-hidden="true"
        camera={{ position: [0, 0, 100], fov: 60 }}
        className="w-full h-full"
      >
        <fog attach="fog" args={["#000000", 0.01]} />
        <ParticleSwarm reduce={reduce} />
        {/* Zoom limits are set by FitCamera, relative to the fitted distance. */}
        <OrbitControls
          makeDefault
          autoRotate={!reduce}
          autoRotateSpeed={1.5}
          enableZoom={true}
          enablePan={true}
          enableDamping={true}
          dampingFactor={0.05}
          rotateSpeed={0.5}
          zoomSpeed={1.2}
          panSpeed={0.8}
        />
        <FitCamera fill={fill} />
        <Effects disableGamma>
          <unrealBloomPass threshold={0} strength={1.8} radius={0.4} />
        </Effects>
      </Canvas>
    </div>
  );
};

export default SphereShader;