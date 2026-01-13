import { Html } from '@react-three/drei'

export default function AgentLabels({ particles }) {
    if (!particles || particles.length === 0) return null

    return (
        <group>
            {particles.map((particle) => (
                <Html
                    key={particle.id}
                    position={particle.position}
                    center
                    distanceFactor={10}
                    occlude={false}
                    style={{
                        opacity: Math.max(0, 1 - particle.distance / 15)
                    }}
                >
                    <div className="agent-label">
                        {particle.id}
                    </div>
                </Html>
            ))}
        </group>
    )
}
