import { useThree, useFrame } from '@react-three/fiber'
import { useRef } from 'react'
import * as THREE from 'three'

export function CameraAnimation() {
    const { camera } = useThree();
    const progress = useRef(0);

    const start = new THREE.Vector3(0, 1, 100);
    const end = new THREE.Vector3(-4, 5, 60);
    const target = new THREE.Vector3(0, 1, 0);
    const easeInOutCubic = (t) =>
        t < 0.5
            ? 4 * t * t * t
            : 1 - Math.pow(-2 * t + 2, 3) / 2;

    useFrame((_, delta) => {
        if (progress.current < 1) {
            progress.current = Math.min(
                progress.current + delta * 0.5,
                1
            );

            const easedProgress = easeInOutCubic(progress.current);

            camera.position.lerpVectors(
                start,
                end,
                easedProgress
            );

            camera.lookAt(target);
        }
    });

    return null;
}