import React from 'react';
import { motion } from 'framer-motion';
import { ConnectionStatus } from '../types';

interface ConnectionIndicatorProps {
  status: ConnectionStatus;
}

export const ConnectionIndicator: React.FC<ConnectionIndicatorProps> = ({ status }) => {
  const getStatusColor = () => {
    if (status.error) return '#ef4444';
    if (status.connecting) return '#f59e0b';
    if (status.connected) return '#10b981';
    return '#6b7280';
  };

  const getStatusText = () => {
    if (status.error) return `Error: ${status.error}`;
    if (status.connecting) return 'Connecting...';
    if (status.connected) return 'Connected';
    return 'Disconnected';
  };

  const color = getStatusColor();

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
        padding: '12px 20px',
        background: 'rgba(255, 255, 255, 0.05)',
        borderRadius: '12px',
        border: `1px solid ${color}40`,
        backdropFilter: 'blur(10px)',
      }}
    >
      <motion.div
        animate={{
          scale: status.connecting ? [1, 1.2, 1] : 1,
          boxShadow: status.connected
            ? [`0 0 10px ${color}`, `0 0 20px ${color}`, `0 0 10px ${color}`]
            : `0 0 5px ${color}`,
        }}
        transition={{
          duration: 1.5,
          repeat: status.connecting || status.connected ? Infinity : 0,
          ease: 'easeInOut',
        }}
        style={{
          width: '12px',
          height: '12px',
          borderRadius: '50%',
          backgroundColor: color,
        }}
      />
      <span
        style={{
          fontFamily: 'Orbitron, monospace',
          fontSize: '0.875rem',
          fontWeight: 500,
          color: color,
          textTransform: 'uppercase',
          letterSpacing: '0.05em',
        }}
      >
        {getStatusText()}
      </span>
    </motion.div>
  );
};
