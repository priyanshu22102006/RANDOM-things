import { useLayoutEffect, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import {
  Object3D,
  type InstancedMesh,
  type Points,
  Vector2,
  Vector3,
  Quaternion,
  type Group,
  type PointLight,
} from "three";

const gold = "#d9a764";
const pearl = "#fff1cc";
const violet = "#b39cfe";
const tau = Math.PI * 2;
const steps = (count: number) =>
  Array.from({ length: count }, (_, i) => (tau * i) / count);

function Ring({
  radius,
  wire = 0.026,
  color = gold,
}: {
  radius: number;
  wire?: number;
  color?: string;
}) {
  return (
    <mesh>
      <torusGeometry args={[radius, wire, 12, 80]} />
      <meshStandardMaterial
        color={color}
        metalness={0.74}
        roughness={0.32}
        emissive="#532607"
        emissiveIntensity={0.19}
      />
    </mesh>
  );
}

function Jewel({
  size = 0.06,
  color = pearl,
}: {
  size?: number;
  color?: string;
}) {
  return (
    <mesh>
      <octahedronGeometry args={[size]} />
      <meshStandardMaterial
        color={color}
        emissive={color}
        emissiveIntensity={0.42}
        roughness={0.18}
        metalness={0.28}
      />
    </mesh>
  );
}

function Glass({ compact }: { compact: boolean }) {
  return compact ? (
    <meshPhongMaterial
      color="#988bff"
      transparent
      opacity={0.28}
      shininess={85}
      depthWrite={false}
    />
  ) : (
    <meshPhysicalMaterial
      color="#b8b2ff"
      transparent
      opacity={0.45}
      transmission={0.48}
      ior={1.38}
      roughness={0.13}
      clearcoat={1}
      depthWrite={false}
    />
  );
}

const points = steps(13).map((a) =>
  new Vector3(
    0.73 * Math.cos(a),
    0.75 * Math.sin(a * 3),
    0.62 * Math.sin(a),
  ).multiplyScalar(0.88),
);
const edges = points.map((point, i) => {
  const other = points[(i + 3) % points.length];
  return {
    mid: point.clone().lerp(other, 0.5),
    length: point.distanceTo(other),
    q: new Quaternion().setFromUnitVectors(
      new Vector3(0, 1, 0),
      other.clone().sub(point).normalize(),
    ),
  };
});
function Sphere({ compact }: { compact: boolean }) {
  const web = useRef<Group>(null);
  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    web.current!.rotation.y = t * 0.34;
    web.current!.scale.setScalar(0.96 + Math.sin(t * 2) * 0.06);
  });
  return (
    <group position-y={0.1}>
      <mesh>
        <sphereGeometry args={[0.97, compact ? 32 : 56, compact ? 22 : 40]} />
        <Glass compact={compact} />
      </mesh>
      <group ref={web}>
        {points.map((point, i) => (
          <group key={i} position={point}>
            <Jewel
              size={i % 3 ? 0.047 : 0.085}
              color={i % 3 ? violet : pearl}
            />
          </group>
        ))}
        {edges.map(({ mid, length, q }, i) => (
          <mesh key={i} position={mid} quaternion={q}>
            <cylinderGeometry args={[0.009, 0.009, length, 5]} />
            <meshBasicMaterial color="#c3b0fc" />
          </mesh>
        ))}
      </group>
      <group rotation-x={Math.PI / 2} position-y={-0.79}>
        <Ring radius={0.58} wire={0.056} />
        <group position-z={0.18}>
          <Ring radius={0.39} />
        </group>
        <group position-z={0.31}>
          <Ring radius={0.65} wire={0.054} />
        </group>
      </group>
      {steps(8).map((a) => (
        <group key={a} rotation-y={a}>
          <mesh position={[0, -0.88, 0.48]} rotation-x={0.46}>
            <octahedronGeometry args={[0.145]} />
            <meshStandardMaterial color={gold} metalness={0.6} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

function Chain() {
  const links = useRef<Group>(null),
    spark = useRef<Group>(null);
  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    links.current!.rotation.z = t * 0.22;
    spark.current!.position.set(
      0.84 * Math.cos(t),
      0.84 * Math.sin(t),
      0.3 * Math.sin(4 * t),
    );
  });
  return (
    <group rotation-x={0.38} ref={links}>
      {steps(10).map((a, i) => (
        <group key={a} rotation-z={a}>
          <group
            position-x={0.84}
            rotation-y={i % 2 ? 0.94 : -0.58}
            scale={[0.78, 1.18, 1]}
          >
            <Ring radius={0.34} wire={0.079} color={i % 2 ? gold : "#b5a3db"} />
          </group>
        </group>
      ))}
      <group ref={spark}>
        <Jewel size={0.13} />
      </group>
      <mesh>
        <icosahedronGeometry args={[0.43]} />
        <meshStandardMaterial
          color="#883c14"
          emissive="#f9951a"
          emissiveIntensity={0.38}
          flatShading
        />
      </mesh>
      <mesh>
        <icosahedronGeometry args={[0.47]} />
        <meshBasicMaterial color={pearl} wireframe />
      </mesh>
    </group>
  );
}

function Codex() {
  const leaf = useRef<Group>(null),
    sigil = useRef<Group>(null);
  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    leaf.current!.rotation.z = 0.16 + 2.82 * ((t * 0.32) % 1);
    sigil.current!.rotation.z = t * 0.36;
  });
  return (
    <group rotation={[0.62, -0.32, -0.13]} position-y={-0.32}>
      {[-1, 1].map((side) => (
        <group key={side} rotation-z={side * 0.15}>
          <mesh position={[side * 0.55, -0.16, 0]}>
            <boxGeometry args={[1.14, 0.12, 1.55]} />
            <meshStandardMaterial color="#572a2d" roughness={0.73} />
          </mesh>
          <mesh position={[side * 0.55, -0.09, 0]}>
            <boxGeometry args={[1.13, 0.035, 1.54]} />
            <meshStandardMaterial
              color={gold}
              metalness={0.71}
              roughness={0.36}
            />
          </mesh>
          <mesh position={[side * 0.53, 0, 0]}>
            <boxGeometry args={[1.05, 0.15, 1.44]} />
            <meshStandardMaterial color={pearl} />
          </mesh>
          {steps(7).map((a, i) => (
            <mesh position={[side * 0.52, 0.078, i * 0.147 - 0.47]} key={a}>
              <boxGeometry args={[i % 3 ? 0.76 : 0.58, 0.008, 0.023]} />
              <meshBasicMaterial color="#755545" />
            </mesh>
          ))}
        </group>
      ))}
      <group ref={leaf} position-y={0.075}>
        <mesh position-x={0.5}>
          <boxGeometry args={[1, 0.014, 1.38]} />
          <meshStandardMaterial color="#ffebc5" />
        </mesh>
      </group>
      <group ref={sigil} position={[0, 0.95, 0]}>
        <Ring radius={0.48} wire={0.014} />
        <Ring radius={0.39} wire={0.008} color={pearl} />
        {steps(6).map((a) => (
          <group key={a} rotation-z={a}>
            <group position-y={0.39}>
              <Jewel size={0.055} />
            </group>
          </group>
        ))}
        <Jewel size={0.17} />
      </group>
    </group>
  );
}

