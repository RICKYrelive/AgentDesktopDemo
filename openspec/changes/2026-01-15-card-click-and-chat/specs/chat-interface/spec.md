# chat-interface Specification Delta

## Purpose
Define the requirements for agent selection via workspace cards and the subsequent chat interface.

## ADDED Requirements

### Requirement: Agent Selection via Cards
The system SHALL transition to the active deskop view when a user clicks on an agent card or the "Add New Desktop" card.

#### Scenario: Click Agent Card
- **WHEN** the user is viewing the agent panel in Stage 0
- **AND** the user clicks on a specific agent card (e.g., "Research Assistant")
- **THEN** the system captures the agent's name
- **AND** the system transitions to the Grid stage (Stage 2)

#### Scenario: Click "Add New Desktop"
- **WHEN** the user clicks the "Add New Desktop" card
- **THEN** the system captures "Add New Desktop" as the selection
- **AND** the system transitions to the Grid stage (Stage 2)

---

### Requirement: Chat Box UI
The system SHALL display a chat interface at the bottom center of the screen in the final Grid stage.

#### Scenario: Chat Box Appearance
- **WHEN** the system has completed the transition to the Grid stage (`animationComplete` is true)
- **THEN** a chat box appears at the bottom center of the screen
- **AND** the chat box fades in smoothly

#### Scenario: Chat Box Layout
- **WHEN** the chat box is visible
- **THEN** it occupies the middle third of the horizontal screen width
- **AND** it is positioned approximately 40px from the bottom edge
- **AND** it displays the name of the selected agent at the top

#### Scenario: Chat Box Controls
- **WHEN** the chat box is visible
- **THEN** it contains an attachment button (paperclip icon)
- **AND** it contains a text input field (placeholder)
- **AND** it contains a send button

---

### Requirement: Disable Spacebar Trigger
The system SHALL removal the existing spacebar trigger for stage transitions.

#### Scenario: Spacebar Press
- **WHEN** the user is in Stage 0
- **AND** the user presses the SPACEBAR
- **THEN** no transition to Stage 2 occurs
