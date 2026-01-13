import { useRef, useMemo, useState } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { Text, Html } from '@react-three/drei'
import * as THREE from 'three'

const PARTICLE_COUNT = 15000  // 减少25%以提升性能
const MAX_VISIBLE_LABELS = 5
const LABEL_DISTANCE = 3.5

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
 * 改进的粒子头颅 - 更真实的人脸形状
 */
function createHeadGeometry(count) {
    const positions = new Float32Array(count * 3)
    const colors = new Float32Array(count * 3)
    const agentIds = []

    for (let i = 0; i < count; i++) {
        const rand = Math.random()
        let x, y, z
        let isLeftEye = false
        let isRightEye = false

        // 头部形状主体 (75%)
        if (rand < 0.75) {
            const u = Math.random() * Math.PI * 2
            const v = Math.acos(2 * Math.random() - 1)

            let radius = 1.0
            const ny = Math.cos(v)
            const nx = Math.sin(v) * Math.cos(u)
            const nz = Math.sin(v) * Math.sin(u)

            if (ny > 0.6) radius *= 0.92
            if (ny > 0.15 && ny < 0.6 && nz > 0.4) {
                radius += 0.08 * Math.sin((ny - 0.15) / 0.45 * Math.PI)
            }
            if (Math.abs(nx) > 0.6 && ny > 0.1 && ny < 0.4) radius -= 0.06
            if (Math.abs(nx) < 0.35 && ny > 0.1 && ny < 0.3 && nz > 0.5) {
                const eyeDist = Math.sqrt(nx * nx + (ny - 0.2) * (ny - 0.2))
                radius -= 0.12 * (1 - eyeDist / 0.35)
            }
            if (Math.abs(nx) < 0.12 && ny > -0.1 && ny < 0.35 && nz > 0.5) {
                const noseHeight = (ny + 0.1) / 0.45
                radius += 0.15 * noseHeight * Math.sin(noseHeight * Math.PI)
            }
            if (Math.abs(nx) < 0.08 && ny > -0.05 && ny < 0.1 && nz > 0.85) radius += 0.08
            if (Math.abs(nx) > 0.3 && Math.abs(nx) < 0.55 && ny > -0.2 && ny < 0.15) radius += 0.05
            if (Math.abs(nx) < 0.25 && ny < -0.15 && ny > -0.35 && nz > 0.6) {
                const mouthWidth = Math.abs(nx) / 0.25
                radius += 0.03 * Math.sin(mouthWidth * Math.PI)
            }
            if (ny < -0.35) {
                const chinFactor = (ny + 0.35) / 0.65
                radius *= 0.8 + 0.2 * chinFactor
            }
            if (Math.abs(nx) > 0.4 && ny < -0.2 && ny > -0.5) radius += 0.04
            if (Math.abs(nx) > 0.75 && ny > -0.1 && ny < 0.3) radius += 0.1
            if (nz < -0.3) radius += 0.12
            if (ny < -0.6 && Math.abs(nx) < 0.4) radius *= 0.7

            x = radius * nx
            y = radius * ny * 1.08
            z = radius * nz * 0.92
        }
        // 眼睛区域 (15%)
        else if (rand < 0.90) {
            const isLeft = Math.random() < 0.5
            const cx = isLeft ? -0.28 : 0.28
            const cy = 0.12
            const cz = 0.82

            if (isLeft) {
                const numRings = 5
                const ringIndex = Math.floor(Math.random() * numRings)
                const ringRadius = 0.035 + ringIndex * 0.055
                const angle = Math.random() * Math.PI * 2
                const offset = (Math.random() - 0.5) * 0.012
                x = cx + Math.cos(angle) * ringRadius + offset
                y = cy + Math.sin(angle) * ringRadius + offset
                z = cz + ringIndex * 0.018 + Math.random() * 0.015
                isLeftEye = true
            } else {
                const boltCount = 5
                const boltIndex = Math.floor(Math.random() * boltCount)
                const boltAngle = (boltIndex / boltCount) * Math.PI * 2
                const t = Math.random()
                const mainLength = 0.15
                const jaggedness = 0.03
                const baseX = Math.cos(boltAngle) * t * mainLength
                const baseY = Math.sin(boltAngle) * t * mainLength * 0.6
                const jagged = (Math.random() - 0.5) * jaggedness * (1 - t * 0.3)
                x = cx + baseX + jagged * Math.cos(boltAngle + Math.PI / 2)
                y = cy + baseY + jagged * Math.sin(boltAngle + Math.PI / 2)
                z = cz + t * 0.03 + Math.random() * 0.02
                isRightEye = true
            }
        }
        // 脸部轮廓线 (10%)
        else if (rand < 0.93) {
            const side = Math.random() < 0.5 ? -1 : 1
            const t = Math.random()
            if (t < 0.35) {
                x = side * (0.5 + Math.random() * 0.15)
                y = 0.3 + Math.random() * 0.4
                z = 0.4 + Math.random() * 0.15
            } else if (t < 0.7) {
                x = side * (0.45 + Math.random() * 0.15)
                y = 0.1 - Math.random() * 0.55
                z = 0.5 + Math.random() * 0.12
            } else {
                x = side * (0.3 + Math.random() * 0.2)
                y = -0.45 - Math.random() * 0.2
                z = 0.4 + Math.random() * 0.12
            }
        }
        // 边缘散落粒子 (7%)
        else {
            const angle = Math.random() * Math.PI * 2
            const phi = Math.acos(2 * Math.random() - 1)
            const dist = 1.05 + Math.random() * 0.35
            x = dist * Math.sin(phi) * Math.cos(angle)
            y = dist * Math.cos(phi) * 1.03
            z = dist * Math.sin(phi) * Math.sin(angle) * 0.9
        }

        positions[i * 3] = x
        positions[i * 3 + 1] = y
        positions[i * 3 + 2] = z

        agentIds.push(generateAgentId())

        // 颜色分配
        if (isLeftEye) {
            const eyeDist = Math.sqrt(Math.pow(x + 0.28, 2) + Math.pow(y - 0.12, 2))
            const redT = Math.min(eyeDist / 0.15, 1)
            const bright = 0.8 + Math.random() * 0.2
            colors[i * 3] = (0.9 - redT * 0.2) * bright
            colors[i * 3 + 1] = 0.1
            colors[i * 3 + 2] = (0.15 + redT * 0.1) * bright
        } else if (isRightEye) {
            const eyeDist = Math.sqrt(Math.pow(x - 0.28, 2) + Math.pow(y - 0.12, 2))
            const blueT = Math.min(eyeDist / 0.12, 1)
            const bright = 0.8 + Math.random() * 0.2
            colors[i * 3] = (0.1 + blueT * 0.15) * bright
            colors[i * 3 + 1] = (0.2 + blueT * 0.2) * bright
            colors[i * 3 + 2] = (0.9 - blueT * 0.15) * bright
        } else {
            const gradientFactor = (x + 1) / 2
            if (gradientFactor < 0.5) {
                const t = gradientFactor * 2
                const smoothT = t * t * (3 - 2 * t)
                const depth = (z + 1) / 2
                const bright = 0.6 + Math.random() * 0.4 + depth * 0.15
                colors[i * 3] = (0.05 + smoothT * 0.25) * bright
                colors[i * 3 + 1] = (0.1 + smoothT * 0.35) * bright
                colors[i * 3 + 2] = (0.5 + smoothT * 0.4) * bright
            } else {
                const t = (gradientFactor - 0.5) * 2
                const smoothT = t * t * (3 - 2 * t)
                const depth = (z + 1) / 2
                const bright = 0.7 + Math.random() * 0.3 + depth * 0.1
                colors[i * 3] = 1.0 * bright
                colors[i * 3 + 1] = (0.15 + smoothT * 0.2) * bright
                colors[i * 3 + 2] = (0.05 + smoothT * 0.15) * bright
            }
        }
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
    const totalGridSize = 8  // 网格总尺寸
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

export default function ParticleHead({ animationStage, onAnimationComplete, onThemeProgress }) {
    const meshRef = useRef()
    const progressRef = useRef(0)  // 0=head, 1=scattered
    const cubeProgressRef = useRef(0)  // 0=scattered, 1=grid
    const finalStageProgressRef = useRef(0)  // 最终阶段进度：粒子淡出，真实背景淡入
    const cameraProgressRef = useRef(0)  // 相机移动进度
    const gridCompleteTimeRef = useRef(null)  // 网格完成的时间戳
    const currentPos = useRef(new Float32Array(PARTICLE_COUNT * 3))
    const { camera } = useThree()
    const [visibleLabels, setVisibleLabels] = useState([])
    const [particleOpacity, setParticleOpacity] = useState(0.95)
    const [backgroundOpacity, setBackgroundOpacity] = useState(0)
    const [showGridBackground, setShowGridBackground] = useState(false)
    const labelsRef = useRef([])  // 存储标签的ref和lookAt方法

    const data = useMemo(() => {
        const geo = createHeadGeometry(PARTICLE_COUNT)
        const basePos = new Float32Array(geo.positions.length)
        basePos.set(geo.positions)

        return {
            positions: geo.positions,
            colors: geo.colors,
            agentIds: geo.agentIds,
            scatterPos: createScatteredPositions(PARTICLE_COUNT),
            cubePos: createCubePositions(PARTICLE_COUNT),
            gridPos: createGridPositions(PARTICLE_COUNT),
            basePos: basePos
        }
    }, [])

    // 每帧更新粒子位置
    useFrame((state, dt) => {
        if (!meshRef.current) return

        const currentTime = state.clock.elapsedTime

        // 根据animationStage控制进度
        if (animationStage === 0) {
            // 保持头颅状态
            progressRef.current = THREE.MathUtils.lerp(progressRef.current, 0, 0.05)
        } else if (animationStage === 1) {
            // 头颅 -> 散落
            progressRef.current = THREE.MathUtils.lerp(progressRef.current, 1, 0.02)
        } else if (animationStage >= 2) {
            // 散落 -> 立方体 -> 网格（加快网格形成速度）
            progressRef.current = THREE.MathUtils.lerp(progressRef.current, 1, 0.02)
            cubeProgressRef.current = THREE.MathUtils.lerp(cubeProgressRef.current, 1, 0.02)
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
        }

        // 更新bufferAttribute
        const positionArray = meshRef.current.geometry.attributes.position.array
        for (let i = 0; i < PARTICLE_COUNT * 3; i++) {
            positionArray[i] = currentPos.current[i]
        }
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
                console.log('Grid complete! Waiting 3 seconds before fade...')
            }

            // 相机从初始位置平滑移动到正对网格的位置（缓慢移动，营造宏伟感）
            // 网格在z=0平面，相机需要后退到z=-8才能看到整个8x8的网格
            const targetCamZ = -8
            camera.position.x = THREE.MathUtils.lerp(camera.position.x, 0, 0.005)
            camera.position.y = THREE.MathUtils.lerp(camera.position.y, 0, 0.005)
            camera.position.z = THREE.MathUtils.lerp(camera.position.z, targetCamZ, 0.005)

            // 强制相机正对网格中心
            camera.lookAt(0, 0, 0)
            camera.up.set(0, 1, 0)
            camera.updateMatrixWorld()

            // 计算网格形成后经过的时间
            const timeSinceGridComplete = gridCompleteTimeRef.current ? currentTime - gridCompleteTimeRef.current : 0
            const cameraReady = Math.abs(camera.position.z - targetCamZ) < 0.5

            // 等待3秒后再开始淡出过渡，让用户能看到完整的粒子网格
            if (cubeProg > 0.95 && cameraReady && timeSinceGridComplete > 3) {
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

        // 计算可见标签（最后一个阶段不显示）
        const labels = []
        // 在网格形成阶段（animationStage >= 2）不显示标签
        if (animationStage < 2) {
            const cp = camera.position

            for (let i = 0; i < PARTICLE_COUNT && labels.length < MAX_VISIBLE_LABELS; i++) {
                const idx = i * 3
                const x = currentPos.current[idx]
                const y = currentPos.current[idx + 1]
                const z = currentPos.current[idx + 2]

                const dist = Math.sqrt((x - cp.x) ** 2 + (y - cp.y) ** 2 + (z - cp.z) ** 2)

                if (dist < LABEL_DISTANCE && dist > 0.5) {
                    // 计算文字应该朝向的角度
                    const labelPos = new THREE.Vector3(x, y - 0.12, z)
                    const quaternion = new THREE.Quaternion()
                    const dummy = new THREE.Object3D()
                    dummy.position.copy(labelPos)
                    dummy.lookAt(cp)
                    dummy.updateMatrix()
                    dummy.getWorldQuaternion(quaternion)

                    labels.push({
                        id: data.agentIds[i],
                        position: [x, y - 0.12, z],
                        quaternion: [quaternion.x, quaternion.y, quaternion.z, quaternion.w]
                    })
                }
            }
        }
        setVisibleLabels(labels)
    })

    return (
        <group>
            <points ref={meshRef}>
                <bufferGeometry>
                    <bufferAttribute
                        attach="attributes-position"
                        count={PARTICLE_COUNT}
                        array={data.positions}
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
                    size={0.03}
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
                                            positions[idx * 3 + 2] = 1  // 背景在z=1，比粒子网格(z=0)稍远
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

            {visibleLabels.map((label, idx) => (
                <group
                    key={`${label.id}-${idx}`}
                    position={label.position}
                    quaternion={label.quaternion}
                >
                    <Text
                        fontSize={0.08}
                        color="white"
                        anchorX="center"
                        anchorY="top"
                        outlineWidth={0.01}
                        outlineColor="#000000"
                    >
                        {label.id}
                    </Text>
                </group>
            ))}
        </group>
    )
}
