import { useEffect, useState } from 'react';
import { ConnectionStatus, AudioData } from '../types';

export const useElectronIPC = () => {
  const [connectionStatus, setConnectionStatus] = useState<ConnectionStatus>({
    connected: false,
    connecting: false,
    error: null,
  });
  const [audioData, setAudioData] = useState<AudioData | null>(null);
  const [isElectron, setIsElectron] = useState(false);

  useEffect(() => {
    // Check if running in Electron
    const electron = typeof window !== 'undefined' && window.electronAPI;
    setIsElectron(!!electron);

    if (electron) {
      // Listen for connection status updates
      if (electron.onConnectionStatus) {
        electron.onConnectionStatus((status: ConnectionStatus) => {
          setConnectionStatus(status);
        });
      }

      // Listen for audio data
      if (electron.onAudioReceived) {
        electron.onAudioReceived((data: AudioData) => {
          setAudioData(data);
        });
      }
    } else {
      // Demo mode for web - simulate connection
      setConnectionStatus({ connected: true, connecting: false, error: null });

      // Simulate audio data for web demo
      const interval = setInterval(() => {
        setAudioData({
          timestamp: Date.now(),
          amplitude: Math.random() * 100,
          frequency: 200 + Math.random() * 2000,
        });
      }, 50);

      return () => clearInterval(interval);
    }
  }, []);

  const sendCommand = (command: string, data?: any) => {
    if (window.electronAPI?.sendCommand) {
      window.electronAPI.sendCommand(command, data);
    } else {
      console.log('Demo mode: Command would be sent:', command, data);
    }
  };

  return {
    connectionStatus,
    audioData,
    isElectron,
    sendCommand,
  };
};
