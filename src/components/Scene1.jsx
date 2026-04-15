import React from 'react'
import { Canvas } from '@react-three/fiber'
import { OrbitControls, useGLTF, Environment } from '@react-three/drei'
import { CameraAnimation } from './CameraAnimation'
import Astronaut from "./Astronaut";
import Obj from "./Obj";
import Rocket from "./Rocket";

const Scene1 = () => {

    
    useGLTF.preload('/obj/moon.glb')


    return (
        <div className='w-screen h-screen bg-black'>
            <Canvas camera={{ position: [0, 10, 20], fov: 20 }}>
                <CameraAnimation />


                <ambientLight />
                <pointLight position={[10, 10, 5]} />

                <Astronaut position={[0, 1, 0]} scale={3} />

                <Obj path="/obj/moon.glb" name="Moon" position={[0, -15, 0]} scale={0.8} />
                <Obj path="/obj/earth.glb" name="Earth" position={[0, 0, -100]} scale={0.8} />
                <Rocket  name="Rocket" position={[6, 1, 0]} scale={8} />
                

                <OrbitControls target={[0, 1, 0]} />
                <Environment preset="sunset" />

            </Canvas>
        </div>
    )
}

export default Scene1