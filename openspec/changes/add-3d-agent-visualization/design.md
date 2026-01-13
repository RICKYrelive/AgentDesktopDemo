## Context

This feature creates an immersive 3D visualization for the AgentDesktop landing/hero section. It uses particle-based rendering to form a dual-faced human head, representing the duality between AI and human intelligence.

**Constraints:**
- Must maintain 60fps on mid-range hardware
- No heavy 3D models (GLTF) - use mathematical approximations
- Must work across modern browsers (Chrome, Firefox, Safari, Edge)

## Goals / Non-Goals

**Goals:**
- Create a visually striking first impression
- Implement smooth state transitions (construct ↔ release)
- Enable keyboard-driven interactivity
- Show agent IDs in "release" mode without performance impact

**Non-Goals:**
- Complex physics simulation
- Mobile VR/AR support
- Real-time agent data integration (future iteration)

## Decisions

### Decision 1: Particle Rendering Strategy
**Choice:** Use `THREE.Points` with custom `ShaderMaterial`

**Rationale:**
- Points are the most performant for 5000+ particles
- Custom shaders allow per-particle color and size control
- Avoids CPU overhead of individual mesh instances

**Alternatives considered:**
- `InstancedMesh` - Better for varied geometry, overkill for point particles
- Sprites - Too much overhead per particle

### Decision 2: Head Shape Generation
**Choice:** Spherical distribution with Perlin noise displacement

**Rationale:**
- Simple to compute, no external dependencies
- Noise creates organic surface variation
- Can be generated on-the-fly, no asset loading

**Alternatives considered:**
- Load GLTF head model and sample vertices - Adds complexity, asset dependency
- Pure sphere - Too uniform, lacks character

### Decision 3: Animation Approach
**Choice:** Manual lerp in `useFrame` with eased t-value

**Rationale:**
- Full control over interpolation per particle
- No library overhead
- Can add staggered delays per particle for wave effects

**Alternatives considered:**
- `@react-spring/three` - Good for simple springs, harder for 5000 individual targets
- GSAP - External dependency, not React-idiomatic

### Decision 4: Label Rendering
**Choice:** `<Html>` from `@react-three/drei` with distance culling

**Rationale:**
- HTML labels have crisp text at any resolution
- Distance check is O(n) but cheap for ~100 visible labels
- Billboarding is automatic with Html component

**Alternatives considered:**
- `THREE.Sprite` with canvas textures - Blurry at close range
- SDF text rendering - Complex implementation

## Architecture

```
App.jsx
└── Canvas
    ├── Scene.jsx
    │   ├── Stars (background)
    │   ├── Lighting
    │   └── ParticleHead.jsx
    │       ├── Points (BufferGeometry + ShaderMaterial)
    │       └── AgentLabels (conditional, release mode only)
    └── CameraController.jsx
        └── OrbitControls / FlyControls (based on state)
```

## Risks / Trade-offs

| Risk | Mitigation |
|------|------------|
| Low-end device performance | Reduce particle count dynamically based on devicePixelRatio |
| Safari WebGL issues | Test early, use fallback shader paths if needed |
| Label occlusion | Implement distance fade + camera frustum check |

## Open Questions

1. Should we add sound effects? (User mentioned "optional")
2. Exact particle count (3000 vs 5000 vs 10000)?
3. Should release mode have a "zoom out" reset or continue flying infinitely?
