// WebSocket Manager — MatrixConvert
import { logger } from './logger.js';

// Map of userId → Set of WebSocket connections
const clients = new Map();

/**
 * Setup WebSocket server with connection handling
 */
export function setupWebSocket(wss) {
  wss.on('connection', (ws, req) => {
    const ip = req.socket.remoteAddress;
    logger.debug(`WS client connected from ${ip}`);

    ws.isAlive = true;

    ws.on('pong', () => { ws.isAlive = true; });

    ws.on('message', (raw) => {
      try {
        const msg = JSON.parse(raw);
        // Clients send { type: 'auth', token: '...' } or { type: 'subscribe', channel: '...' }
        if (msg.type === 'auth' && msg.userId) {
          ws.userId = msg.userId;
          if (!clients.has(msg.userId)) clients.set(msg.userId, new Set());
          clients.get(msg.userId).add(ws);
          ws.send(JSON.stringify({ type: 'auth_ok', userId: msg.userId }));
          logger.debug(`WS authenticated: user ${msg.userId}`);
        }
      } catch {
        // Ignore malformed messages
      }
    });

    ws.on('close', () => {
      if (ws.userId && clients.has(ws.userId)) {
        clients.get(ws.userId).delete(ws);
        if (clients.get(ws.userId).size === 0) clients.delete(ws.userId);
      }
      logger.debug(`WS client disconnected`);
    });

    ws.on('error', (err) => logger.error('WS error:', err));

    // Send initial connection confirmation
    ws.send(JSON.stringify({ type: 'connected', timestamp: Date.now() }));
  });

  // Heartbeat — ping every 30s and drop dead connections
  const heartbeat = setInterval(() => {
    wss.clients.forEach((ws) => {
      if (!ws.isAlive) return ws.terminate();
      ws.isAlive = false;
      ws.ping();
    });
  }, 30000);

  wss.on('close', () => clearInterval(heartbeat));
  logger.info('WebSocket server initialized');
}

/**
 * Send a message to a specific user's WebSocket connections
 */
export function sendToUser(userId, payload) {
  const userSockets = clients.get(userId);
  if (!userSockets) return;
  const message = JSON.stringify(payload);
  userSockets.forEach((ws) => {
    if (ws.readyState === 1) ws.send(message); // OPEN
  });
}

/**
 * Broadcast to all connected clients
 */
export function broadcast(payload) {
  const message = JSON.stringify(payload);
  clients.forEach((sockets) => {
    sockets.forEach((ws) => {
      if (ws.readyState === 1) ws.send(message);
    });
  });
}

/**
 * Emit a conversion status update
 */
export function emitConversionUpdate(userId, conversionId, status, extra = {}) {
  sendToUser(userId, {
    type: 'conversion_update',
    conversionId,
    status,
    timestamp: Date.now(),
    ...extra,
  });
}
