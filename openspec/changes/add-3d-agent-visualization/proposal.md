# Change: Add 3D Agent Visualization

## Why

Create a visually stunning, interactive 3D visualization that represents AI agents as particles forming a dual-faced human head—symbolizing the duality between robotic/artificial and human/organic intelligence. This serves as the hero visual for the AgentDesktop application.

## What Changes

- **NEW** Interactive 3D scene using React Three Fiber
- **NEW** Particle-based head visualization with ~5,000 points
- **NEW** Dual-style rendering (Robot/cyan vs Human/warm tones)
- **NEW** State-based animations (construct ↔ release)
- **NEW** Keyboard-triggered interactions (SPACEBAR)
- **NEW** Dynamic camera controls (orbit in construct, fly-through in release)
- **NEW** Agent ID labels with distance-based culling for performance

## Impact

- Affected specs: `agent-visualization` (new capability)
- Affected code: 
  - `src/components/Scene.jsx` - Main R3F scene
  - `src/components/ParticleHead.jsx` - Particle system
  - `src/components/AgentLabel.jsx` - Billboard text labels
  - `src/shaders/particles.glsl` - Custom shaders
  - `src/App.jsx` - Integration

## Dependencies

- `@react-three/fiber` - React renderer for Three.js
- `@react-three/drei` - Useful helpers (OrbitControls, Stars, Html)
- `three` - Core 3D library
- `@react-spring/three` - Animation library (optional, can use lerp)
