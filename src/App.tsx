import React from 'react';
import { motion } from 'framer-motion';
import { useElectronIPC } from './hooks/useElectronIPC';
import { AudioVisualizer } from './components/AudioVisualizer';
import { ConnectionIndicator } from './components/ConnectionIndicator';
import { ControlPanel } from './components/ControlPanel';
import { StatusBar } from './components/StatusBar';
import { BackgroundEffect } from './components/BackgroundEffect';

const App: React.FC = () => {
  const { connectionStatus, audioData, isElectron, sendCommand } = useElectronIPC();

  return (
    <div
      style={{
        width: '100vw',
        height: '100vh',
        display: 'flex',
        flexDirection: 'column',
        padding: '24px',
        gap: '24px',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <BackgroundEffect />

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          zIndex: 1,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
          <motion.div
            animate={{
              rotate: [0, 10, -10, 10, 0],
              scale: [1, 1.05, 1],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            style={{
              fontSize: '3rem',
              filter: 'drop-shadow(0 0 20px rgba(139, 92, 246, 0.6))',
            }}
          >
            🎧
          </motion.div>
          <div>
            <h1
              style={{
                fontFamily: 'Orbitron, monospace',
                fontSize: '2.5rem',
                fontWeight: 900,
                background: 'linear-gradient(135deg, #8b5cf6 0%, #6366f1 50%, #3b82f6 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
                margin: 0,
                letterSpacing: '0.05em',
                textShadow: '0 0 40px rgba(139, 92, 246, 0.5)',
              }}
            >
              DR. SNUGGLES
            </h1>
            <p
              style={{
                fontFamily: 'Space Grotesk, sans-serif',
                fontSize: '0.9rem',
                color: 'rgba(255, 255, 255, 0.6)',
                margin: '4px 0 0 0',
                letterSpacing: '0.15em',
                textTransform: 'uppercase',
              }}
            >
              Audio Node System v2.0
            </p>
          </div>
        </div>

        <ConnectionIndicator status={connectionStatus} />
      </motion.div>

      {/* Main Content */}
      <div
        style={{
          flex: 1,
          display: 'grid',
          gridTemplateColumns: '1fr 400px',
          gap: '24px',
          zIndex: 1,
        }}
      >
        {/* Visualizer */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <div style={{ flex: 1 }}>
            <AudioVisualizer
              audioData={audioData}
              isActive={connectionStatus.connected && !!audioData}
            />
          </div>
          <StatusBar audioData={audioData} isElectron={isElectron} />
        </div>

        {/* Control Panel */}
        <ControlPanel
          onCommand={sendCommand}
          isConnected={connectionStatus.connected}
        />
      </div>

      {/* Footer */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.4 }}
        style={{
          textAlign: 'center',
          fontFamily: 'Space Grotesk, sans-serif',
          fontSize: '0.75rem',
          color: 'rgba(255, 255, 255, 0.3)',
          zIndex: 1,
        }}
      >
        Designed for Eccentric Audio Adventures • Built with Electron + React + Vite
      </motion.div>
    </div>
  );
};

export default App;
