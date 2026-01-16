# Agent Desktop

A visually stunning, interactive 3D visualization for an AI agent workspace selector built with React Three Fiber.

## ✨ Features

- **3D Earth Visualization**: A particle-based globe representing available agent workspaces
- **Scroll-Driven Dispersion**: Scroll to disperse the sphere and reveal the agent selection panel
- **Card Selection**: Click any agent card to transition to the active workspace
- **Chat Interface**: Glassmorphism chat box with breathing light send animation
- **Smooth Animations**: Premium micro-animations throughout the experience

## 🚀 Live Demo

[View Live Demo](https://rickyrelive.github.io/AgentDesktopDemo/)

## 🛠️ Tech Stack

- **React** – UI Framework
- **Three.js** + **React Three Fiber** – 3D Graphics
- **@react-three/drei** – Helper components
- **Vite** – Build tool

## 📦 Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

## 🎮 Interaction Guide

1. **Initial View**: The interface displays a particle Earth sphere
2. **Scroll Down**: Scroll to disperse the sphere and reveal the agent panel
3. **Card Click**: Click any desktop card to transition to the Grid stage
4. **Chat Box**: Type a message and press Send to see the breathing animation

## 📁 Project Structure

```
src/
├── components/
│   ├── ParticleHead.jsx   # Main 3D particle sphere
│   ├── ChatBox.jsx        # Chat interface component
│   ├── Overlay.jsx        # UI overlay elements
│   └── Scene.jsx          # Three.js scene setup
├── constants/
│   └── mockAgents.js      # Agent desktop data
└── App.jsx                # Application root
```

## 📄 License

MIT
