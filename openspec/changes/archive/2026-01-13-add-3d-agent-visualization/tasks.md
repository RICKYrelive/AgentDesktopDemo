## 1. Project Setup
- [ ] 1.1 Initialize React project with Vite (if not exists)
- [ ] 1.2 Install dependencies: `@react-three/fiber`, `@react-three/drei`, `three`
- [ ] 1.3 Create base folder structure: `src/components/`, `src/shaders/`

## 2. Core 3D Scene
- [ ] 2.1 Create `Scene.jsx` with Canvas, lighting, and background stars
- [ ] 2.2 Implement infinite space background with `<Stars />` or custom nebula shader
- [ ] 2.3 Add ambient and point lighting for particle illumination

## 3. Particle Head System
- [ ] 3.1 Create `ParticleHead.jsx` with BufferGeometry and ~5000 particles
- [ ] 3.2 Generate head shape positions (spherical distribution with noise for organic feel)
- [ ] 3.3 Generate random "exploded" positions in 3D space
- [ ] 3.4 Implement dual-color system: left side (cyan/robot) vs right side (warm/human)
- [ ] 3.5 Create custom vertex/fragment shaders for particle rendering

## 4. Animation & State Machine
- [ ] 4.1 Implement state toggle (SPACEBAR): construct ↔ release
- [ ] 4.2 Create morph animation using `useFrame` + lerp between positions
- [ ] 4.3 Add camera behavior: orbit mode (construct) vs fly-through (release)
- [ ] 4.4 Tune animation timing and easing for smooth transitions

## 5. Agent Labels
- [ ] 5.1 Create `AgentLabel.jsx` using `<Html>` from drei
- [ ] 5.2 Implement distance-based culling (only show labels within N units of camera)
- [ ] 5.3 Generate unique 4-char hex IDs (`agent_xxxx`)
- [ ] 5.4 Style labels with futuristic typography

## 6. Performance Optimization
- [ ] 6.1 Use `InstancedMesh` or `Points` for particle rendering
- [ ] 6.2 Implement frustum culling for off-screen particles
- [ ] 6.3 Profile and ensure 60fps on mid-range hardware
- [ ] 6.4 Add fallback for low-end devices (reduce particle count)

## 7. Integration & Polish
- [ ] 7.1 Integrate scene into `App.jsx`
- [ ] 7.2 Add loading state / suspense boundary
- [ ] 7.3 Add subtle audio cues (optional, per user request)
- [ ] 7.4 Responsive handling for different viewport sizes
