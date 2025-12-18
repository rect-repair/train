import { useState } from 'react'
import { Canvas } from '@react-three/fiber'
import { Fisheye, PerspectiveCamera, Environment } from '@react-three/drei'
import TrainScene from './components/TrainScene'

function App() {
    const [isDragging, setIsDragging] = useState(false)
    const [dragStartX, setDragStartX] = useState(0)
    const [baseOffset, setBaseOffset] = useState(0)
    const [currentDragOffset, setCurrentDragOffset] = useState(0)

    const handleMouseDown = (event) => {
        setIsDragging(true)
        setDragStartX(event.clientX)
        setCurrentDragOffset(0)
    }

    const handleMouseMove = (event) => {
        if (isDragging) {
            const offset = event.clientX - dragStartX
            setCurrentDragOffset(offset)
        }
    }

    const handleMouseUp = () => {
        if (isDragging) {
            setBaseOffset(baseOffset + currentDragOffset)
            setCurrentDragOffset(0)
        }
        setIsDragging(false)
    }

    const handleMouseLeave = () => {
        if (isDragging) {
            setBaseOffset(baseOffset + currentDragOffset)
            setCurrentDragOffset(0)
        }
        setIsDragging(false)
    }

    const dragOffset = baseOffset + currentDragOffset

    return (
        <div
            style={{ width: '100vw', height: '100vh', cursor: isDragging ? 'grabbing' : 'grab' }}
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseLeave}
        >
            <Canvas flat>
                <Fisheye zoom={1}>
                    <ambientLight intensity={Math.PI / 2} />
                    <Environment preset="city" background blur={0.5} />
                    <PerspectiveCamera makeDefault position={[0, 0, 6]} />
                    <TrainScene dragOffset={dragOffset} />
                </Fisheye>
            </Canvas>
        </div>
    )
}

export default App


// import { useState } from 'react'
// import { Canvas } from '@react-three/fiber'
// import { Fisheye, PerspectiveCamera, Environment, ContactShadows } from '@react-three/drei'
// import TrainScene from './components/TrainScene'


// function App() {

//     const [isDragging, setIsDragging] = useState(false)
//     const [dragStartX, setDragStartX] = useState(0)
//     // Track the base position (accumulates between drags)
//     const [baseOffset, setBaseOffset] = useState(0)
//     // Track current drag offset (resets each drag, added to base)
//     const [currentDragOffset, setCurrentDragOffset] = useState(0)

//     // Mouse down = start dragging
//     const handleMouseDown = (event) => {
//         setIsDragging(true)
//         setDragStartX(event.clientX)
//         setCurrentDragOffset(0) // Reset current drag
//         console.log('Drag started at X:', event.clientX)
//     }

//     // Mouse move = update drag offset if we're dragging
//     const handleMouseMove = (event) => {
//         if (isDragging) {
//             // Calculate how far we've moved from the start of THIS drag
//             const offset = event.clientX - dragStartX
//             setCurrentDragOffset(offset)

//             // Total offset = base position + current drag
//             const totalOffset = baseOffset + offset
//             console.log('Dragging - current offset:', offset, 'total:', totalOffset)
//         }
//     }

//     // Mouse up = stop dragging and save the position
//     const handleMouseUp = () => {
//         if (isDragging) {
//             // Save the new base position
//             setBaseOffset(baseOffset + currentDragOffset)
//             setCurrentDragOffset(0)
//         }
//         setIsDragging(false)
//         console.log('Drag ended - saved base position:', baseOffset + currentDragOffset)
//     }

//     // stop dragging
//     const handleMouseLeave = () => {
//         setIsDragging(false)
//     }

//     return (
//         <div
//             style={{ width: '100vw', height: '100vh', cursor: isDragging ? 'grabbing' : 'grab' }}
//             onMouseDown={handleMouseDown}
//             onMouseMove={handleMouseMove}
//             onMouseUp={handleMouseUp}
//             onMouseLeave={handleMouseLeave}
//         >
//             <Canvas
//                 gl={{ localClippingEnabled: true }}
//             >
//                 {/* <Fisheye zoom={1}> */}
//                 <spotLight ={[0, 50, position-30]} decay={0} intensity={Math.PI} castShadow />
//                 {/* <pointLight position={[-10, 3, -10]} color="red" decay={0} intensity={3 * Math.PI} /> */}
//                 <pointLight position={[0, -5, 5]} decay={0} intensity={0.5 * Math.PI} />
//                 {/* <directionalLight position={[0, -5, 0]} color="red" decay={0} intensity={2 * Math.PI} /> */}

//                 <ambientLight intensity={0.2} />
//                 {/* <directionalLight
//                         position={[5, 8, 5]}
//                         intensity={1.8}
//                         castShadow
//                     /> */}
//                 {/* <directionalLight
//                         position={[-5, 3, -5]}
//                         intensity={0.8}
//                         color="#b3d9ff"
//                     /> */}
//                 {/* <Environment preset="warehouse" background blur={0.1} /> */}
//                 <Environment preset="city" background blur={0.8} />
//                 <PerspectiveCamera makeDefault position={[0, 0, 10]} />
//                 <TrainScene dragOffset={baseOffset + currentDragOffset} />
//                 {/* </Fisheye>  */}
//             </Canvas>
//         </div>
//     )
// }

// export default App
