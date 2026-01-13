# Implementation Tasks

## Phase 1: Background Theme Transition
- [x] Add background color state management in Scene.jsx
- [x] Implement smooth color transition from black to white
- [x] Sync background transition with final stage animation progress
- [x] Test background color interpolation smoothness

## Phase 2: Particle Grid Color Transition  
- [x] Update particle color shader/attribute in ParticleHead.jsx
- [x] Transition particle colors from cyan/blue-green to black
- [x] Ensure color transition aligns with background transition
- [x] Verify particle visibility against white background

## Phase 3: Interactive Canvas Controls
- [x] Enable OrbitControls for final grid stage (currently disabled at stage 2)
- [x] Configure pan/rotate constraints for grid view
- [x] Test drag interaction responsiveness
- [x] Ensure controls don't interfere with earlier animation stages

## Phase 4: Title Background Box
- [x] Add background box styling to #title element in index.html
- [x] Implement theme-aware background color (dark mode: semi-transparent black, light mode: semi-transparent white)
- [x] Add smooth transition for title background color
- [x] Test text readability during all animation stages
- [x] Ensure title box maintains proper z-index layering

## Phase 5: Integration & Testing
- [x] Test complete animation flow (stage 0 → stage 1 → stage 2)
- [x] Verify performance metrics (60fps maintained)
- [x] Test on different screen sizes
- [x] Validate color contrast ratios for accessibility
- [x] Manual testing: verify all transitions feel smooth and natural

## Verification
- Run dev server and perform full animation cycle
- Check browser DevTools Performance tab for frame drops
- Visual inspection of color transitions
- Test drag interaction on final grid canvas
