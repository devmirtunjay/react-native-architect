import { socketService } from '../socket';

class MockWebSocket {
  static CONNECTING = 0;
  static OPEN = 1;
  static CLOSING = 2;
  static CLOSED = 3;

  url: string;
  readyState = MockWebSocket.CONNECTING;
  onopen: (() => void) | null = null;
  onmessage: ((event: { data: string }) => void) | null = null;
  onclose: (() => void) | null = null;
  onerror: ((error: unknown) => void) | null = null;
  sent: string[] = [];

  constructor(url: string) {
    this.url = url;
    MockWebSocket.lastInstance = this;
  }

  send(data: string) {
    this.sent.push(data);
  }

  close() {
    this.readyState = MockWebSocket.CLOSED;
    this.onclose?.();
  }

  static lastInstance: MockWebSocket | null = null;
}

describe('socketService', () => {
  const originalWebSocket = globalThis.WebSocket;

  beforeEach(() => {
    (globalThis as unknown as { WebSocket: typeof MockWebSocket }).WebSocket = MockWebSocket;
    MockWebSocket.lastInstance = null;
    jest.spyOn(console, 'log').mockImplementation(() => {});
    jest.spyOn(console, 'warn').mockImplementation(() => {});
  });

  afterEach(() => {
    socketService.disconnect();
    globalThis.WebSocket = originalWebSocket;
    jest.restoreAllMocks();
  });

  it('connects, dispatches JSON and raw messages, and unsubscribes', () => {
    const statusListener = jest.fn();
    const notifListener = jest.fn();
    const rawListener = jest.fn();

    const unsubStatus = socketService.subscribe('connection_status', statusListener);
    const unsubNotif = socketService.subscribe('new_notification', notifListener);
    const unsubRaw = socketService.subscribe('raw_message', rawListener);

    socketService.connect('jwt_123');
    const ws = MockWebSocket.lastInstance!;
    expect(ws.url).toContain('?token=jwt_123');

    ws.readyState = MockWebSocket.OPEN;
    ws.onopen?.();
    expect(statusListener).toHaveBeenCalledWith({ connected: true });

    ws.onmessage?.({ data: JSON.stringify({ event: 'new_notification', data: { id: 'n1' } }) });
    expect(notifListener).toHaveBeenCalledWith({ id: 'n1' });

    ws.onmessage?.({ data: 'plain-text-ping' });
    expect(rawListener).toHaveBeenCalledWith('plain-text-ping');

    socketService.send('ping', { ok: true });
    expect(ws.sent).toEqual([JSON.stringify({ event: 'ping', payload: { ok: true } })]);

    unsubStatus();
    unsubNotif();
    unsubRaw();
  });
});
