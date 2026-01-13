# earth-visualization Specification

## Purpose
TBD - created by archiving change add-click-interaction. Update Purpose after archive.
## Requirements
### Requirement: Earth Sphere Visualization
The system SHALL display an Earth-shaped particle sphere instead of a human head in the initial state.

#### Scenario: Particle distribution
- **WHEN** the particles are in the initial (stage 0) or scatter (stage 1) state
- **THEN** they form a sphere with a radius of approximately 1.0 unit
- **AND** particles are distributed to represent Earth's continents and oceans

#### Scenario: Land and Ocean distinction
- **WHEN** particles are generated for the Earth sphere
- **THEN** land areas (continents) SHALL have significantly higher particle density than ocean areas
- **AND** ocean areas SHALL have a random thinning factor (e.g., 60% skip rate)

#### Scenario: Color Mapping
- **WHEN** the Earth sphere is rendered
- **THEN** land particles SHALL use warm/bright colors (Orange, Gold, Yellow-Green)
- **AND** ocean particles SHALL use cool colors (Deep Blue)
- **AND** overall brightness SHALL be reduced (e.g., by 75%) to create a subtle glow

#### Scenario: Surface Variation
- **WHEN** the Earth sphere is rendered
- **THEN** land particles SHALL have a slight outward offset (~1.02 radius) compared to ocean particles (1.0 radius) to provide a subtle 3D relief effect

