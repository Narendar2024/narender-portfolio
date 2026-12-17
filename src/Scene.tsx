import { Canvas, useFrame } from "@react-three/fiber";
import { Sphere } from "@react-three/drei/core/shapes.js";
import { useEffect, useRef, useState } from "react";
import type { Group } from "three";
function Glass({ nodes }: { nodes: number[][] }) {
  const group = useRef<Group>(null);
  useFrame(({ clock }) => {
    group.current!.rotation.z = Math.sin(clock.elapsedTime * 0.55) * 0.015;
  });
  return (
    <group ref={group}>
      {nodes.map(([x, y, d]) => (
        <Sphere key={x} args={[d / 2, 32, 24]} position={[x - 300, 270 - y, 0]}>
          <meshPhongMaterial
            color="#5731bd"
            transparent
            opacity={0.42}
            shininess={35}
            specular="#ede5ff"
          />
        </Sphere>
      ))}
    </group>
  );
}
export default function Scene({ nodes }: { nodes: number[][] }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, set] = useState(true);
  useEffect(() => {
    const observer = new IntersectionObserver(([e]) => set(e.isIntersecting));
    observer.observe(ref.current!);
    return () => observer.disconnect();
  }, []);
  return (
    <div ref={ref} className="absolute inset-0">
      <Canvas
        orthographic
        dpr={[1, 2]}
        frameloop={visible ? "always" : "never"}
        camera={{ position: [0, 0, 800], near: 1, far: 1500 }}
        fallback={<span />}
        resize={{ debounce: 0 }}
      >
        <ambientLight intensity={1.3} />
        <directionalLight position={[-6, 9, 3]} intensity={4} />
        <directionalLight position={[4, -4, 0]} intensity={2} color="#8968ff" />
        <Scaled nodes={nodes} />
      </Canvas>
    </div>
  );
}
import { useThree } from "@react-three/fiber";
function Scaled({ nodes }: { nodes: number[][] }) {
  const width = useThree((s) => s.size.width);
  return (
    <group scale={width / 600}>
      <Glass nodes={nodes} />
    </group>
  );
}