function Portal() {
  const tunnel = useRef<Group>(null);
  useFrame(({ clock }) => {
    tunnel.current!.rotation.z = clock.elapsedTime * 0.45;
  });
  return (
    <group scale={[0.72, 1, 1]}>
      <mesh position-z={-0.56}>
        <circleGeometry args={[1.1, 64]} />
        <meshBasicMaterial color="#160f45" />
      </mesh>
      <group ref={tunnel}>
        {steps(10).map((a, i) => (
          <group
            key={a}
            position={[0.09 * Math.cos(a), 0.09 * Math.sin(a), -0.05 * i]}
          >
            <Ring
              radius={1 - 0.088 * i}
              wire={0.016}
              color={i % 2 ? "#71def8" : violet}
            />
          </group>
        ))}
      </group>
      <Ring radius={1.12} wire={0.081} />
      <Ring radius={1.235} wire={0.023} />
      {steps(16).map((a, i) => (
        <group key={a} rotation-z={a}>
          <group position-y={1.18} scale-y={1.6}>
            <Jewel
              size={i % 4 ? 0.047 : 0.12}
              color={i % 4 ? gold : "#8bfbff"}
            />
          </group>
        </group>
      ))}
    </group>
  );
}

const flask = [
  [0, -1],
  [0.52, -0.97],
  [0.8, -0.62],
  [0.83, -0.35],
  [0.72, 0.08],
  [0.28, 0.53],
  [0.25, 0.92],
  [0.32, 0.96],
  [0.32, 1.07],
  [0.22, 1.07],
].map(([x, y]) => new Vector2(x, y));
function Elixir({ compact }: { compact: boolean }) {
  const fluid = useRef<Group>(null),
    bubbles = useRef<Group>(null);
  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    fluid.current!.rotation.z = Math.sin(t * 1.7) * 0.064;
    bubbles.current!.children.forEach(
      (child, i) => (child.position.y = -0.74 + ((t * 0.26 + i * 0.17) % 0.78)),
    );
  });
  return (
    <group>
      <mesh>
        <latheGeometry args={[flask, compact ? 32 : 64]} />
        <Glass compact={compact} />
      </mesh>
      <group ref={fluid}>
        <mesh>
          <latheGeometry
            args={[
              [
                ...flask
                  .slice(0, 5)
                  .map(({ x, y }) => new Vector2(x * 0.92, y * 0.94)),
                new Vector2(0, 0.075),
              ],
              36,
            ]}
          />
          <meshStandardMaterial
            color="#923fa6"
            emissive="#cd3076"
            emissiveIntensity={0.48}
            roughness={0.19}
            transparent
            opacity={0.88}
          />
        </mesh>
        <group ref={bubbles}>
          {steps(8).map((a, i) => (
            <mesh
              key={a}
              position={[0.43 * Math.sin(a), 0, 0.41 * Math.cos(a)]}
            >
              <sphereGeometry args={[0.025 + i * 0.004, 10, 8]} />
              <meshBasicMaterial color="#ffbdee" />
            </mesh>
          ))}
        </group>
      </group>
      <mesh position-y={1.12}>
        <cylinderGeometry args={[0.245, 0.21, 0.24, 20]} />
        <meshStandardMaterial color="#a16b42" />
      </mesh>
      {[0.58, 0.85, 1.01].map((y) => (
        <group key={y} position-y={y} rotation-x={Math.PI / 2}>
          <Ring radius={y > 1 ? 0.32 : 0.26} wire={0.037} />
        </group>
      ))}
      <group position={[0, 0.28, 0.58]}>
        <Jewel size={0.12} />
      </group>
    </group>
  );
}

