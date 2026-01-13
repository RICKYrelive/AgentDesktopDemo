# ui-theming Specification Delta

## ADDED Requirements

### Requirement: Background Theme Transition
The system SHALL transition the scene background color from black to white during the final animation stage.

#### Scenario: Initial dark theme
- **WHEN** the application loads in construct or release states
- **THEN** the background color is black (#000000)
- **AND** all UI text elements are white

#### Scenario: Transition to light theme
- **WHEN** particles reach the final grid formation (stage 2 completion)
- **THEN** the background smoothly transitions from black to white over 2-3 seconds
- **AND** the transition uses easing for natural motion

#### Scenario: Final light theme
- **WHEN** the background transition completes
- **THEN** the background color is white (#FFFFFF)
- **AND** all grid particles are black for proper contrast

---

### Requirement: Particle Color Adaptation
The system SHALL transition particle grid colors from cyan/blue-green to black as the background changes to white.

#### Scenario: Dark mode particle colors
- **WHEN** background is black
- **THEN** background grid particles display blue-green (#40D9FF or similar)
- **AND** particles are clearly visible with good contrast

#### Scenario: Light mode particle colors
- **WHEN** background transitions to white
- **THEN** background grid particles gradually change
 to black (#000000)
- **AND** the color transition is synchronized with the background transition

#### Scenario: Color transition smoothness
- **WHEN** theme transition is in progress
- **THEN** particle colors interpolate linearly without sudden jumps
- **AND** frame rate remains above 55fps during transition

---

### Requirement: Interactive Grid Canvas
The system SHALL enable drag interaction on the final grid canvas to allow users to pan and explore the grid.

#### Scenario: Controls enabled after grid formation
- **WHEN** the final grid is fully formed and visible
- **THEN** OrbitControls are re-enabled for user interaction
- **AND** users can drag to pan the camera view

#### Scenario: Interaction constraints
- **WHEN** user drags the canvas
- **THEN** the camera pans within reasonable bounds (e.g., ±50% grid size)
- **AND** rotation is disabled or limited to prevent disorientation

#### Scenario: Earlier stages remain non-interactive
- **WHEN** animation is in stage 0 (construct) or stage 1 (scatter)
- **THEN** OrbitControls remain in auto-rotate or disabled state
- **AND** manual drag interaction has no effect

---

### Requirement: Adaptive Title Background
The system SHALL display a semi-transparent background box behind the title text that adapts to the current theme.

#### Scenario: Dark theme title background
- **WHEN** background is black
- **THEN** the title background box is semi-transparent black (rgba(0, 0, 0, 0.3))
- **AND** title text remains white with good contrast

#### Scenario: Light theme title background
- **WHEN** background transitions to white
- **THEN** the title background box transitions to semi-transparent white (rgba(255, 255, 255, 0.7))
- **AND** title text color changes to black

#### Scenario: Background box styling
- **WHEN** the title is rendered
- **THEN** the background box has subtle padding (8-12px)
- **AND** the box has slightly rounded corners (border-radius: 4-6px)
- **AND** the background transition is smooth and synchronized with the scene background

---

## MODIFIED Requirements

### Requirement: Dynamic Camera Behavior *(extends agent-visualization)*
The system SHALL provide different camera behaviors based on the current state, **including interactive controls for the final grid view**.

#### Scenario: Interactive camera (final grid) *(NEW)*
- **WHEN** in final grid state (stage 2 complete)
- **THEN** OrbitControls are enabled for user drag interaction
- **AND** camera can be panned to explore different areas of the grid
