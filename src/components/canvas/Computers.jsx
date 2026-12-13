import PropTypes from "prop-types";
import VisibleScene from "./VisibleScene";
import { Suspense, useEffect, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, useGLTF } from "@react-three/drei";

import CanvasLoader from "../Loader";

const Computers = ({ isMobile }) => {
  const computer = useGLTF(import.meta.env.PROD ? "/desktop_pc/scene.glb" : "/desktop_pc/scene.gltf");

  return (
    <mesh>
      <hemisphereLight intensity={0.15} groundColor='black' />
      <spotLight
        position={[-20, 50, 10]}
        angle={0.12}
        penumbra={1}
        intensity={1}

        shadow-mapSize={1024}
      />
      <pointLight intensity={80} />
      <primitive
        object={computer.scene}
        scale={isMobile ? 0.59 : 0.75}
        position={isMobile ? [-3, -1.9, -1.6] : [-4, -5, -2]}
        rotation={[-0.01, -0.2, -0.1]}
      />
    </mesh>
  );
};

Computers.propTypes = { isMobile: PropTypes.bool.isRequired };

const ComputersCanvas = () => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    // Add a listener for changes to the screen size
    const mediaQuery = window.matchMedia("(max-width: 768px)");

    // Set the initial value of the `isMobile` state variable
    setIsMobile(mediaQuery.matches);

    // Define a callback function to handle changes to the media query
    const handleMediaQueryChange = (event) => {
      setIsMobile(event.matches);
    };

    // Add the callback function as a listener for changes to the media query
    mediaQuery.addEventListener("change", handleMediaQueryChange);

    // Remove the listener when the component is unmounted
    return () => {
      mediaQuery.removeEventListener("change", handleMediaQueryChange);
    };
  }, []);

  return (
    <VisibleScene className="computer-stage" fallback={<a href="https://www.linkedin.com/in/austin-vilakazi/">Connect with Austin on LinkedIn</a>}>
    <Canvas
      frameloop='demand'
      fallback={<span>3D view unavailable</span>}
      dpr={[1, 1.25]}
      camera={{ position: [20, 3, 5], fov: 25 }}
      gl={{ powerPreference: "high-performance" }}
    >
      <Suspense fallback={<CanvasLoader />}>
        <OrbitControls enablePan={false} enableDamping={false}
          enableZoom={false}
          maxPolarAngle={Math.PI / 2}
          minPolarAngle={Math.PI / 2}
        />
        <Computers isMobile={isMobile} />
      </Suspense>

      
    </Canvas>
    </VisibleScene>
  );
};

export default ComputersCanvas;
