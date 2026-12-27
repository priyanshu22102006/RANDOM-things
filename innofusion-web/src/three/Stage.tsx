import { Canvas, useThree, useFrame } from "@react-three/fiber";
import { useEffect, useRef } from "react";
import { Artefact } from "./Artefacts";

function Status({ ready }: { ready: (value: boolean) => void }) {
  const gl = useThree((s) => s.gl);
  const invalidate = useThree((s) => s.invalidate);
  useEffect(() => {
    const canvas = gl.domElement;
    const lost = (e: Event) => {
      e.preventDefault();
      ready(false);
    };
    const restored = () => {
      invalidate();
      ready(true);
    };
    canvas.addEventListener("webglcontextlost", lost);
    canvas.addEventListener("webglcontextrestored", restored);
    const raf = requestAnimationFrame(() =>
      ready(!gl.getContext().isContextLost()),
    );
    return () => {
      cancelAnimationFrame(raf);
      canvas.removeEventListener("webglcontextlost", lost);
      canvas.removeEventListener("webglcontextrestored", restored);
      ready(false);
    };
  }, [gl, invalidate, ready]);
  return null;
}
// Re-key just the short camera move and the selected model, never the renderer.
function Approach() {
  const elapsed = useRef(0);
  useFrame(({ camera }, dt) => {
    if (elapsed.current >= 1.2) return;
    elapsed.current += Math.min(dt, 0.06);
    const remaining = Math.max(0, 1 - elapsed.current / 1.2);
    camera.position.z = 5.25 + 0.38 * remaining ** 3;
  });
  return null;
}
export default function Stage({
  index,
  active,
  ready,
  compact,
}: {
  compact: boolean;
  index: number;
  active: boolean;
  ready: (value: boolean) => void;
}) {
  return (
    <Canvas
      dpr={[1, compact ? 1 : 1.6]}
      frameloop={active ? "always" : "never"}
      camera={{ fov: 37, position: [0, 0, 5.25] }}
      gl={{ alpha: true, antialias: !compact, powerPreference: "low-power" }}
    >
      <Status ready={ready} />
      <Approach key={"camera-" + index} />
      <Artefact key={index} index={index} compact={compact} />
    </Canvas>
  );
}
