import { useRef, useMemo, useState, useEffect } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { Text, Html } from '@react-three/drei'
import * as THREE from 'three'

import { MOCK_AGENTS } from '../constants/mockAgents'

const PARTICLE_COUNT = 7500  // 减少50%以提升性能
const MAX_VISIBLE_LABELS = 8
const LABEL_DISTANCE = 5.0

// 生成随机 agent ID
function generateAgentId() {
    const chars = 'abcdefghijklmnopqrstuvwxyz0123456789'
    let result = ''
    for (let i = 0; i < 4; i++) {
        result += chars.charAt(Math.floor(Math.random() * chars.length))
    }
    return `agent_${result}`
}

/**
 * 创建地球形粒子球体 - 模拟大陆和海洋分布
 * 大陆区域粒子更密集，海洋区域更稀疏
 */
function createEarthGeometry(count) {
    const positions = new Float32Array(count * 3)
    const colors = new Float32Array(count * 3)
    const agentIds = []

    // 简化的大陆区域定义（基于经纬度）
    // 返回 true 表示是陆地区域
    function isLand(lat, lon) {
        // 北美洲
        if (lat > 25 && lat < 70 && lon > -130 && lon < -60) return true
        // 南美洲
        if (lat > -55 && lat < 15 && lon > -80 && lon < -35) return true
        // 欧洲
        if (lat > 35 && lat < 70 && lon > -10 && lon < 40) return true
        // 非洲
        if (lat > -35 && lat < 37 && lon > -20 && lon < 55) return true
        // 亚洲
        if (lat > 5 && lat < 75 && lon > 40 && lon < 150) return true
        // 澳大利亚
        if (lat > -45 && lat < -10 && lon > 110 && lon < 155) return true
        // 格陵兰
        if (lat > 60 && lat < 85 && lon > -60 && lon < -15) return true
        // 南极
        if (lat < -60) return true

        return false
    }

    let i = 0
    const radius = 1.0

    while (i < count) {
        // 均匀分布在球面上
        const u = Math.random() * Math.PI * 2  // 0 to 2π (经度)
        const v = Math.acos(2 * Math.random() - 1)  // 0 to π (天顶角)

        // 转换为经纬度
        const lat = 90 - (v * 180 / Math.PI)  // -90 to 90
        const lon = (u * 180 / Math.PI) - 180  // -180 to 180

        const onLand = isLand(lat, lon)

        // 陆地粒子密度更高，海洋更稀疏
        // 海洋有 60% 概率被跳过，使陆地明显更密集
        if (!onLand && Math.random() < 0.6) {
            continue
        }

        // 计算球面坐标
        const x = radius * Math.sin(v) * Math.cos(u)
        const y = radius * Math.cos(v)  // y 轴向上
        const z = radius * Math.sin(v) * Math.sin(u)

        // 陆地稍微凸起一点
        const heightOffset = onLand ? 1.02 : 1.0

        positions[i * 3] = x * heightOffset
        positions[i * 3 + 1] = y * heightOffset
        positions[i * 3 + 2] = z * heightOffset

        agentIds.push(generateAgentId())

        // 颜色分配 - 高对比度，亮度降低75%
        const brightness = 0.25  // 默认亮度系数
        if (onLand) {
            // 陆地：橙色/金色/黄绿色
            const landType = Math.random()
            if (landType < 0.5) {
                // 橙色/金色
                colors[i * 3] = (0.9 + Math.random() * 0.1) * brightness
                colors[i * 3 + 1] = (0.5 + Math.random() * 0.3) * brightness
                colors[i * 3 + 2] = (0.1 + Math.random() * 0.1) * brightness
            } else {
                // 黄绿色
                colors[i * 3] = (0.7 + Math.random() * 0.2) * brightness
                colors[i * 3 + 1] = (0.8 + Math.random() * 0.2) * brightness
                colors[i * 3 + 2] = (0.2 + Math.random() * 0.1) * brightness
            }
        } else {
            // 海洋：深蓝色
            colors[i * 3] = (0.0 + Math.random() * 0.1) * brightness
            colors[i * 3 + 1] = (0.1 + Math.random() * 0.2) * brightness
            colors[i * 3 + 2] = (0.4 + Math.random() * 0.3) * brightness
        }

        i++
    }

    return { positions, colors, agentIds }
}