// All 48 brass divisions share a single draw call.
function Divisions() {
  const marks = useRef<InstancedMesh>(null);
  useLayoutEffect(() => {
    const marker = new Object3D();
    steps(48).forEach((a, i) => {
      marker.rotation.z = a;
      marker.position.set(-0.77 * Math.sin(a), 0.77 * Math.cos(a), 0.15);
      marker.scale.set(0.014, i % 4 ? 0.084 : 0.22, 0.012);
      marker.updateMatrix();
      marks.current!.setMatrixAt(i, marker.matrix);
    });
    marks.current!.instanceMatrix.needsUpdate = true;
  }, []);
  return (
    <instancedMesh ref={marks} args={[undefined, undefined, 48]}>
      <boxGeometry />
      <meshStandardMaterial color={gold} metalness={0.71} roughness={0.36} />
    </instancedMesh>
  );
}

const motes = new Float32Array(
  steps(56).flatMap((a, i) => {
    const radius = 1.04 + 0.37 * Math.sin(i * 4);
    return [
      radius * Math.cos(a),
      0.85 * radius * Math.sin(a),
      0.55 * Math.sin(i * 7),
    ];
  }),
);
function Sparks() {
  const particles = useRef<Points>(null);
  useFrame(({ clock }) => {
    particles.current!.rotation.z = 0.15 * clock.elapsedTime;
    particles.current!.rotation.x = 0.3 * Math.sin(clock.elapsedTime * 0.45);
  });
  return (
    <points ref={particles}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[motes, 3]} />
      </bufferGeometry>
      <pointsMaterial
        color={pearl}
        size={0.018}
        transparent
        opacity={0.78}
        depthWrite={false}
      />
    </points>
  );
}

