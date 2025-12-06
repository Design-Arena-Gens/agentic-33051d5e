export interface ConnectionStatus {
  connected: boolean;
  connecting: boolean;
  error: string | null;
}

export interface AudioData {
  timestamp: number;
  amplitude: number;
  frequency?: number;
  rawData?: Uint8Array;
}

export interface IPCHandlers {
  onConnectionStatus?: (callback: (status: ConnectionStatus) => void) => void;
  onAudioReceived?: (callback: (data: AudioData) => void) => void;
  sendCommand?: (command: string, data?: any) => void;
}

declare global {
  interface Window {
    electronAPI?: IPCHandlers;
  }
}
