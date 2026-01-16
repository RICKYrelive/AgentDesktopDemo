# Design: Card Click and Chat Interface

## Interaction Model
The transition from selection to active workspace is now user-initiated via explicit selection. This creates a stronger mental link between the chosen agent and the resulting environment.

### Transition Flow
1. User scrolls to disperse the sphere and reveal the panel.
2. User clicks on an agent card.
3. The selected agent's name is captured.
4. `animationStage` transitions to 2.
5. Once the grid and background are fully visible, the `ChatBox` fades in.

## UI Design

### Chat Box Position
- **X-axis**: Centered horizontally (`left: 50%`, `transform: translateX(-50%)`).
- **Y-axis**: Fixed at the bottom (`bottom: 40px`).
- **Width**: `33vw` or `calc(100% / 3)`.

### Chat Box Styling
- **Background**: Glassmorphism (`rgba(20, 20, 25, 0.7)` with `backdrop-filter: blur(12px)`).
- **Border**: Subtle white border (`1px solid rgba(255, 255, 255, 0.1)`).
- **Header**: Small text displaying the agent's name.
- **Input Area**: A placeholder for the text input field.
- **Buttons**:
    - **Attachment**: Simple icon (e.g., Lucide-style paperclip or SVG).
    - **Send**: Action button (e.g., `Send` text or arrow icon).

## Data Flow
- `App.jsx` holds the `selectedAgent` name as state.
- `ParticleHead.jsx` invokes a callback with the agent name when a card is clicked.
- `Overlay.jsx` receives `selectedAgent` and `animationComplete` to conditionally render and populate the `ChatBox`.
