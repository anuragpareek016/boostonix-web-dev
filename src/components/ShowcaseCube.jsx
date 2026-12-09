import { Canvas, useLoader } from "@react-three/fiber";
import { OrbitControls, Environment } from "@react-three/drei";
import * as THREE from "three";
import { useState } from "react";

function TexturedCube() {
    const textures = useLoader(THREE.TextureLoader, [
        "/cube1.jpg", // front
        "/cube2.jpg", // back
        "/cube3.jpg", // right
        "/cube4.jpg", // left
        "/cube5.jpg", // top
        "/cube6.jpg", // bottom
    ]);

    return (
        <mesh rotation={[0.4, 0.4, 0]}>
            <boxGeometry args={[2, 2, 2]} />
            {textures.map((texture, i) => (
                <meshStandardMaterial
                    key={i}
                    attach={`material-${i}`}
                    map={texture}
                    roughness={0.3}
                    metalness={0.2}
                />
            ))}
        </mesh>
    );
}

export default function ShowcaseCube() {
    return (
        <section className="w-full flex flex-col items-center justify-center py-24 relative z-10">
            <div
                className="w-full flex justify-center items-center"
            >
                <Canvas
                    camera={{ position: [5, 5, 5], fov: 50 }}
                    style={{
                        width: "100%",
                        maxWidth: 800,
                        height: 800,
                        marginBottom: "-250px",
                    }}
                >
                    <ambientLight intensity={0.8} />
                    <directionalLight position={[10, 10, 5]} intensity={1.3} />
                    <Environment preset="sunset" />
                    <TexturedCube />
                    <OrbitControls
                        enableZoom={false}
                        autoRotate
                        autoRotateSpeed={6.2}
                    />
                </Canvas>
            </div>
            <h2 className="glow-text glow-cursor mt-10 text-3xl md:text-4xl font-bold text-primary text-center drop-shadow-lg glow-text">
                The BOOSTONIX Dimension
            </h2>

            <p className="text-lg md:text-xl text-white/90 mt-4 text-center max-w-4xl glow-white">
                From clicks to connections than to Success — experience marketing with BOOSTONIX
            </p>
        </section>
    );
}