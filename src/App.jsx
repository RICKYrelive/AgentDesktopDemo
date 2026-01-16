import { Suspense, useState, useEffect } from 'react'
import { Canvas } from '@react-three/fiber'
import Scene from './components/Scene'
import Overlay from './components/Overlay'

function App() {
    // 0=头颅, 1=散落, 2=立方体/网格
    const [animationStage, setAnimationStage] = useState(0)
    const [animationComplete, setAnimationComplete] = useState(false)
    const [themeProgress, setThemeProgress] = useState(0)
    const [selectedAgent, setSelectedAgent] = useState('')
    const [dispersionProgress, setDispersionProgress] = useState(0)

    const handleAnimationComplete = () => {
        setAnimationComplete(true)
    }

    // 点击名片触发动画阶段切换
    const handleAgentSelect = (agentName) => {
        if (animationComplete) return
        setSelectedAgent(agentName)
        // Skip Stage 1: go directly from 0 to 2
        setAnimationStage(prev => prev === 0 ? 2 : prev + 1)
    }

    const handleThemeProgress = (progress) => {
        setThemeProgress(progress)
    }

    const handleDispersionProgress = (progress) => {
        setDispersionProgress(progress)
    }

    return (
        <div style={{ width: '100%', height: '100%', position: 'relative' }}>
            <Canvas camera={{ position: [0, 0, 3.5], fov: 60 }} dpr={[1, 2]}>
                <Suspense fallback={null}>
                    <Scene
                        animationStage={animationStage}
                        onAnimationComplete={handleAnimationComplete}
                        onThemeProgress={handleThemeProgress}
                        onHeadClick={handleAgentSelect}
                        onDispersionProgress={handleDispersionProgress}
                    />
                </Suspense>
            </Canvas>

            <Overlay
                animationStage={animationStage}
                animationComplete={animationComplete}
                themeProgress={themeProgress}
                selectedAgent={selectedAgent}
                dispersionProgress={dispersionProgress}
            />
        </div>
    )
}

export default App
