import React, { useState } from 'react';
import { motion } from 'framer-motion';

interface ControlPanelProps {
  onCommand: (command: string, data?: any) => void;
  isConnected: boolean;
}

export const ControlPanel: React.FC<ControlPanelProps> = ({ onCommand, isConnected }) => {
  const [volume, setVolume] = useState(75);
  const [isMuted, setIsMuted] = useState(false);

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newVolume = parseInt(e.target.value);
    setVolume(newVolume);
    onCommand('set-volume', { volume: newVolume });
  };

  const toggleMute = () => {
    setIsMuted(!isMuted);
    onCommand('toggle-mute', { muted: !isMuted });
  };

  const handleConnect = () => {
    onCommand('connect');
  };

  const handleDisconnect = () => {
    onCommand('disconnect');
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '20px',
        padding: '24px',
        background: 'rgba(255, 255, 255, 0.03)',
        borderRadius: '20px',
        border: '1px solid rgba(139, 92, 246, 0.2)',
        backdropFilter: 'blur(10px)',
      }}
    >
      {/* Volume Control */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <label
            style={{
              fontFamily: 'Orbitron, monospace',
              fontSize: '0.875rem',
              fontWeight: 600,
              color: '#a78bfa',
              textTransform: 'uppercase',
              letterSpacing: '0.1em',
            }}
          >
            Volume
          </label>
          <span
            style={{
              fontFamily: 'Orbitron, monospace',
              fontSize: '0.875rem',
              color: '#fff',
            }}
          >
            {isMuted ? 'MUTED' : `${volume}%`}
          </span>
        </div>
        <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
          <input
            type="range"
            min="0"
            max="100"
            value={volume}
            onChange={handleVolumeChange}
            disabled={isMuted}
            style={{
              flex: 1,
              height: '6px',
              borderRadius: '3px',
              outline: 'none',
              background: `linear-gradient(to right, #8b5cf6 0%, #8b5cf6 ${volume}%, rgba(255,255,255,0.1) ${volume}%, rgba(255,255,255,0.1) 100%)`,
              cursor: 'pointer',
            }}
          />
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={toggleMute}
            style={{
              padding: '10px 16px',
              background: isMuted ? 'rgba(239, 68, 68, 0.2)' : 'rgba(139, 92, 246, 0.2)',
              border: `1px solid ${isMuted ? '#ef4444' : '#8b5cf6'}`,
              borderRadius: '8px',
              color: isMuted ? '#ef4444' : '#8b5cf6',
              fontFamily: 'Orbitron, monospace',
              fontSize: '0.75rem',
              fontWeight: 600,
              cursor: 'pointer',
              textTransform: 'uppercase',
              letterSpacing: '0.05em',
            }}
          >
            {isMuted ? '🔇' : '🔊'}
          </motion.button>
        </div>
      </div>

      {/* Connection Controls */}
      <div style={{ display: 'flex', gap: '12px' }}>
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleConnect}
          disabled={isConnected}
          style={{
            flex: 1,
            padding: '14px 24px',
            background: isConnected
              ? 'rgba(255, 255, 255, 0.05)'
              : 'linear-gradient(135deg, #8b5cf6 0%, #6366f1 100%)',
            border: '1px solid rgba(139, 92, 246, 0.5)',
            borderRadius: '12px',
            color: isConnected ? 'rgba(255, 255, 255, 0.3)' : '#fff',
            fontFamily: 'Orbitron, monospace',
            fontSize: '0.875rem',
            fontWeight: 700,
            cursor: isConnected ? 'not-allowed' : 'pointer',
            textTransform: 'uppercase',
            letterSpacing: '0.1em',
            transition: 'all 0.2s ease',
            boxShadow: isConnected ? 'none' : '0 4px 20px rgba(139, 92, 246, 0.3)',
          }}
        >
          Connect
        </motion.button>
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleDisconnect}
          disabled={!isConnected}
          style={{
            flex: 1,
            padding: '14px 24px',
            background: !isConnected
              ? 'rgba(255, 255, 255, 0.05)'
              : 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
            border: '1px solid rgba(239, 68, 68, 0.5)',
            borderRadius: '12px',
            color: !isConnected ? 'rgba(255, 255, 255, 0.3)' : '#fff',
            fontFamily: 'Orbitron, monospace',
            fontSize: '0.875rem',
            fontWeight: 700,
            cursor: !isConnected ? 'not-allowed' : 'pointer',
            textTransform: 'uppercase',
            letterSpacing: '0.1em',
            transition: 'all 0.2s ease',
            boxShadow: !isConnected ? 'none' : '0 4px 20px rgba(239, 68, 68, 0.3)',
          }}
        >
          Disconnect
        </motion.button>
      </div>

      {/* Quick Actions */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '12px' }}>
        {['Reset', 'Settings', 'History', 'Export'].map((action) => (
          <motion.button
            key={action}
            whileHover={{ scale: 1.02, y: -2 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => onCommand(action.toLowerCase())}
            style={{
              padding: '12px',
              background: 'rgba(255, 255, 255, 0.05)',
              border: '1px solid rgba(139, 92, 246, 0.2)',
              borderRadius: '10px',
              color: '#a78bfa',
              fontFamily: 'Space Grotesk, sans-serif',
              fontSize: '0.8rem',
              fontWeight: 500,
              cursor: 'pointer',
              transition: 'all 0.2s ease',
            }}
          >
            {action}
          </motion.button>
        ))}
      </div>
    </motion.div>
  );
};
