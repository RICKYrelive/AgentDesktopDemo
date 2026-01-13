# agent-labels Specification

## Purpose
TBD - created by archiving change add-click-interaction. Update Purpose after archive.
## Requirements
### Requirement: Modern Agent Labels
The system SHALL display refined agent name tags with leader lines pointing to specific particles.

#### Scenario: Visual Style
- **WHEN** agent labels are displayed
- **THEN** they SHALL have a semi-transparent beige background (e.g., rgba(245, 235, 220, 0.2))
- **AND** they SHALL use a thin font weight (e.g., 300) and uppercase text
- **AND** they SHALL be significantly smaller (e.g., scaled to 20%-80% of original size)

#### Scenario: Leader Lines
- **WHEN** an agent label is connected to its corresponding particle
- **THEN** a two-segment leader line SHALL be drawn
- **AND** the first segment SHALL extend from the particle along the sphere's normal direction
- **AND** the second segment SHALL extend horizontally to meet the label's center point
- **AND** the line SHALL be high-contrast (e.g., beige) with subtle transparency (~0.5)

#### Scenario: Alignment
- **WHEN** a label is rendered at the end of a leader line
- **THEN** the line's endpoint SHALL coincide with the geometric center of the label's background box