// 创建散落位置
function createScatteredPositions(count) {
    const pos = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
        const t = Math.random() * Math.PI * 2
        const p = Math.acos(2 * Math.random() - 1)
        const r = 4 + Math.random() * 16
        pos[i * 3] = r * Math.sin(p) * Math.cos(t)
        pos[i * 3 + 1] = r * Math.cos(p)
        pos[i * 3 + 2] = r * Math.sin(p) * Math.sin(t)
    }
    return pos
}

// 创建立方体位置
function createCubePositions(count) {
    const pos = new Float32Array(count * 3)
    const cubeSize = 4
    const particlesPerEdge = Math.ceil(Math.cbrt(count))

    let idx = 0
    for (let i = 0; i < particlesPerEdge && idx < count; i++) {
        for (let j = 0; j < particlesPerEdge && idx < count; j++) {
            for (let k = 0; k < particlesPerEdge && idx < count; k++) {
                const x = (i / (particlesPerEdge - 1) - 0.5) * cubeSize
                const y = (j / (particlesPerEdge - 1) - 0.5) * cubeSize
                const z = (k / (particlesPerEdge - 1) - 0.5) * cubeSize
                pos[idx * 3] = x
                pos[idx * 3 + 1] = y
                pos[idx * 3 + 2] = z
                idx++
            }
        }
    }

    // 剩余粒子填充立方体表面
    while (idx < count) {
        const side = Math.floor(Math.random() * 6)
        const u = Math.random() * 2 - 1
        const v = Math.random() * 2 - 1
        const s = cubeSize / 2

        switch (side) {
            case 0: pos[idx * 3] = s; pos[idx * 3 + 1] = u * s; pos[idx * 3 + 2] = v * s; break
            case 1: pos[idx * 3] = -s; pos[idx * 3 + 1] = u * s; pos[idx * 3 + 2] = v * s; break
            case 2: pos[idx * 3] = u * s; pos[idx * 3 + 1] = s; pos[idx * 3 + 2] = v * s; break
            case 3: pos[idx * 3] = u * s; pos[idx * 3 + 1] = -s; pos[idx * 3 + 2] = v * s; break
            case 4: pos[idx * 3] = u * s; pos[idx * 3 + 1] = v * s; pos[idx * 3 + 2] = s; break
            case 5: pos[idx * 3] = u * s; pos[idx * 3 + 1] = v * s; pos[idx * 3 + 2] = -s; break
        }
        idx++
    }

    return pos
}

// 创建网格位置
function createGridPositions(count) {
    const pos = new Float32Array(count * 3)
    const gridSize = Math.ceil(Math.sqrt(count))
    const totalGridSize = 16  // 网格总尺寸 (增大1倍以倍增间距，面积扩大4倍)
    const spacing = totalGridSize / gridSize
    const halfSize = totalGridSize / 2

    let idx = 0
    for (let i = 0; i < gridSize && idx < count; i++) {
        for (let j = 0; j < gridSize && idx < count; j++) {
            pos[idx * 3] = (i * spacing) - halfSize + spacing / 2
            pos[idx * 3 + 1] = (j * spacing) - halfSize + spacing / 2
            pos[idx * 3 + 2] = 0  // 网格在z=0平面
            idx++
        }
    }

    return pos
}

import ShinyText from './ShinyText'

