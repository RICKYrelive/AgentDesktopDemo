# Proposal: Card Click Transition and Chat Interface

## Why
Enhance the user experience by providing a more direct and contextual transition from the workspace selection (panel) to the active desktop view (grid), and introduce the core interaction component (chat) for the agent interface.

## What Changes
1. **Transition Trigger**: Replace the spacebar trigger with a click trigger on any agent card in the Stage 0 panel.
2. **Chat Interface**: Add a chat box at the bottom center of the screen when in the final Grid stage.
3. **Chat Box Features**:
    - Displays the name of the selected agent.
    - Includes an attachment button (paperclip icon).
    - Includes a send button.
    - Positioned at the bottom center, occupying roughly the middle third of the screen width.

## Goals
- Contextual transition tied to agent selection.
- Clear indication of the active workspace.
- Foundation for agent interaction (chatting).

## Technical Scope
- **App.jsx**:
    - Remove spacebar listener.
    - Store the selected agent's name.
    - Pass selection handler to `Scene`.
- **ParticleHead.jsx**:
    - Add `onAgentSelect` prop.
    - Trigger `onAgentSelect` when a card in the `Html` panel is clicked.
- **Overlay.jsx**:
    - Add the chat interface component.
    - Show chat box only when `animationComplete` is true.
    - Display selected agent name.

## Success Criteria
1. Clicking an agent card (or "Add New Desktop") triggers the transition to the Grid stage.
2. Spacebar no longer triggers the transition.
3. Once the Grid stage is fully loaded, a chat box appears at the bottom.
4. Chat box contains the correct agent name and interaction buttons.