function Compass() {
  const needle = useRef<Group>(null);
  useFrame(({ clock, pointer }, dt) => {
    const n = needle.current!;
    n.rotation.z +=
      (-pointer.x * 2 + 0.4 * Math.sin(clock.elapsedTime) - n.rotation.z) *
      (1 - Math.exp(-6 * dt));
  });
  return (
    <group rotation={[-0.39, 0.14, 0.1]}>
      <mesh rotation-x={Math.PI / 2}>
        <cylinderGeometry args={[1.08, 1.02, 0.24, 64]} />
        <meshStandardMaterial
          color="#845134"
          metalness={0.68}
          roughness={0.32}
        />
      </mesh>
      <mesh position-z={0.13}>
        <circleGeometry args={[0.96, 64]} />
        <meshStandardMaterial color="#152136" />
      </mesh>
      {[1.04, 0.89, 0.62].map((r, i) => (
        <group key={r} position-z={0.15}>
          <Ring radius={r} wire={i ? 0.017 : 0.081} />
        </group>
      ))}
      <Divisions />
      <group position-y={1.22}>
        <Ring radius={0.18} wire={0.04} />
      </group>
      <group ref={needle} position-z={0.22}>
        {[-1, 1].map((d) => (
          <mesh key={d} position-y={d * 0.37} rotation-z={d < 0 ? Math.PI : 0}>
            <coneGeometry args={[0.125, 0.85, 4]} />
            <meshStandardMaterial color={d < 0 ? pearl : "#f24b44"} />
          </mesh>
        ))}
        <Jewel size={0.135} color={gold} />
      </group>
    </group>
  );
}

const models = [Sphere, Chain, Codex, Portal, Elixir, Compass];
export function Artefact({
  index,
  compact,
}: {
  index: number;
  compact: boolean;
}) {
  const root = useRef<Group>(null),
    keyLight = useRef<PointLight>(null);
  const Model = models[index];
  const age = useRef(0);
  useFrame(({ clock, pointer }, delta) => {
    const t = clock.elapsedTime,
      group = root.current!,
      ease = 1 - Math.exp(-Math.min(delta, 0.06) * 6);
    age.current += Math.min(delta, 0.06);
    const settle = Math.exp(-5 * age.current);
    group.scale.setScalar(1 - 0.18 * settle);
    group.rotation.z = -0.13 * settle;
    keyLight.current!.intensity = 18 + 13 * settle;
    group.position.y = 0.044 * Math.sin(t * 1.24);
    group.rotation.y +=
      (pointer.x * 0.32 + 0.17 * Math.sin(t * 0.6) - group.rotation.y) * ease;
    group.rotation.x += (-pointer.y * 0.19 - group.rotation.x) * ease;
    keyLight.current!.position.set(1.4 + 1.5 * pointer.x, 2 + pointer.y, 3);
  });
  return (
    <>
      <hemisphereLight args={["#fff0d7", "#786298", 1.35]} />
      <directionalLight
        position={[-3, 5, 3]}
        intensity={2.65}
        color="#fff2cd"
      />
      <pointLight ref={keyLight} intensity={23} color="#ffe8c5" />
      <directionalLight position={[3, 2, -3]} intensity={3} color="#b49eff" />
      {!compact && (
        <directionalLight
          position={[-2, -1, -2]}
          intensity={1.4}
          color="#f2b377"
        />
      )}
      <group ref={root} scale={0.82}>
        <Model compact={compact} />
        {!compact && <Sparks />}
      </group>
    </>
  );
}
