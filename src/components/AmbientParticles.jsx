import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

const AMBIENT_COUNT = 3000

/**
 * Ambient floating particles around the scene
 * Adds depth and atmosphere to the visualization
 */
export default function AmbientParticles({ isReleased }) {
    const pointsRef = useRef()

    const particles = useMemo(() => {
        const positions = new Float32Array(AMBIENT_COUNT * 3)
        const colors = new Float32Array(AMBIENT_COUNT * 3)
        const sizes = new Float32Array(AMBIENT_COUNT)
        const velocities = []

        for (let i = 0; i < AMBIENT_COUNT; i++) {
            // Spherical distribution around the scene
            const radius = 3 + Math.random() * 15
            const theta = Math.random() * Math.PI * 2
            const phi = Math.acos(2 * Math.random() - 1)

            const x = radius * Math.sin(phi) * Math.cos(theta)
            const y = radius * Math.cos(phi)
            const z = radius * Math.sin(phi) * Math.sin(theta)

            positions[i * 3] = x
            positions[i * 3 + 1] = y
            positions[i * 3 + 2] = z

            // Mix of cyan and gold tones
            const isCyan = Math.random() < 0.5
            if (isCyan) {
                colors[i * 3] = 0.1 + Math.random() * 0.2
                colors[i * 3 + 1] = 0.5 + Math.random() * 0.3
                colors[i * 3 + 2] = 0.8 + Math.random() * 0.2
            } else {
                colors[i * 3] = 0.9 + Math.random() * 0.1
                colors[i * 3 + 1] = 0.6 + Math.random() * 0.3
                colors[i * 3 + 2] = 0.2 + Math.random() * 0.3
            }

            sizes[i] = 0.5 + Math.random() * 1.5

            // Random velocity for floating effect
            velocities.push({
                x: (Math.random() - 0.5) * 0.002,
                y: (Math.random() - 0.5) * 0.002,
                z: (Math.random() - 0.5) * 0.002
            })
        }

        return { positions, colors, sizes, velocities }
    }, [])

    useFrame((state) => {
        if (!pointsRef.current) return

        const positions = pointsRef.current.geometry.attributes.position.array
        const time = state.clock.elapsedTime

        for (let i = 0; i < AMBIENT_COUNT; i++) {
            const idx = i * 3

            // Update positions with floating motion
            positions[idx] += particles.velocities[i].x
            positions[idx + 1] += particles.velocities[i].y
            positions[idx + 2] += particles.velocities[i].z

            // Add subtle wave motion
            positions[idx + 1] += Math.sin(time * 0.5 + i * 0.01) * 0.001

            // Wrap around if too far
            const dist = Math.sqrt(
                positions[idx] ** 2 +
                positions[idx + 1] ** 2 +
                positions[idx + 2] ** 2
            )

            if (dist > 20) {
                const scale = 18 / dist
                positions[idx] *= scale
                positions[idx + 1] *= scale
                positions[idx + 2] *= scale
            }
        }

        pointsRef.current.geometry.attributes.position.needsUpdate = true

        // Slow rotation
        pointsRef.current.rotation.y += 0.0002
    })

    return (
        <points ref={pointsRef}>
            <bufferGeometry>
                <bufferAttribute
                    attach="attributes-position"
                    count={AMBIENT_COUNT}
                    array={particles.positions}
                    itemSize={3}
                />
                <bufferAttribute
                    attach="attributes-color"
                    count={AMBIENT_COUNT}
                    array={particles.colors}
                    itemSize={3}
                />
            </bufferGeometry>
            <pointsMaterial
                size={0.02}
                vertexColors
                transparent
                opacity={0.4}
                sizeAttenuation
                blending={THREE.AdditiveBlending}
                depthWrite={false}
            />
        </points>
    )
}
