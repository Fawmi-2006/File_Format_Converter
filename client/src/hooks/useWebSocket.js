// WebSocket Hook — MatrixConvert
import { useEffect, useRef } from 'react';
import { useAuthStore } from '../store/authStore.js';
import { useConversionStore } from '../store/conversionStore.js';
import toast from 'react-hot-toast';

const WS_URL = import.meta.env.VITE_WS_URL || 'ws://localhost:3001/ws';

export function useWebSocket() {
  const { user, accessToken } = useAuthStore();
  const { updateConversionStatus } = useConversionStore();
  const wsRef = useRef(null);
  const reconnectTimer = useRef(null);

  useEffect(() => {
    if (!user || !accessToken) return;

    let ws;
    let alive = true;

    function connect() {
      if (!alive) return;
      ws = new WebSocket(WS_URL);
      wsRef.current = ws;

      ws.onopen = () => {
        // Authenticate with server
        ws.send(JSON.stringify({ type: 'auth', userId: user.id }));
      };

      ws.onmessage = (event) => {
        try {
          const msg = JSON.parse(event.data);
          handleMessage(msg);
        } catch {}
      };

      ws.onclose = () => {
        if (!alive) return;
        // Reconnect after 3s
        reconnectTimer.current = setTimeout(connect, 3000);
      };

      ws.onerror = () => ws.close();
    }

    function handleMessage(msg) {
      switch (msg.type) {
        case 'conversion_update': {
          const { conversionId, status, downloadUrl, error, convertedFileName } = msg;
          updateConversionStatus(conversionId, status, { downloadUrl, convertedFileName, errorMessage: error });

          if (status === 'completed') {
            toast.success(`Conversion complete! File ready to download.`, { icon: '✅' });
          } else if (status === 'failed') {
            toast.error(`Conversion failed: ${error || 'Unknown error'}`, { icon: '❌' });
          }
          break;
        }
        case 'auth_ok':
          break;
        default:
          break;
      }
    }

    connect();

    return () => {
      alive = false;
      clearTimeout(reconnectTimer.current);
      ws?.close();
    };
  }, [user?.id, accessToken]);

  return wsRef;
}