export default function ParticleHead({ animationStage, onAnimationComplete, onThemeProgress, onHeadClick, onDispersionProgress }) {
    const meshRef = useRef()
    const hitboxRef = useRef()  // 隐形球体用于点击检测
    const progressRef = useRef(0)  // 0=head, 1=scattered
    const cubeProgressRef = useRef(0)  // 0=scattered, 1=grid
    const finalStageProgressRef = useRef(0)  // 最终阶段进度：粒子淡出，真实背景淡入
    const cameraProgressRef = useRef(0)  // 相机移动进度
    const gridCompleteTimeRef = useRef(null)  // 网格完成的时间戳
    const currentPos = useRef(new Float32Array(PARTICLE_COUNT * 3))
    const { camera, gl } = useThree()
    const [visibleLabels, setVisibleLabels] = useState([])
    const [particleOpacity, setParticleOpacity] = useState(0.95)
    const [backgroundOpacity, setBackgroundOpacity] = useState(0)
    const [showGridBackground, setShowGridBackground] = useState(false)
    const labelsRef = useRef([])  // 存储标签的ref和lookAt方法
    const labelsGroupRef = useRef() // Group ref for syncing label rotation with mesh
    const [isHovered, setIsHovered] = useState(false)  // 悬停状态
    const [glowSize, setGlowSize] = useState(0.03)  // 粒子大小，用于光晕效果

    // Interaction State
    const scrollYRef = useRef(0)
    const targetScrollYRef = useRef(0)
    const rotationYRef = useRef(0)
    const targetRotationYRef = useRef(0)
    const panelGroupRef = useRef()
    const isDraggingRef = useRef(false)
    const lastMouseXRef = useRef(0)
    const [hoveredAgentId, setHoveredAgentId] = useState(null)
    const [panelOpacity, setPanelOpacity] = useState(0.3) // Start semi-transparent

    // Scroll-driven dispersion for merged Stage 0/1
    const dispersionProgressRef = useRef(0) // 0 = sphere, 1 = fully dispersed
    const targetDispersionRef = useRef(0)

    // Panel opacity is now driven by dispersion progress (0.3 initially, 0.9 when fully dispersed)
    useEffect(() => {
        // In Stage 2+, always show panel fully before it's replaced by grid
        if (animationStage >= 2) {
            setPanelOpacity(0)
        }
        // Panel opacity in Stage 0 is now handled in useFrame based on dispersionProgressRef
    }, [animationStage])

    const data = useMemo(() => {
        const geo = createEarthGeometry(PARTICLE_COUNT)
        const basePos = new Float32Array(geo.positions.length)
        basePos.set(geo.positions)

        // 创建一个独立的显示位置数组，初始化为头颅位置
        const displayPos = new Float32Array(geo.positions.length)
        displayPos.set(geo.positions)

        return {
            positions: geo.positions,
            colors: geo.colors,
            agentIds: geo.agentIds,
            scatterPos: createScatteredPositions(PARTICLE_COUNT),
            cubePos: createCubePositions(PARTICLE_COUNT),
            gridPos: createGridPositions(PARTICLE_COUNT),
            basePos: basePos,
            displayPos: displayPos  // 用于渲染的位置数组
        }
    }, [])

    // 初始化粒子位置为头颅位置，确保刷新时正确显示
    useEffect(() => {
        if (data.basePos) {
            currentPos.current.set(data.basePos)
        }
    }, [data.basePos])

    // Stage 0/1 Interaction Events (Scroll-driven dispersion)
    useEffect(() => {
        const canvas = gl.domElement

        const handleWheel = (e) => {
            if (animationStage >= 2) return
            e.preventDefault()

            if (animationStage === 0) {
                // Stage 0: Scroll controls dispersion (down = disperse, up = reform)
                targetDispersionRef.current += e.deltaY * 0.002
                targetDispersionRef.current = THREE.MathUtils.clamp(targetDispersionRef.current, 0, 1)
            } else if (animationStage === 1) {
                // Stage 1 (legacy): Scroll controls Y position
                targetScrollYRef.current += e.deltaY * 0.002
                targetScrollYRef.current = THREE.MathUtils.clamp(targetScrollYRef.current, -3, 3)
            }
        }

        const handlePointerDown = (e) => {
            // Allow dragging in Stage 0 when dispersed enough, or always in Stage 1
            if (animationStage >= 2) return
            if (animationStage === 0 && dispersionProgressRef.current < 0.3) return
            isDraggingRef.current = true
            lastMouseXRef.current = e.clientX
        }

        const handlePointerMove = (e) => {
            if (!isDraggingRef.current || animationStage >= 2) return
            if (animationStage === 0 && dispersionProgressRef.current < 0.3) return
            const deltaX = e.clientX - lastMouseXRef.current
            lastMouseXRef.current = e.clientX

            targetRotationYRef.current += deltaX * 0.005
            targetRotationYRef.current = THREE.MathUtils.clamp(targetRotationYRef.current, -0.3, 0.3)
        }

        const handlePointerUp = () => {
            isDraggingRef.current = false
        }

        canvas.addEventListener('wheel', handleWheel, { passive: false })
        canvas.addEventListener('pointerdown', handlePointerDown)
        window.addEventListener('pointermove', handlePointerMove)
        window.addEventListener('pointerup', handlePointerUp)

        return () => {
            canvas.removeEventListener('wheel', handleWheel)
            canvas.removeEventListener('pointerdown', handlePointerDown)
            window.removeEventListener('pointermove', handlePointerMove)
            window.removeEventListener('pointerup', handlePointerUp)
        }
    }, [gl, animationStage])

    // 每帧更新粒子位置
    useFrame((state, dt) => {
        if (!meshRef.current) return

        const currentTime = state.clock.elapsedTime

        // 光晕效果：悬停时平滑增大粒子尺寸（微妙效果，保持粒子本身颜色）
        const targetSize = isHovered && animationStage === 0 ? 0.038 : 0.03
        const newSize = THREE.MathUtils.lerp(glowSize, targetSize, 0.1)
        setGlowSize(newSize)

        // 根据animationStage控制进度
        if (animationStage === 0) {
            // Stage 0: Scroll-driven dispersion
            // Smoothly interpolate dispersion progress
            dispersionProgressRef.current = THREE.MathUtils.lerp(
                dispersionProgressRef.current,
                targetDispersionRef.current,
                0.05
            )

            // Use dispersion progress for particle positions
            progressRef.current = dispersionProgressRef.current

            // Update panel opacity based on dispersion (50% at 0%, 100% at 100%)
            const newPanelOpacity = 0.5 + dispersionProgressRef.current * 0.5
            setPanelOpacity(newPanelOpacity)

            // Report dispersion progress to parent
            if (onDispersionProgress) {
                onDispersionProgress(dispersionProgressRef.current)
            }

            // Smooth rotation for panel
            if (!isDraggingRef.current) {
                targetRotationYRef.current = THREE.MathUtils.lerp(targetRotationYRef.current, 0, 0.02)
            }
            rotationYRef.current = THREE.MathUtils.lerp(rotationYRef.current, targetRotationYRef.current, 0.1)
            if (panelGroupRef.current) {
                panelGroupRef.current.rotation.y = rotationYRef.current
            }

            // Camera: Zoom out as dispersion increases (3.5 -> 9.5)
            const targetZ = 3.5 + dispersionProgressRef.current * 6.0
            camera.position.x = THREE.MathUtils.lerp(camera.position.x, 0, 0.05)
            camera.position.z = THREE.MathUtils.lerp(camera.position.z, targetZ, 0.05)
            camera.position.y = THREE.MathUtils.lerp(camera.position.y, 0, 0.05)
            camera.lookAt(0, 0, 0)
        } else if (animationStage >= 2) {
            // 散落 -> 立方体 -> 网格（缓慢平滑过渡，约1.8秒完成）
            const currentFastLerp = (cubeProgressRef.current < 0.5) ? 0.06 : 0.03
            progressRef.current = THREE.MathUtils.lerp(progressRef.current, 1, currentFastLerp)
            cubeProgressRef.current = THREE.MathUtils.lerp(cubeProgressRef.current, 1, currentFastLerp)
        }

        const prog = progressRef.current
        const cubeProg = cubeProgressRef.current

        // 计算当前目标位置
        for (let i = 0; i < PARTICLE_COUNT; i++) {
            const idx = i * 3

            let targetX, targetY, targetZ

            if (cubeProg < 0.5) {
                // 头颅 <-> 散落
                targetX = THREE.MathUtils.lerp(data.basePos[idx], data.scatterPos[idx], prog)
                targetY = THREE.MathUtils.lerp(data.basePos[idx + 1], data.scatterPos[idx + 1], prog)
                targetZ = THREE.MathUtils.lerp(data.basePos[idx + 2], data.scatterPos[idx + 2], prog)
            } else {
                // 第二下空格：直接从散落到网格（跳过立方体）
                const t = (cubeProg - 0.5) * 2
                targetX = THREE.MathUtils.lerp(data.scatterPos[idx], data.gridPos[idx], t)
                targetY = THREE.MathUtils.lerp(data.scatterPos[idx + 1], data.gridPos[idx + 1], t)
                targetZ = THREE.MathUtils.lerp(data.scatterPos[idx + 2], data.gridPos[idx + 2], t)
            }

            currentPos.current[idx] = targetX
            currentPos.current[idx + 1] = targetY
            currentPos.current[idx + 2] = targetZ

            // 同时更新显示位置
            data.displayPos[idx] = targetX
            data.displayPos[idx + 1] = targetY
            data.displayPos[idx + 2] = targetZ
        }

        // 更新bufferAttribute
        meshRef.current.geometry.attributes.position.needsUpdate = true
        meshRef.current.rotation.y += dt * 0.008

        // 相机移动：在第二下空格后立即开始移动相机到俯瞰位置
        if (animationStage >= 2) {
            cameraProgressRef.current = THREE.MathUtils.lerp(cameraProgressRef.current, 1, 0.02)
            const camProg = cameraProgressRef.current

            // 调试：打印一些粒子位置信息
            if (cubeProg > 0.8 && Math.floor(currentTime * 10) % 10 === 0) {
                console.log('cubeProg:', cubeProg.toFixed(3), 'camProg:', camProg.toFixed(3))
                console.log('粒子位置[0]:', currentPos.current[0].toFixed(2), currentPos.current[1].toFixed(2), currentPos.current[2].toFixed(2))
                console.log('粒子位置[1000]:', currentPos.current[3000].toFixed(2), currentPos.current[3001].toFixed(2), currentPos.current[3002].toFixed(2))
                console.log('相机位置:', camera.position.x.toFixed(2), camera.position.y.toFixed(2), camera.position.z.toFixed(2))
            }

            // 当网格基本形成后（cubeProg > 0.95），记录完成时间
            if (cubeProg > 0.95 && gridCompleteTimeRef.current === null) {
                gridCompleteTimeRef.current = currentTime
                console.log('Grid complete! Waiting 2.5 seconds before fade...')
            }

            // 相机从初始位置平滑移动到正对网格的位置（缓慢移动，营造宏伟感）
            // 网格在z=0平面，相机需要后退到z=-8才能看到整个8x8的网格
            const targetCamZ = 6.0
            camera.position.x = THREE.MathUtils.lerp(camera.position.x, 0, 0.005)
            camera.position.y = THREE.MathUtils.lerp(camera.position.y, 0, 0.005)
            camera.position.z = THREE.MathUtils.lerp(camera.position.z, targetCamZ, 0.01)

            // 强制相机正对网格中心
            camera.lookAt(0, 0, 0)
            camera.up.set(0, 1, 0)
            camera.updateMatrixWorld()

            // 计算网格形成后经过的时间
            const timeSinceGridComplete = gridCompleteTimeRef.current ? currentTime - gridCompleteTimeRef.current : 0
            const cameraReady = Math.abs(camera.position.z - targetCamZ) < 0.5

            // 等待2.5秒后再开始淡出过渡，让用户能看到完整的粒子网格
            if (cubeProg > 0.95 && cameraReady && timeSinceGridComplete > 2.5) {
                // 开始淡出过渡
                finalStageProgressRef.current = THREE.MathUtils.lerp(finalStageProgressRef.current, 1, 0.015)

                // 粒子逐渐完全消失
                const newOpacity = 0.95 * (1 - finalStageProgressRef.current)
                setParticleOpacity(Math.max(newOpacity, 0))

                // 背景点阵逐渐出现
                setShowGridBackground(true)
                const bgOpacity = Math.min(finalStageProgressRef.current * 1.2, 1.0)
                setBackgroundOpacity(bgOpacity)

                // 通知父组件主题进度（用于背景颜色过渡）
                if (onThemeProgress) {
                    onThemeProgress(finalStageProgressRef.current)
                }

                // 停止粒子旋转，让网格保持静止
                meshRef.current.rotation.x = THREE.MathUtils.lerp(meshRef.current.rotation.x, 0, 0.05)
                meshRef.current.rotation.y = THREE.MathUtils.lerp(meshRef.current.rotation.y, 0, 0.05)
                meshRef.current.rotation.z = THREE.MathUtils.lerp(meshRef.current.rotation.z, 0, 0.05)

                // 通知父组件动画完成
                if (finalStageProgressRef.current > 0.98 && onAnimationComplete) {
                    onAnimationComplete()
                }
            }
        }

        // 立方体旋转效果 (在0.25-0.65之间，且未开始淡出)
        if (cubeProg > 0.25 && cubeProg < 0.65 && finalStageProgressRef.current < 0.1) {
            meshRef.current.rotation.x += dt * 2
            meshRef.current.rotation.z += dt * 1
        }

        // 计算可见标签 (hide when panel is visible, i.e., dispersion > 30%)
        const labels = []

        if (animationStage === 0 && dispersionProgressRef.current < 0.3) {
            // Stage 0 with sphere mostly intact: Earth View labels
            const cp = camera.position
            const meshRotation = meshRef.current.rotation

            // Stabilize selection: Always check the same first set of particles
            // We only show labels for these particles if they are on the front side
            for (let i = 0; i < MOCK_AGENTS.length; i++) {
                const idx = i * 3
                const lx = currentPos.current[idx]
                const ly = currentPos.current[idx + 1]
                const lz = currentPos.current[idx + 2]

                // For distance and visibility calculation, use world-space position
                const localPos = new THREE.Vector3(lx, ly, lz)
                const worldPos = localPos.clone().applyEuler(meshRotation)
                const dist = worldPos.distanceTo(cp)

                // Dot product check for visibility (must be on front side of sphere)
                const normal = localPos.clone().normalize().applyEuler(meshRotation)
                const camDir = new THREE.Vector3().subVectors(cp, new THREE.Vector3(0, 0, 0)).normalize()
                const dot = normal.dot(camDir)

                // Only show if it's on the front side (dot > 0) and within distance
                if (dot > 0.15 && dist < LABEL_DISTANCE && dist > 0.5) {
                    const labelPos = localPos.clone()
                    const quaternion = new THREE.Quaternion()
                    const dummy = new THREE.Object3D()
                    dummy.position.copy(labelPos)
                    dummy.lookAt(cp)
                    dummy.updateMatrix()
                    dummy.getWorldQuaternion(quaternion)

                    const mockAgent = MOCK_AGENTS[i]

                    labels.push({
                        id: data.agentIds[i],
                        name: mockAgent ? mockAgent.name : data.agentIds[i],
                        position: [lx, ly, lz], // Use exact particle position
                        quaternion: [quaternion.x, quaternion.y, quaternion.z, quaternion.w],
                        visible: true
                    })
                }
            }
        }
        setVisibleLabels(labels)

        // Sync labels group rotation with mesh rotation
        if (labelsGroupRef.current && meshRef.current) {
            labelsGroupRef.current.rotation.copy(meshRef.current.rotation)
        }
    })

    return (
        <group>
            {/* 隐形球体用于点击和悬停检测 - 在阶段0和1显示 */}
            {animationStage < 2 && (
                <mesh
                    ref={hitboxRef}
                    onClick={(e) => {
                        e.stopPropagation()
                        if (onHeadClick) onHeadClick()
                    }}
                    onPointerOver={(e) => {
                        e.stopPropagation()
                        setIsHovered(true)
                        document.body.style.cursor = 'pointer'
                    }}
                    onPointerOut={(e) => {
                        setIsHovered(false)
                        document.body.style.cursor = 'auto'
                    }}
                >
                    <sphereGeometry args={[1.2, 16, 16]} />
                    <meshBasicMaterial transparent opacity={0} depthTest={false} depthWrite={false} />
                </mesh>
            )}

            <points ref={meshRef}>
                <bufferGeometry>
                    <bufferAttribute
                        attach="attributes-position"
                        count={PARTICLE_COUNT}
                        array={data.displayPos}
                        itemSize={3}
                    />
                    <bufferAttribute
                        attach="attributes-color"
                        count={PARTICLE_COUNT}
                        array={data.colors}
                        itemSize={3}
                    />
                </bufferGeometry>
                <pointsMaterial
                    size={glowSize}
                    vertexColors
                    transparent
                    opacity={particleOpacity}
                    sizeAttenuation
                    blending={THREE.AdditiveBlending}
                    depthWrite={false}
                />
            </points>

            {/* 真实的点阵背景 */}
            {animationStage >= 2 && (
                <group position={[0, 0, 0]}>
                    {/* 点阵背景平面 - 在网格后方 */}
                    <points>
                        <bufferGeometry>
                            <bufferAttribute
                                attach="attributes-position"
                                count={40000}  // 200x200 grid
                                array={(() => {
                                    const positions = new Float32Array(40000 * 3)
                                    const gridSizeX = 200
                                    const gridSizeY = 200
                                    const spacingX = 0.18  // 增大间距让点阵更稀疏
                                    const spacingY = 0.18
                                    const halfSizeX = (gridSizeX * spacingX) / 2
                                    const halfSizeY = (gridSizeY * spacingY) / 2
                                    let idx = 0
                                    for (let i = 0; i < gridSizeX; i++) {
                                        for (let j = 0; j < gridSizeY; j++) {
                                            positions[idx * 3] = (i * spacingX) - halfSizeX
                                            positions[idx * 3 + 1] = (j * spacingY) - halfSizeY
                                            positions[idx * 3 + 2] = -1  // 背景在z=-1，比粒子网格(z=0)稍远
                                            idx++
                                        }
                                    }
                                    return positions
                                })()}
                                itemSize={3}
                            />
                            <bufferAttribute
                                attach="attributes-color"
                                count={40000}
                                array={(() => {
                                    const colors = new Float32Array(40000 * 3)
                                    for (let i = 0; i < 40000; i++) {
                                        // 黑色点阵（适应白色背景）
                                        colors[i * 3] = 0.0
                                        colors[i * 3 + 1] = 0.0
                                        colors[i * 3 + 2] = 0.0
                                    }
                                    return colors
                                })()}
                                itemSize={3}
                            />
                        </bufferGeometry>
                        <pointsMaterial
                            size={0.04}
                            vertexColors
                            transparent
                            opacity={backgroundOpacity}
                            sizeAttenuation={true}
                            depthWrite={false}
                        />
                    </points>
                </group>
            )}

            {/* Stage 0/1: Unified Grid Panel (visible in Stage 0 with scroll-driven opacity) */}
            {animationStage < 2 && (
                <group position={[0, animationStage === 0 ? -4 + dispersionProgressRef.current * 4 : 0, 0]} ref={panelGroupRef}>
                    <Html
                        center
                        transform
                        distanceFactor={animationStage === 0
                            ? 4 * (3.5 + dispersionProgressRef.current * 6.0) / 9.5
                            : 4}
                        zIndexRange={[100, 0]}
                        style={{
                            width: '85vw',
                            maxWidth: '1200px', // Optional: limit max width on huge screens
                            pointerEvents: 'auto', // Enable pointer events for card interaction
                        }}
                    >
                        <div
                            onWheel={(e) => {
                                // Pass wheel events through to control dispersion
                                if (animationStage === 0) {
                                    targetDispersionRef.current += e.deltaY * 0.002
                                    targetDispersionRef.current = THREE.MathUtils.clamp(targetDispersionRef.current, 0, 1)
                                }
                            }}
                            style={{
                                display: 'flex',
                                flexDirection: 'column',
                                alignItems: 'center',
                                gap: '20px',
                                background: 'rgba(10, 10, 15, 0.6)',
                                padding: '32px',
                                borderRadius: '16px',
                                backdropFilter: 'blur(8px)',
                                border: '1px solid rgba(255, 255, 255, 0.1)',
                                boxShadow: '0 8px 32px rgba(0, 0, 0, 0.3)',
                                opacity: panelOpacity,
                                transition: 'opacity 0.5s ease'
                            }}>
                            <ShinyText
                                text="Choose Your Desktop"
                                disabled={false}
                                speed={1.5}
                                delay={1}
                                color="rgba(255, 255, 255, 0.55)"
                                shineColor="#ffffff"
                                className="custom-title-class"
                                style={{
                                    fontSize: '2.5rem',
                                    fontWeight: '700',
                                    textTransform: 'uppercase',
                                    letterSpacing: '2px',
                                    fontFamily: "'Segoe UI', sans-serif",
                                    marginBottom: '20px',
                                    textShadow: '0 0 20px rgba(255,255,255,0.3)'
                                }}
                            />

                            <div style={{
                                display: 'grid',
                                gridTemplateColumns: 'repeat(4, 1fr)',
                                gap: '16px',
                                width: '100%'
                            }}>
                                {MOCK_AGENTS.map((agent) => (
                                    <div
                                        key={agent.id}
                                        onPointerEnter={() => setHoveredAgentId(agent.id)}
                                        onPointerLeave={() => setHoveredAgentId(null)}
                                        onClick={(e) => {
                                            e.stopPropagation()
                                            if (onHeadClick) onHeadClick(agent.name)
                                        }}
                                        style={{
                                            background: 'rgba(30, 30, 35, 0.8)',
                                            padding: '16px',
                                            borderRadius: '8px',
                                            fontFamily: "'Segoe UI', -apple-system, BlinkMacSystemFont, sans-serif",
                                            color: '#fff',
                                            border: hoveredAgentId === agent.id
                                                ? '1px solid rgba(0, 255, 255, 0.5)'
                                                : (agent.id === 'new-desktop' ? '1px dashed rgba(255,255,255,0.3)' : '1px solid rgba(255,255,255,0.05)'),
                                            boxShadow: hoveredAgentId === agent.id
                                                ? '0 0 15px rgba(0, 255, 255, 0.3)'
                                                : 'none',
                                            transform: hoveredAgentId === agent.id ? 'scale(1.02)' : 'scale(1)',
                                            display: 'flex',
                                            flexDirection: 'column',
                                            gap: '8px',
                                            minHeight: '120px',
                                            position: 'relative',
                                            transition: 'all 0.2s ease-out',
                                            cursor: 'pointer'
                                        }}
                                    >
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '4px' }}>
                                            <div style={{ fontSize: '24px' }}>{agent.avatar}</div>
                                            <div style={{ fontSize: '15px', fontWeight: '600' }}>{agent.name}</div>
                                        </div>

                                        {agent.description && (
                                            <div style={{ fontSize: '12px', color: 'rgba(255,255,255,0.6)', lineHeight: '1.4', flex: 1 }}>
                                                {agent.description}
                                            </div>
                                        )}

                                        {agent.time && (
                                            <div style={{ fontSize: '10px', color: 'rgba(255,255,255,0.3)', marginTop: '4px', textAlign: 'right' }}>
                                                Updated {agent.time}
                                            </div>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </div>
                    </Html>
                </group>
            )}



            {/* Stage 0: Individual Floating Labels - wrapped in rotating group */}
            <group ref={labelsGroupRef}>
                {
                    visibleLabels.map((label, idx) => {
                        // 如果在 Stage 1，这里的 visibleLabels 应该是空的（下文 useFrame 逻辑控制）
                        // 仅在 Stage 0 显示这些独立标签
                        if (animationStage >= 1) return null

                        // 计算折线的中点（偏移位置）
                        const px = label.position[0]
                        const py = label.position[1]
                        const pz = label.position[2]

                        // 使用径向向量来控制折线方向，避免跨越 X=0 时跳变
                        const dir = new THREE.Vector3(px, py, pz).normalize()
                        const lateralDir = new THREE.Vector3(dir.x, 0, dir.z).normalize()

                        // 第一段：沿径向向外和向上偏移
                        const midX = px + dir.x * 0.15
                        const midY = py + dir.y * 0.15 + 0.1
                        const midZ = pz + dir.z * 0.15

                        // 第二段：继续沿径向水平延伸
                        const labelX = midX + lateralDir.x * 0.2
                        const labelY = midY + 0.08
                        const labelZ = midZ + lateralDir.z * 0.2

                        // 水平延伸的终点 (与标签中心对齐)
                        const endX = labelX
                        const endY = labelY
                        const endZ = labelZ

                        return (
                            <group key={`${label.id}-${idx}`}>
                                {/* 仅在阶段 0 显示两段折线 */}
                                {animationStage === 0 && (
                                    <line>
                                        <bufferGeometry>
                                            <bufferAttribute
                                                attach="attributes-position"
                                                count={3}
                                                array={new Float32Array([
                                                    px, py, pz,       // 粒子位置
                                                    midX, midY, midZ, // 拐点（垂直段末端）
                                                    endX, endY, endZ  // 折线末端（水平段末端）
                                                ])}
                                                itemSize={3}
                                            />
                                        </bufferGeometry>
                                        <lineBasicMaterial color="#f5ebdc" opacity={0.5} transparent />
                                    </line>
                                )}

                                {/* 标签名片 - 居中对齐 */}
                                <group position={[labelX, labelY, labelZ]} quaternion={label.quaternion}>
                                    <Html
                                        center
                                        distanceFactor={5}
                                        style={{
                                            pointerEvents: 'none',
                                        }}
                                    >
                                        <div style={{
                                            background: 'rgba(245, 235, 220, 0.2)',
                                            padding: '4px 8px',
                                            borderRadius: '3px',
                                            fontFamily: "'Segoe UI', -apple-system, BlinkMacSystemFont, sans-serif",
                                            fontWeight: '300',
                                            fontSize: '11px',
                                            color: '#fff',
                                            letterSpacing: '0.5px',
                                            whiteSpace: 'nowrap',
                                            textTransform: 'uppercase',
                                            transform: 'scale(0.8)',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                        }}>
                                            {label.name || label.id}
                                        </div>
                                    </Html>
                                </group>
                            </group>
                        )
                    })
                }
            </group>
        </group>
    )
}
