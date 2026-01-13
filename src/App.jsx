import { Suspense, useState, useEffect } from 'react'
import { Canvas } from '@react-three/fiber'
import Scene from './components/Scene'

function App() {
    // 0=头颅, 1=散落, 2=立方体/网格
    const [animationStage, setAnimationStage] = useState(0)
    const [animationComplete, setAnimationComplete] = useState(false)

    const handleAnimationComplete = () => {
        setAnimationComplete(true)
        const statusEl = document.getElementById('status')
        const instructionsEl = document.getElementById('instructions')
        if (statusEl) statusEl.textContent = 'The Matrix'
        if (instructionsEl) instructionsEl.innerHTML = 'Animation Complete'
    }

    useEffect(() => {
        const handleKeyDown = (e) => {
            if (e.code === 'Space') {
                e.preventDefault()
                // 动画完成后不再响应空格键
                if (animationComplete) return

                setAnimationStage(prev => {
                    const nextStage = prev + 1
                    const statusEl = document.getElementById('status')
                    const instructionsEl = document.getElementById('instructions')

                    if (prev === 0) {
                        // 头颅 → 散落
                        if (statusEl) statusEl.textContent = 'The Release'
                        if (instructionsEl) instructionsEl.innerHTML = 'Press <kbd>SPACEBAR</kbd> to Form Cube'
                    } else if (prev === 1) {
                        // 散落 → 立方体
                        if (statusEl) statusEl.textContent = 'The Construct'
                        if (instructionsEl) instructionsEl.innerHTML = 'Forming Grid...'
                    }

                    return nextStage
                })
            }
        }
        window.addEventListener('keydown', handleKeyDown)
        return () => window.removeEventListener('keydown', handleKeyDown)
    }, [animationComplete])

    const handleThemeProgress = (progress) => {
        const titleEl = document.getElementById('title')
        const statusEl = document.getElementById('status')
        const instructionsEl = document.getElementById('instructions')

        if (progress > 0.5) {
            // 切换到亮色主题
            if (titleEl) titleEl.classList.add('light-theme')
            if (statusEl) {
                statusEl.style.color = 'rgba(0, 0, 0, 0.6)'
            }
            if (instructionsEl) {
                instructionsEl.style.color = 'rgba(0, 0, 0, 0.5)'
            }
        }
    }

    return (
        <Canvas camera={{ position: [0, 0, 3.5], fov: 60 }} dpr={[1, 2]}>
            <Suspense fallback={null}>
                <Scene
                    animationStage={animationStage}
                    onAnimationComplete={handleAnimationComplete}
                    onThemeProgress={handleThemeProgress}
                />
            </Suspense>
        </Canvas>
    )
}

export default App
