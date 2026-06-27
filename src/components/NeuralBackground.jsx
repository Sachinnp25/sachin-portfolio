import { useRef, useMemo, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

const NODE_COUNT = 70;
const CONNECT_DIST = 2.2;
const MOUSE_CONNECT_DIST = 2.6;

// The signature visual: a field of nodes that drift slowly and connect
// to nearby nodes (faint blue) and to the cursor (amber) when close —
// a small live "network" that activates as you move, tying directly
// into the AI/ML subject matter instead of generic particles.
function NeuralField() {
  const { viewport } = useThree();
  const pointsRef = useRef();
  const linesRef = useRef();
  const mouseLinesRef = useRef();
  const mouse = useRef(new THREE.Vector3(9999, 9999, 0));

  const nodes = useMemo(() => {
    const arr = [];
    for (let i = 0; i < NODE_COUNT; i++) {
      arr.push({
        pos: new THREE.Vector3(
          (Math.random() - 0.5) * viewport.width * 1.4,
          (Math.random() - 0.5) * viewport.height * 1.4,
          0
        ),
        vel: new THREE.Vector3(
          (Math.random() - 0.5) * 0.06,
          (Math.random() - 0.5) * 0.06,
          0
        ),
      });
    }
    return arr;
  }, [viewport.width, viewport.height]);

  const positions = useMemo(() => new Float32Array(NODE_COUNT * 3), []);
  const linePositions = useMemo(
    () => new Float32Array(NODE_COUNT * NODE_COUNT * 6),
    []
  );
  const lineColors = useMemo(
    () => new Float32Array(NODE_COUNT * NODE_COUNT * 6),
    []
  );
  const mouseLinePositions = useMemo(
    () => new Float32Array(NODE_COUNT * 6),
    []
  );
  const mouseLineColors = useMemo(() => new Float32Array(NODE_COUNT * 6), []);

  function handlePointerMove(e) {
    mouse.current.x = e.point.x;
    mouse.current.y = e.point.y;
  }

  useFrame(() => {
    const halfW = (viewport.width * 1.4) / 2;
    const halfH = (viewport.height * 1.4) / 2;

    for (let i = 0; i < nodes.length; i++) {
      const n = nodes[i];
      n.pos.addScaledVector(n.vel, 1);
      if (n.pos.x > halfW || n.pos.x < -halfW) n.vel.x *= -1;
      if (n.pos.y > halfH || n.pos.y < -halfH) n.vel.y *= -1;
      positions[i * 3] = n.pos.x;
      positions[i * 3 + 1] = n.pos.y;
      positions[i * 3 + 2] = 0;
    }
    pointsRef.current.geometry.attributes.position.needsUpdate = true;

    let lineIdx = 0;
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const dist = nodes[i].pos.distanceTo(nodes[j].pos);
        if (dist < CONNECT_DIST) {
          const opacity = 1 - dist / CONNECT_DIST;
          const base = lineIdx * 6;
          linePositions[base] = nodes[i].pos.x;
          linePositions[base + 1] = nodes[i].pos.y;
          linePositions[base + 2] = 0;
          linePositions[base + 3] = nodes[j].pos.x;
          linePositions[base + 4] = nodes[j].pos.y;
          linePositions[base + 5] = 0;
          const c = opacity * 0.45;
          for (let k = 0; k < 2; k++) {
            lineColors[base + k * 3] = 0.42;
            lineColors[base + k * 3 + 1] = 0.56;
            lineColors[base + k * 3 + 2] = 0.96;
          }
          lineIdx++;
        }
      }
    }
    linesRef.current.geometry.setDrawRange(0, lineIdx * 2);
    linesRef.current.geometry.attributes.position.needsUpdate = true;
    linesRef.current.geometry.attributes.color.needsUpdate = true;

    let mLineIdx = 0;
    for (let i = 0; i < nodes.length; i++) {
      const dist = nodes[i].pos.distanceTo(mouse.current);
      if (dist < MOUSE_CONNECT_DIST) {
        const base = mLineIdx * 6;
        mouseLinePositions[base] = nodes[i].pos.x;
        mouseLinePositions[base + 1] = nodes[i].pos.y;
        mouseLinePositions[base + 2] = 0;
        mouseLinePositions[base + 3] = mouse.current.x;
        mouseLinePositions[base + 4] = mouse.current.y;
        mouseLinePositions[base + 5] = 0;
        for (let k = 0; k < 2; k++) {
          mouseLineColors[base + k * 3] = 0.96;
          mouseLineColors[base + k * 3 + 1] = 0.65;
          mouseLineColors[base + k * 3 + 2] = 0.14;
        }
        mLineIdx++;
      }
    }
    mouseLinesRef.current.geometry.setDrawRange(0, mLineIdx * 2);
    mouseLinesRef.current.geometry.attributes.position.needsUpdate = true;
    mouseLinesRef.current.geometry.attributes.color.needsUpdate = true;
  });

  return (
    <group onPointerMove={handlePointerMove}>
      {/* invisible plane to capture pointer position across the whole canvas */}
      <mesh position={[0, 0, -0.01]} onPointerMove={handlePointerMove}>
        <planeGeometry args={[viewport.width * 1.4, viewport.height * 1.4]} />
        <meshBasicMaterial transparent opacity={0} />
      </mesh>

      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={NODE_COUNT}
            array={positions}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.06}
          color="#E8E6E1"
          transparent
          opacity={0.55}
          sizeAttenuation
        />
      </points>

      <lineSegments ref={linesRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={NODE_COUNT * NODE_COUNT * 2}
            array={linePositions}
            itemSize={3}
          />
          <bufferAttribute
            attach="attributes-color"
            count={NODE_COUNT * NODE_COUNT * 2}
            array={lineColors}
            itemSize={3}
          />
        </bufferGeometry>
        <lineBasicMaterial vertexColors transparent opacity={0.35} />
      </lineSegments>

      <lineSegments ref={mouseLinesRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={NODE_COUNT * 2}
            array={mouseLinePositions}
            itemSize={3}
          />
          <bufferAttribute
            attach="attributes-color"
            count={NODE_COUNT * 2}
            array={mouseLineColors}
            itemSize={3}
          />
        </bufferGeometry>
        <lineBasicMaterial vertexColors transparent opacity={0.6} />
      </lineSegments>
    </group>
  );
}

export default function NeuralBackground() {
  const [ready, setReady] = useState(false);

  return (
    <div
      className="absolute inset-0 z-0 transition-opacity duration-[1200ms]"
      style={{ opacity: ready ? 1 : 0 }}
    >
      <Canvas
        orthographic
        camera={{ zoom: 80, position: [0, 0, 10] }}
        onCreated={() => setReady(true)}
        dpr={[1, 1.5]}
      >
        <NeuralField />
      </Canvas>
    </div>
  );
}
