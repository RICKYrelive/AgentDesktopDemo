# Add UI Theme Transition

## Overview
Enhance the Agent Desktop visualization with a dynamic theme transition that transforms the visual experience from a dark, sci-fi aesthetic to a clean, minimal white canvas. This change introduces interactive controls and improved visual hierarchy.

## Goals
- Create a smooth background color transition from black to white
- Transition particle grid colors from white/cyan to black
- Enable drag interaction for the final grid canvas
- Add a themed background box to the title text throughout all animation stages

## User-Facing Changes
1. **Background Transition**: As the final grid forms, the background gradually shifts from black (#000) to white (#fff)
2. **Grid Color Inversion**: Particle grid points transition from blue-green (#40D9FF) to black (#000)
3. **Interactive Canvas**: Users can drag the final grid canvas to explore different areas
4. **Title Styling**: The "Agent Desktop" title gains a semi-transparent background box that adapts to the current theme (dark → light)

## Technical Scope
This change modifies:
- **Scene.jsx**: Background color management
- **ParticleHead.jsx**: Particle and background grid color transitions
- **index.html**: Title styling with adaptive background box
- **App.jsx**: Potential state management for theme transitions

## Non-Goals
- No changes to the core particle animation logic (formation, scatter, etc.)
- No changes to camera behavior or timing
- No new animation stages beyond the existing three-stage flow

## Dependencies
- Relies on existing animation stage progression (stage 0, 1, 2)
- Uses current Three.js rendering pipeline

## Risks & Mitigations
- **Performance**: Color transitions add minimal overhead (CSS transitions + shader uniform updates)
- **Visual Consistency**: Ensure smooth transitions without jarring color jumps
- **Accessibility**: Verify text remains readable during all transition phases

## Success Criteria
1. Background smoothly transitions to white when final grid appears
2. Grid particles change to black with proper contrast
3. Canvas responds to drag gestures (pan/rotate)
4. Title background adapts seamlessly to theme changes
5. No performance degradation (maintain 60fps)
