# Implementation Tasks

## Phase 1: Remove Spacebar Interaction
- [x] Remove keydown event listener from App.jsx
- [x] Remove spacebar-related UI hints from index.html
- [x] Update instructions text to reflect new interaction

## Phase 2: Add Click Detection
- [x] Add raycaster for mouse intersection detection in ParticleHead.jsx
- [x] Implement click handler on particle head mesh
- [x] Trigger stage 1 (scatter) on click when in stage 0
- [x] Test click detection accuracy

## Phase 3: Add Hover Glow Effect
- [x] Track mouse hover state over particle head
- [x] Implement glow/halo effect when hovering (increase particle size or add bloom)
- [x] Ensure smooth transition in/out of hover state
- [x] Test glow effect performance

## Phase 4: Integration & Testing
- [x] Verify complete interaction flow
- [x] Test on different screen sizes
- [x] Performance check (60fps with glow)
- [x] Manual testing of click and hover behavior

## Verification
- Click on head triggers scatter animation
- Hover shows visible glow effect
- No spacebar response
- Smooth 60fps performance
