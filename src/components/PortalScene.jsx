import * as THREE from 'three'
import { useGLTF, MeshPortalMaterial, Clone, Center, Environment } from '@react-three/drei'


function PortalScene({ glbPath, position, bg = '#3d3d5c', trainX = 0 }) {
    const { scene } = useGLTF(glbPath)

    return (
        <group position={position}>
            <mesh>
                <planeGeometry args={[4.5, 3.5]} />
                <MeshPortalMaterial side={THREE.DoubleSide}>
                    <color attach="background" args={[bg]} />
                    {/* 
                      trainX moves content to match train movement.
                      y=2 because portal Y seems flipped.
                    */}
                    <group position={[trainX + 20, 3, 0]}>
                        <Center>
                            <Clone object={scene} />
                        </Center>
                    </group>
                    <ambientLight intensity={0.5} />
                    <directionalLight position={[5, 5, 5]} intensity={1} />
                    <Environment preset="city" background blur={0.8} />
                </MeshPortalMaterial>
            </mesh>
        </group>
    )
}

export default PortalScene