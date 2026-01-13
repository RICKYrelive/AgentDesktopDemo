import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Stars, OrbitControls } from '@react-three/drei'
import ParticleHead from './ParticleHead'

export default function Scene({ animationStage, onAnimationComplete }) {
    const controlsRef = useRef()

    useFrame(() => {
        if (controlsRef.current) {
            if (animationStage === 0) {
                controlsRef.current.autoRotate = true
                controlsRef.current.autoRotateSpeed = 0.5
                controlsRef.current.enabled = true
            } else {
                controlsRef.current.autoRotate = false
                // 在第二下空格后，禁用OrbitControls以允许程序控制相机
                if (animationStage >= 2) {
                    controlsRef.current.enabled = false
                } else {
                    controlsRef.current.enabled = true
                }
            }
        }
    })

    return (
        <>
            {/* 背景 */}
            <color attach="background" args={['#000003']} />

            {/* 星空 */}
            <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={0.3} />

            {/* 粒子头 */}
            <ParticleHead animationStage={animationStage} onAnimationComplete={onAnimationComplete} />

            {/* 光照 */}
            <ambientLight intensity={0.5} />
            <pointLight position={[10, 10, 10]} />

            {/* 轨道控制 */}
            <OrbitControls
                ref={controlsRef}
                enableZoom={true}
                enablePan={false}
                minDistance={2}
                maxDistance={20}
            />
        </>
    )
}
