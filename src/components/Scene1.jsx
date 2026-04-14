import React from 'react'
import { Canvas } from '@react-three/fiber'
import { OrbitControls, useGLTF, Environment } from '@react-three/drei'
import { CameraAnimation } from './CameraAnimation'
import Astronaut from "./Astronaut";

const Scene1 = () => {

    function Model({ path, name, position = [0, 0, 0], scale = 1 }) {
        const { scene } = useGLTF(path);
        console.log(`Modelo cargado: ${name}`, scene);
        return (
            <primitive
                object={scene}
                position={position}
                scale={scale}
            />
        );
    }
    useGLTF.preload('/obj/island.glb')


    return (
        <div className='w-screen h-screen bg-black'>
            <Canvas >
                <CameraAnimation />
                <ambientLight />
                <pointLight position={[10, 10, 5]} />

                <Astronaut position={[0, 1.36, 0]} scale={1.3} />

                <Model
                    name="Isla"
                    path="/obj/island.glb"
                    position={[0, 0, 0]}
                    scale={1} />

                <OrbitControls target={[0, 1, 0]} />
                <Environment preset="sunset" />

            </Canvas>
        </div>
    )
}

export default Scene1