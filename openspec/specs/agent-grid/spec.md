# agent-grid Specification

## Purpose
TBD - created by archiving change add-agent-grid-view. Update Purpose after archive.
## Requirements
### Requirement: Agent Grid Visualization
In Animation Stage 1, the system SHALL display agent cards in a structured grid or table layout instead of a random scatter.

#### Scenario: Stage 1 Transition
- **WHEN** the animation transitions from Stage 0 (Earth) to Stage 1
- **THEN** the particles and agent name tags SHALL converge to form an organized grid
- **AND** the camera SHALL adjust to view the grid clearly

### Requirement: "Add New Desktop" Card
The first item in the agent grid SHALL be a special card for creating new desktops.

#### Scenario: First Card Placement
- **WHEN** the grid is formed
- **THEN** the top-left (or first) card SHALL be the "Add New Desktop" card
- **AND** it SHALL be visually distinct (e.g., dashed border, plus icon)

### Requirement: Rich Agent Card Content
Agent cards SHALL display detailed metadata about each agent.

#### Scenario: Card Information
- **WHEN** an agent card is displayed
- **THEN** it SHALL show:
    1.  **Avatar**: A virtual image or icon representing the agent
    2.  **Name**: The display name of the agent
    3.  **Description**: A brief text description of the agent's purpose
    4.  **Update Time**: The timestamp of the last update
- **AND** the visual style SHALL be modern and premium

### Requirement: Structured Agent Data
The system SHALL use a structured data source for agents instead of random generation.

#### Scenario: Data Loading
- **WHEN** the application loads
- **THEN** it SHALL initialize agents from a predefined list (mock data) containing the required fields (Avatar, Name, Description, Update Time)

