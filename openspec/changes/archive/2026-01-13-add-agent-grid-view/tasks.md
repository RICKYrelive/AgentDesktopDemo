## 1. Data Preparation
- [x] 1.1 Create `src/constants/mockAgents.js` with structured agent data (avatar, name, desc, time) and standard exports
- [x] 1.2 Include "Add New Desktop" as a special item or handle it in the rendering logic

## 2. Component Implementation
- [x] 2.1 Modify `ParticleHead.jsx` to import mock data instead of generating random IDs
- [x] 2.2 Implement Grid Layout calculation for Stage 1 (transform particles/labels from sphere to grid)
- [x] 2.3 Refactor `Html` labels to support "Card" styling (Avatar, Name, Desc, Time)
- [x] 2.4 Implement specific styling for the "Add New Desktop" card (first item)

## 3. Animation & Interaction
- [x] 3.1 Verify smooth transition from Stage 0 (Earth) to Stage 1 (Grid)
- [x] 3.2 Ensure performance remains >55fps with richer DOM elements (Html)
- [x] 3.3 Verify click/space interaction still works for transitions
