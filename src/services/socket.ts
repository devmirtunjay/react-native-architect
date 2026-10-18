import { CONFIG } from '@/constants/config';

type SocketEventHandler = (data: unknown) => void;

/**
 * Robust WebSocket Client with auto-reconnect and typed event dispatching
 */
class SocketService {
  private ws: WebSocket | null = null;
  private listeners: Map<string, Set<SocketEventHandler>> = new Map();
  private reconnectAttempts = 0;
  private reconnectTimer: ReturnType<typeof setTimeout> | null = null;
  private isExplicitlyClosed = false;

  public connect(token?: string) {
    if (this.ws && (this.ws.readyState === WebSocket.OPEN || this.ws.readyState === WebSocket.CONNECTING)) {
      return;
    }

    this.isExplicitlyClosed = false;
    const url = token ? `${CONFIG.SOCKET.URL}?token=${token}` : CONFIG.SOCKET.URL;

    try {
      this.ws = new WebSocket(url);

      this.ws.onopen = () => {
        console.log('[Socket] Connected to server');
        this.reconnectAttempts = 0;
        this.emit('connection_status', { connected: true });
      };

      this.ws.onmessage = (event) => {
        try {
          const payload = JSON.parse(event.data);
          const { event: eventName, data } = payload;
          if (eventName) {
            this.emit(eventName, data);
          }
        } catch {
          this.emit('raw_message', event.data);
        }
      };

      this.ws.onclose = () => {
        console.log('[Socket] Connection closed');
        this.emit('connection_status', { connected: false });
        if (!this.isExplicitlyClosed) {
          this.scheduleReconnect(token);
        }
      };

      this.ws.onerror = (error) => {
        console.error('[Socket] Error occurred:', error);
      };
    } catch (err) {
      console.error('[Socket] Initialization error:', err);
      this.scheduleReconnect(token);
    }
  }

  private scheduleReconnect(token?: string) {
    if (this.reconnectAttempts >= CONFIG.SOCKET.MAX_RECONNECT_ATTEMPTS) {
      console.warn('[Socket] Max reconnection attempts reached.');
      return;
    }

    this.reconnectAttempts += 1;
    const delay = CONFIG.SOCKET.RECONNECT_INTERVAL_MS * this.reconnectAttempts;

    if (this.reconnectTimer) clearTimeout(this.reconnectTimer);
    this.reconnectTimer = setTimeout(() => {
      console.log(`[Socket] Attempting reconnect (${this.reconnectAttempts})...`);
      this.connect(token);
    }, delay);
  }

  public subscribe(eventName: string, handler: SocketEventHandler): () => void {
    if (!this.listeners.has(eventName)) {
      this.listeners.set(eventName, new Set());
    }
    this.listeners.get(eventName)!.add(handler);

    // Return un-subscribe function
    return () => {
      this.listeners.get(eventName)?.delete(handler);
    };
  }

  public emit(eventName: string, data: unknown) {
    const handlers = this.listeners.get(eventName);
    if (handlers) {
      handlers.forEach((handler) => handler(data));
    }
  }

  public send(event: string, payload: unknown) {
    if (this.ws && this.ws.readyState === WebSocket.OPEN) {
      this.ws.send(JSON.stringify({ event, payload }));
    } else {
      console.warn('[Socket] Cannot send message, socket is not connected');
    }
  }

  public disconnect() {
    this.isExplicitlyClosed = true;
    if (this.reconnectTimer) clearTimeout(this.reconnectTimer);
    if (this.ws) {
      this.ws.close();
      this.ws = null;
    }
  }
}

export const socketService = new SocketService();
