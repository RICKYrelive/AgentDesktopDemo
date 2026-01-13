# Add Click Interaction

## Why
Replace keyboard-based interaction (spacebar) with more intuitive mouse-based interaction for better user experience and touchscreen compatibility.

## What Changes
1. **Remove spacebar interaction**: No more keyboard triggers for animation stages
2. **Click to trigger**: Click on the particle head to trigger stage 1 (scatter)
3. **Hover glow effect**: When hovering over the head region, all particles display a glow/halo effect
4. **Earth Visualization**: Replace the head shape with an Earth sphere featuring land and ocean distribution
5. **Refined Agent Labels**: Modernized name tags with beige semi-transparent backgrounds and leader lines pointing to particles

## Goals
- More intuitive interaction model
- Better visual feedback on hover
- Touchscreen-friendly interaction

## Technical Scope
- **App.jsx**: Remove keyboard event listeners
- **ParticleHead.jsx**: Add click detection and hover glow effect
- **Scene.jsx**: Potential raycaster setup for click detection

## Non-Goals
- No changes to animation timing or camera behavior
- No changes to the final grid stage interaction (pan/zoom), which remains strictly 2D

## Success Criteria
1. Clicking on the particle head in stage 0 triggers stage 1
2. Hovering over the head shows glow effect on all particles
3. Spacebar no longer triggers any actions
4. Performance remains at 60fps with glow effect
5. Earth sphere shows clear distinction between land (bright/dense) and ocean (blue/sparse)
6. Agent labels are small, thin font, with beige backgrounds and two-segment leader lines
