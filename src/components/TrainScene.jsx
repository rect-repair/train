import * as THREE from 'three'
import { RoundedBox, MeshPortalMaterial, Center, Clone, Environment } from '@react-three/drei'
import { useGLTF } from '@react-three/drei'
import { geometry } from 'maath'
import { extend } from '@react-three/fiber'

extend(geometry)

function TrainCar({
    position,
    glbPath = null,
    bg = '#3d3d5c',
    modelScale = 1,
    modelRotation = [0, 0, 0],
    modelPosition = [0, 0, -0.5],
}) {
    const width = 5.5
    const height = 4
    const depth = 1

    const interiorColor = '#ffffff'
    const frameColor = '#f5f5f5'
    const windowTint = 0.08

    return (
        <group position={position}>
            {/* Car body */}
            <RoundedBox
                args={[width, height * 0.8, -depth]}
                position={[0, 0, 0]}
                radius={0.2}
                smoothness={2}
            >
                <meshStandardMaterial color={frameColor} />
            </RoundedBox>



            {/* Back wall (inside) */}
            {/* <mesh position={[0, 0, -depth / 2 + 0.05]}>
                <roundedPlaneGeometry args={[width - 0.4, height - 0.4]} />
                <meshStandardMaterial color={interiorColor} side={THREE.DoubleSide} />
            </mesh> */}

            {/* Window glass at the front */}
            <mesh position={[0, 0, depth / 2 + 0.2]}>
                <roundedPlaneGeometry args={[width, height * 0.8]} />
                <meshStandardMaterial
                    color={"#ffffff"}
                    transparent
                    opacity={windowTint}
                />
            </mesh>

            {/* Model inside the car — ONLY if glbPath is truthy */}
            {glbPath && (
                <Model
                    url={glbPath}
                    position={modelPosition}
                    scale={modelScale}
                    rotation={modelRotation}
                />
            )}
            <ambientLight intensity={0.1} />
            <Environment preset="city" background blur={0.8} />
        </group>
    )
}

/**
 * Train with drag movement
 */
function TrainScene({ dragOffset = 0 }) {
    const cars = [
        {
            id: 1,
            glbPath: '/bedroom.glb',
            bg: '#3d3d5c',
            modelScale: 2,
            modelRotation: [0, Math.PI / 2, 0],
            modelPosition: [0, 0, 0]
        },
        {
            id: 2,
            glbPath: '/McCree.glb',
            bg: '#5c3d3d',
            modelScale: 1,
            modelRotation: [0, 0, 0],
            modelPosition: [0, 0, 0]
        },
        {
            id: 3,
            glbPath: '/writing_paper.glb',
            bg: '#3d5c4d',
            modelScale: 2,
            modelRotation: [Math.PI / 2, Math.PI / 2, Math.PI],
            modelPosition: [0, 0, 0]
        },
        {
            id: 4, glbPath: '/grass.glb',
            bg: '#4d4d4d',
            modelScale: 2,
            modelRotation: [Math.PI / 2, 0, Math.PI / 2],
            modelPosition: [0, 0, 0]
        },
        { id: 5, glbPath: null, bg: '#4d4d4d' },
    ]

    const spacing = 6
    const trainX = dragOffset * 0.02

    return (
        <group position={[trainX, 0, 0]}>
            {cars.map((car, i) => (
                <TrainCar
                    key={car.id}
                    position={[(i - 2) * spacing, 0, 0]}
                    {...car}
                />
            ))}
        </group>
    )
}

function Model({ url, position = [0, 0, 0], scale = 1, rotation = [0, 0, 0] }) {
    const { scene } = useGLTF(url)

    return (
        <group position={position} scale={scale} rotation={rotation}>
            <Center>
                <Clone object={scene} />
            </Center>
        </group>
    )
}

export default TrainScene