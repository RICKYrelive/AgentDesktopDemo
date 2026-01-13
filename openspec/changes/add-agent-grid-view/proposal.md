# Change: Add Agent Grid View for Stage 1

## Why
Currently, Stage 1 ("The Release") creates a scattered particle effect without structured information. Users need a clearer view of their available agents and a way to add new ones. Transitioning to a structured grid view with rich agent cards improves usability and aesthetics.

## What Changes
1.  **Stage 1 Transformation**: Instead of random scattering, particles and labels will converge into an organized table/grid layout.
2.  **Rich Agent Cards**: Agent labels will be upgraded to full cards containing:
    -   Virtual Avatar (image/icon)
    -   Agent Name
    -   Description
    -   Last Update Time
3.  **"Add New Desktop" Card**: A special card will be placed at the beginning of the grid to allow creating new agent desktops.
4.  **Data Source**: Introduce a mock data source for agents (replacing random generation) to support the rich content requirements.

## Impact
-   **Affected Specs**: `agent-visualization` (renaming/modifying), `agent-grid` (new).
-   **Affected Component**: `ParticleHead.jsx` (will need significant refactoring or a new component for the grid state).
-   **New Data**: `src/data/agents.js` (or similar) to hold mock data.
