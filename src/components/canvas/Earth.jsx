import VisibleScene from "./VisibleScene";
import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, useGLTF } from "@react-three/drei";

import CanvasLoader from "../Loader";

const Earth = () => {
  const earth = useGLTF(import.meta.env.PROD ? "/planet/scene.glb" : "/planet/scene.gltf");

  return (
    <primitive object={earth.scene} scale={2.15} position-y={0} rotation-y={0} />
  );
};

const EarthCanvas = () => {
  return (
    <VisibleScene fallback={<a href="https://www.linkedin.com/in/austin-vilakazi/">Connect with Austin on LinkedIn</a>}>
    {active => <Canvas
      fallback={<span>3D view unavailable</span>}
      frameloop='demand'
      dpr={[1, 1.25]}
      gl={{ powerPreference: "high-performance" }}
      camera={{
        fov: 45,
        near: 0.1,
        far: 200,
        position: [-4, 3, 6],
      }}
    >
      <Suspense fallback={<CanvasLoader />}>
        <OrbitControls
          autoRotate={active} enablePan={false}
          enableZoom={false}
          maxPolarAngle={Math.PI / 2}
          minPolarAngle={Math.PI / 2}
        />
        <Earth />

        
      </Suspense>
    </Canvas>}
    </VisibleScene>
  );
};

export default EarthCanvas;
