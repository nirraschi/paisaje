import React from 'react'
import { Canvas } from '@react-three/fiber'
import { OrbitControls, useGLTF, Environment } from '@react-three/drei'

const Scene1 = () => {

    function Model({ path, position, scale = 1 }) {
        const { scene } = useGLTF(path);
        return <primitive object={scene} position={position} scale={scale} />;
    }
    useGLTF.preload('/obj/island.glb')
    useGLTF.preload('/obj/bear.glb')

    return (
        <div className='w-screen h-screen'>
            <Canvas >
                <ambientLight />
                <pointLight position={[10, 10, 10]} />
                <group position={[0, 0, 0]}>
                    <mesh>
                        <Model path="/obj/bear.glb"
                            position={[1, 0, 0]}
                            scale={1} />
                        <meshStandardMaterial color="blue" />
                    </mesh>
                </group>



                <Model path="/obj/island.glb"
                    position={[0, 0, 0]}
                    scale={1} />

            

                <OrbitControls />
                <Environment preset="sunset" />

            </Canvas>
        </div>
    )
}

export default Scene1