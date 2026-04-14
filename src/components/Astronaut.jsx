import { useGLTF } from "@react-three/drei";
import { useRef, useState, useEffect } from "react";
import { useFrame } from "@react-three/fiber";

export default function Astronaut(props) {
    const { scene } = useGLTF(
        "https://modelviewer.dev/shared-assets/models/Astronaut.glb"
    );

    const groupRef = useRef();
    const baseY = useRef(0);
    const progress = useRef(0);
    const [isJumping, setIsJumping] = useState(false);

    const jumpHeight = 0.5; // Altura del salto
    const duration = 0.6;   // Duración en segundos

    // Guardar la posición inicial en Y
    useEffect(() => {
        if (groupRef.current) {
            baseY.current = groupRef.current.position.y;
        }
    }, []);

    useFrame((_, delta) => {
        if (!isJumping) return;

        progress.current += delta / duration;

        if (progress.current >= 1) {
            progress.current = 0;
            setIsJumping(false);
            groupRef.current.position.y = baseY.current;
            return;
        }

        // Movimiento parabólico del salto
        const yOffset = Math.sin(progress.current * Math.PI) * jumpHeight;
        groupRef.current.position.y = baseY.current + yOffset;
    });

    const handleClick = (e) => {
        e.stopPropagation();
        if (!isJumping) {
            progress.current = 0;
            setIsJumping(true);
        }
    };

    return (
        <group
            ref={groupRef}
            onClick={handleClick}
            onPointerOver={() => (document.body.style.cursor = "pointer")}
            onPointerOut={() => (document.body.style.cursor = "default")}
            {...props}
            dispose={null}
            
        >
            <primitive object={scene} />
        </group>
    );
}

useGLTF.preload(
    "https://modelviewer.dev/shared-assets/models/Astronaut.glb"
);