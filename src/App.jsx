import { Suspense, useState, useEffect } from 'react'
import { Canvas } from '@react-three/fiber'
import Scene from './components/Scene'
import Overlay from './components/Overlay'

function App() {
    // 0=头颅, 1=散落, 2=立方体/网格
    const [animationStage, setAnimationStage] = useState(0)
    const [animationComplete, setAnimationComplete] = useState(false)
    const [themeProgress, setThemeProgress] = useState(0)

    const handleAnimationComplete = () => {
        setAnimationComplete(true)
    }

    // 处理键盘事件
    useEffect(() => {
        const handleKeyDown = (e) => {
            if (e.code === 'Space') {
                e.preventDefault()
                handleHeadClick()
            }
        }
        window.addEventListener('keydown', handleKeyDown)
        return () => window.removeEventListener('keydown', handleKeyDown)
    }, [animationComplete]) // 依赖 animationComplete 确保完成后不再触发

    // 点击头颅触发动画阶段切换 (Stage 0 -> Stage 2, skipping legacy Stage 1)
    const handleHeadClick = () => {
        if (animationComplete) return
        // Skip Stage 1: go directly from 0 to 2
        setAnimationStage(prev => prev === 0 ? 2 : prev + 1)
    }

    const handleThemeProgress = (progress) => {
        setThemeProgress(progress)
    }

    return (
        <div style={{ width: '100%', height: '100%', position: 'relative' }}>
            <Canvas camera={{ position: [0, 0, 3.5], fov: 60 }} dpr={[1, 2]}>
                <Suspense fallback={null}>
                    <Scene
                        animationStage={animationStage}
                        onAnimationComplete={handleAnimationComplete}
                        onThemeProgress={handleThemeProgress}
                        onHeadClick={handleHeadClick}
                    />
                </Suspense>
            </Canvas>

            <Overlay
                animationStage={animationStage}
                animationComplete={animationComplete}
                themeProgress={themeProgress}
            />
        </div>
    )
}

export default App
