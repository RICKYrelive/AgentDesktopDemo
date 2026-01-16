import { useRef, useState, useEffect } from 'react'
import { useFrame } from '@react-three/fiber'
import { Stars, OrbitControls } from '@react-three/drei'
import * as THREE from 'three'
import ParticleHead from './ParticleHead'

export default function Scene({ animationStage, onAnimationComplete, onThemeProgress, onHeadClick, onDispersionProgress }) {
    const controlsRef = useRef()
    const [themeProgress, setThemeProgress] = useState(0)  // 0=dark, 1=light
    const [animationComplete, setAnimationComplete] = useState(false)

    // 处理动画完成和主题过渡
    const handleAnimationComplete = () => {
        setAnimationComplete(true)
        if (onAnimationComplete) onAnimationComplete()
    }

    // 接收主题进度更新
    const handleThemeProgress = (progress) => {
        setThemeProgress(progress)
        if (onThemeProgress) onThemeProgress(progress)
    }

    useFrame(() => {
        if (controlsRef.current) {
            if (animationStage === 0) {
                controlsRef.current.autoRotate = true
                controlsRef.current.autoRotateSpeed = 0.5
                controlsRef.current.enabled = true
            } else if (animationStage === 1) {
                controlsRef.current.autoRotate = false
                controlsRef.current.enabled = false
            } else if (animationStage >= 2) {
                controlsRef.current.autoRotate = false
                // 动画完成后启用拖动交互
                if (animationComplete) {
                    controlsRef.current.enabled = true
                } else {
                    controlsRef.current.enabled = false
                }
            }
        }
    })

    // 计算背景颜色：从黑色过渡到白色
    const bgColor = new THREE.Color().lerpColors(
        new THREE.Color('#000003'),
        new THREE.Color('#ffffff'),
        themeProgress
    )

    return (
        <>
            {/* 动态背景颜色 */}
            <color attach="background" args={[bgColor]} />

            {/* 星空 - 主题变亮时隐藏 */}
            {themeProgress < 0.5 && (
                <Stars
                    radius={100}
                    depth={50}
                    count={5000}
                    factor={4}
                    saturation={0}
                    fade
                    speed={0.3}
                />
            )}

            {/* 粒子头 */}
            <ParticleHead
                animationStage={animationStage}
                onAnimationComplete={handleAnimationComplete}
                onThemeProgress={handleThemeProgress}
                onHeadClick={onHeadClick}
                onDispersionProgress={onDispersionProgress}
            />

            {/* 光照 */}
            <ambientLight intensity={0.5} />
            <pointLight position={[10, 10, 10]} />

            {/* 轨道控制 - 最终阶段只支持2D平移拖动 */}
            <OrbitControls
                ref={controlsRef}
                enableZoom={animationComplete}
                enablePan={animationComplete}
                enableRotate={!animationComplete}
                minDistance={2}
                maxDistance={20}
            />
        </>
    )
}
