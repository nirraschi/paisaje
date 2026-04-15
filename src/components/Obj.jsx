import React, { useMemo } from "react";
import { useGLTF } from '@react-three/drei'


function Obj({ path, ...props }) {
    const { scene } = useGLTF(path);
    //console.log(`Modelo cargado: ${name}`, scene);

    const clonedScene = useMemo(() => scene.clone(), [scene]);
    return <primitive object={clonedScene} {...props} />;
    
}
useGLTF.preload('/obj/moon.glb','/obj/earth.glb')


export default Obj