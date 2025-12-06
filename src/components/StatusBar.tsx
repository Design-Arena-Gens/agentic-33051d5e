import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { AudioData } from '../types';

interface StatusBarProps {
  audioData: AudioData | null;
  isElectron: boolean;
}

export const StatusBar: React.FC<StatusBarProps> = ({ audioData, isElectron }) => {
  const [fps, setFps] = useState(0);
  const [latency, setLatency] = useState(0);

  useEffect(() => {
    let frameCount = 0;
    let lastTime = performance.now();

    const measureFps = () => {
      frameCount++;
      const currentTime = performance.now();
      const elapsed = currentTime - lastTime;

      if (elapsed >= 1000) {
        setFps(Math.round((frameCount * 1000) / elapsed));
        frameCount = 0;
        lastTime = currentTime;
      }

      requestAnimationFrame(measureFps);
    };

    measureFps();
  }, []);

  useEffect(() => {
    if (audioData) {
      setLatency(Date.now() - audioData.timestamp);
    }
  }, [audioData]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5, delay: 0.3 }}
      style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '16px 24px',
        background: 'rgba(255, 255, 255, 0.03)',
        borderRadius: '16px',
        border: '1px solid rgba(139, 92, 246, 0.1)',
        backdropFilter: 'blur(10px)',
      }}
    >
      <div style={{ display: 'flex', gap: '32px' }}>
        <StatItem label="FPS" value={fps.toString()} />
        <StatItem label="Latency" value={`${latency}ms`} />
        <StatItem
          label="Frequency"
          value={audioData?.frequency ? `${Math.round(audioData.frequency)}Hz` : '--'}
        />
        <StatItem
          label="Amplitude"
          value={audioData ? `${Math.round(audioData.amplitude)}%` : '--'}
        />
      </div>

      <div
        style={{
          fontFamily: 'Orbitron, monospace',
          fontSize: '0.75rem',
          color: 'rgba(255, 255, 255, 0.4)',
          letterSpacing: '0.05em',
        }}
      >
        {isElectron ? 'ELECTRON MODE' : 'WEB DEMO MODE'}
      </div>
    </motion.div>
  );
};

const StatItem: React.FC<{ label: string; value: string }> = ({ label, value }) => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
    <span
      style={{
        fontFamily: 'Orbitron, monospace',
        fontSize: '0.7rem',
        color: 'rgba(255, 255, 255, 0.5)',
        textTransform: 'uppercase',
        letterSpacing: '0.1em',
      }}
    >
      {label}
    </span>
    <span
      style={{
        fontFamily: 'Orbitron, monospace',
        fontSize: '0.875rem',
        fontWeight: 700,
        color: '#8b5cf6',
      }}
    >
      {value}
    </span>
  </div>
);
