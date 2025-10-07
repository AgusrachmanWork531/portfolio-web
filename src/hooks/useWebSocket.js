import { useState, useEffect, useRef } from 'react';

const useWebSocket = (url, onMessage) => {
  const [readyState, setReadyState] = useState(WebSocket.CONNECTING);
  const ws = useRef(null);

  useEffect(() => {
    if (!url) {
      return;
    }

    ws.current = new WebSocket(url);

    ws.current.onopen = () => {
      console.log('WebSocket Connected');
      setReadyState(WebSocket.OPEN);
    };
    ws.current.onclose = (event) => {
      console.log('WebSocket Disconnected:', event.code, event.reason);
      setReadyState(WebSocket.CLOSED);
    };
    ws.current.onerror = (error) => {
      console.error('WebSocket Error:', error);
      // The onclose event will usually be called after an error.
    };
    ws.current.onmessage = (event) => {
      if (onMessage) {
        onMessage(event);
      }
    };

    const wsCurrent = ws.current;

    return () => {
      // Check if the connection is in the process of closing or is already closed.
      // This prevents the "WebSocket is closed before the connection is established"
      // error in React's StrictMode.
      if (wsCurrent.readyState === WebSocket.OPEN || wsCurrent.readyState === WebSocket.CONNECTING) {
        wsCurrent.close(1000, 'Component unmounted'); // 1000 is a normal closure
      }
    };
  }, [url, onMessage]);

  const sendMessage = (message) => {
    if (ws.current && ws.current.readyState === WebSocket.OPEN) {
      ws.current.send(message);
    }
  };

  return { readyState, sendMessage };
};

export default useWebSocket;