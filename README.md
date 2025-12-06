# Dr. Snuggles Audio Node GUI

A premium, futuristic GUI for the Dr. Snuggles AI Audio Companion application.

## Features

- 🎨 **Premium UI Design** - Eccentric, futuristic interface with smooth animations
- 📊 **Real-time Audio Visualization** - Dynamic waveform visualization with gradient effects
- 🔌 **Connection Status** - Live connection monitoring with visual indicators
- 🎛️ **Control Panel** - Volume control, mute, and quick action buttons
- 📈 **Status Monitoring** - FPS, latency, frequency, and amplitude tracking
- ✨ **Animated Background** - Particle system with connection lines
- 🖥️ **Electron Integration** - IPC communication ready (also works as standalone web app)

## Tech Stack

- **Framework**: React 18 + TypeScript
- **Build Tool**: Vite
- **Animation**: Framer Motion
- **Styling**: Inline styles with CSS-in-JS patterns
- **Fonts**: Orbitron (display) + Space Grotesk (body)

## IPC Integration

The app listens for these Electron IPC channels:

- `connection-status` - Connection state updates
- `genai:audio-received` - Audio data stream

Send commands via: `window.electronAPI.sendCommand(command, data)`

## Development

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## Demo Mode

When running outside Electron, the app runs in demo mode with simulated audio data.

## Deployment

The app is deployed to Vercel and accessible at: https://agentic-33051d5e.vercel.app
