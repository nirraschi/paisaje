import React, { useRef, useState, useEffect } from "react";
import { useGLTF } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

function Rocket(props) {
    const { scene } = useGLTF("/obj/rocket.glb");

    // Referencias
    const groupRef = useRef();
    const basePosition = useRef(new THREE.Vector3());
    const finalPosition = useRef(new THREE.Vector3());
    const progress = useRef(0);

    // Estado de la animación
    const [isMoving, setIsMoving] = useState(false);

    // Configuración del movimiento
    const height = 12;   // Altura del despegue
    const largo = 9;    
    const duration = 2;  // Duración en segundos

    // Guardar la posición inicial del cohete
    useEffect(() => {
        if (groupRef.current) {
            basePosition.current.copy(groupRef.current.position);
            finalPosition.current.set(
                basePosition.current.x + largo,
                basePosition.current.y + height,
                basePosition.current.z
            );
        }
    }, []);

    // Función de easing para suavizar el movimiento
    const easeInOutCubic = (t) =>
        t < 0.5
            ? 4 * t * t * t
            : 1 - Math.pow(-2 * t + 2, 3) / 2;

    // Animación en cada frame
    useFrame((_, delta) => {
        if (!isMoving || !groupRef.current) return;

        // Incrementa el progreso según el tiempo
        progress.current += delta / duration;
        progress.current = Math.min(progress.current, 1);

        // Aplicar easing
        const easedProgress = easeInOutCubic(progress.current);

        // Interpolación entre la posición inicial y final
        groupRef.current.position.lerpVectors(
            basePosition.current,
            finalPosition.current,
            easedProgress
        );

        // Finaliza la animación
        if (progress.current >= 1) {
            setIsMoving(false);

            // Regresa a la posición inicial después de una breve pausa
            setTimeout(() => {
                if (groupRef.current) {
                    groupRef.current.position.copy(basePosition.current);
                }
                progress.current = 0;
            }, 500);
        }
    });

    // Manejar clic
    const handleClick = (e) => {
        e.stopPropagation();
        if (!isMoving) {
            progress.current = 0;

            // Recalcular posiciones por si el cohete se movió
            basePosition.current.copy(groupRef.current.position);
            finalPosition.current.set(
                basePosition.current.x + largo,
                basePosition.current.y + height,
                basePosition.current.z
            );

            setIsMoving(true);
        }
    };

    return (
        <group
            ref={groupRef}
            {...props}
            dispose={null}
            onClick={handleClick}
        >
            <primitive object={scene} />
        </group>
    );
}

// Precarga del modelo
useGLTF.preload("/obj/rocket.glb");

export default Rocket;