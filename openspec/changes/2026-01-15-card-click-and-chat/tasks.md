# Implementation Tasks: Card Click Transition and Chat Interface

## Phase 1: Transition Trigger Refactor
- [x] Remove spacebar listener in `App.jsx`
- [x] Add `selectedAgent` state in `App.jsx`
- [x] Update `handleHeadClick` to take an `agentName` parameter
- [x] Pass `onAgentSelect` down to `ParticleHead`
- [x] Implement click handler on agent cards in `ParticleHead.jsx` to call `onAgentSelect`
- [x] Verify transition works on card click

## Phase 2: Chat Interface Implementation
- [x] Create `ChatBox` component in `Overlay.jsx` (or a separate file)
- [x] Style `ChatBox`:
    - Position: Absolute bottom center
    - Width: 1/3 of screen width
    - Elements: Agent name, attachment button, input area (mock), send button
- [x] Add visibility logic: only show when `animationComplete` is true
- [x] Pass `selectedAgent` name to `ChatBox`

## Phase 3: Verification
- [ ] Verify card click triggers transition
- [ ] Verify chat box appears correctly with agent name
- [ ] Verify buttons are visible and styled
- [ ] Check responsive layout (centering)

## Verification
1. Click "Research Assistant" card -> Grid appears -> Chat box shows "Research Assistant"
2. Click "Add New Desktop" -> Grid appears -> Chat box shows "Add New Desktop" (or placeholder)
3. Spacebar does nothing
