import {
  MAX_CREATE_BODY_BYTES,
  MAX_PLAYERS,
  MAX_WS_MESSAGE_BYTES,
  applyClientMessage,
  claimOrReconnectPlayer,
  createInitialRoomState,
  ensurePlayerModel,
  generateRandomId,
  isAllowedOrigin,
  isRoomExpired,
  isValidRoomId,
  toPublicRoomState,
  validateCreateRoomPayload
} from './room-logic.js';

function buildCorsHeaders(origin) {
  const headers = { Vary: 'Origin' };
  if (origin && isAllowedOrigin(origin)) {
    headers['Access-Control-Allow-Origin'] = origin;
    headers['Access-Control-Allow-Methods'] = 'GET, POST, OPTIONS';
    headers['Access-Control-Allow-Headers'] = 'Content-Type';
    headers['Access-Control-Max-Age'] = '86400';
  }
  return headers;
}

function jsonResponse(data, status = 200, extraHeaders = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
      ...extraHeaders
    }
  });
}

async function readJsonBodyWithLimit(request, maxBytes) {
  const contentLengthHeader = request.headers.get('content-length');
  if (contentLengthHeader) {
    const declared = Number(contentLengthHeader);
    if (Number.isFinite(declared) && declared > maxBytes) {
      return { ok: false, status: 413, error: 'גודל הבקשה חורג מהמותר.' };
    }
  }

  let rawText = '';
  if (request.body && typeof request.body.getReader === 'function') {
    const reader = request.body.getReader();
    const decoder = new TextDecoder();
    let totalBytes = 0;
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      totalBytes += value.byteLength;
      if (totalBytes > maxBytes) {
        try {
          await reader.cancel();
        } catch {
          // Ignore cancel errors
        }
        return { ok: false, status: 413, error: 'גודל הבקשה חורג מהמותר.' };
      }
      rawText += decoder.decode(value, { stream: true });
    }
    rawText += decoder.decode();
  } else {
    rawText = await request.text();
    if (new TextEncoder().encode(rawText).byteLength > maxBytes) {
      return { ok: false, status: 413, error: 'גודל הבקשה חורג מהמותר.' };
    }
  }

  try {
    return { ok: true, data: JSON.parse(rawText) };
  } catch {
    return { ok: false, status: 400, error: 'גוף הבקשה חייב להיות JSON תקין.' };
  }
}

export class Room {
  constructor(state, env) {
    this.state = state;
    this.env = env;
    this.room = null;
  }

  async getRoom() {
    if (!this.room) {
      this.room = ensurePlayerModel((await this.state.storage.get('room')) || null);
    }
    return this.room;
  }

  async saveRoom(room) {
    this.room = room;
    await this.state.storage.put('room', room);
  }

  getPresenceCounts(excludeWs = null) {
    const counts = Array(MAX_PLAYERS).fill(0);
    const sockets = this.state.getWebSockets();
    for (const ws of sockets) {
      if (ws === excludeWs) continue;
      let att = null;
      try {
        att = ws.deserializeAttachment();
      } catch {
        att = null;
      }
      if (att && Number.isInteger(att.playerIndex) && att.playerIndex >= 0 && att.playerIndex < MAX_PLAYERS) {
        counts[att.playerIndex] += 1;
      }
    }
    return counts;
  }

  broadcast(payload, excludeWs = null) {
    const serialized = JSON.stringify(payload);
    for (const ws of this.state.getWebSockets()) {
      if (ws === excludeWs) continue;
      try {
        ws.send(serialized);
      } catch {
        // Ignore closed or broken sockets; close handler cleans up presence
      }
    }
  }

  async fetch(request) {
    const url = new URL(request.url);

    if (url.pathname === '/init' && request.method === 'POST') {
      const existing = await this.getRoom();
      if (existing) {
        return jsonResponse({ error: 'החדר כבר קיים.' }, 409);
      }
      let body;
      try {
        body = await request.json();
      } catch {
        return jsonResponse({ error: 'JSON לא תקין.' }, 400);
      }
      const room = createInitialRoomState({
        roomId: body.roomId,
        words: body.words,
        title: body.title,
        source: body.source,
        date: body.date
      });
      await this.saveRoom(room);
      return jsonResponse({ roomId: room.roomId, expiresAt: room.expiresAt }, 201);
    }

    const room = await this.getRoom();
    if (!room) {
      return jsonResponse({ error: 'החדר לא נמצא.' }, 404);
    }

    if (isRoomExpired(room)) {
      return jsonResponse({ error: 'פג תוקף החדר (עברו 48 שעות).', expired: true }, 410);
    }

    if (url.pathname === '/snapshot' && request.method === 'GET') {
      const counts = this.getPresenceCounts();
      return jsonResponse(toPublicRoomState(room, counts), 200);
    }

    if (url.pathname === '/ws' && request.method === 'GET') {
      const upgradeHeader = request.headers.get('Upgrade') || '';
      if (upgradeHeader.toLowerCase() !== 'websocket') {
        return jsonResponse({ error: 'נדרש חיבור WebSocket.' }, 426);
      }

      const token = url.searchParams.get('token') || '';
      const claim = claimOrReconnectPlayer(room, token);

      if (!claim.ok) {
        const pair = new WebSocketPair();
        const [client, server] = Object.values(pair);
        server.accept();
        server.send(JSON.stringify({
          type: 'error',
          code: 'ROOM_FULL',
          message: claim.error
        }));
        server.close(4003, 'ROOM_FULL');
        return new Response(null, { status: 101, webSocket: client });
      }

      if (claim.mutated) {
        await this.saveRoom(room);
      }

      const pair = new WebSocketPair();
      const [client, server] = Object.values(pair);
      this.state.acceptWebSocket(server);
      server.serializeAttachment({
        playerIndex: claim.playerIndex,
        connId: generateRandomId(8)
      });

      const counts = this.getPresenceCounts();
      if (counts[claim.playerIndex] < 1) {
        counts[claim.playerIndex] = 1;
      }

      const publicState = toPublicRoomState(room, counts);
      server.send(JSON.stringify({
        type: 'welcome',
        roomId: room.roomId,
        playerIndex: claim.playerIndex,
        slot: claim.slot,
        reconnectToken: claim.token,
        state: publicState
      }));

      this.broadcast(
        {
          type: 'presence',
          event: 'join',
          playerIndex: claim.playerIndex,
          players: publicState.players
        },
        server
      );

      return new Response(null, { status: 101, webSocket: client });
    }

    return jsonResponse({ error: 'נתיב לא נמצא.' }, 404);
  }

  async webSocketMessage(ws, message) {
    const room = await this.getRoom();
    if (!room) {
      try {
        ws.send(JSON.stringify({ type: 'error', code: 'ROOM_NOT_FOUND', message: 'החדר לא נמצא.' }));
        ws.close(4004, 'ROOM_NOT_FOUND');
      } catch {
        // Ignore
      }
      return;
    }

    if (isRoomExpired(room)) {
      try {
        ws.send(JSON.stringify({ type: 'error', code: 'ROOM_EXPIRED', message: 'פג תוקף החדר (עברו 48 שעות).' }));
        ws.close(4010, 'ROOM_EXPIRED');
      } catch {
        // Ignore
      }
      return;
    }

    let att = null;
    try {
      att = ws.deserializeAttachment();
    } catch {
      att = null;
    }
    if (!att || !Number.isInteger(att.playerIndex) || att.playerIndex < 0 || att.playerIndex >= MAX_PLAYERS) {
      ws.send(JSON.stringify({ type: 'error', code: 'UNAUTHORIZED', message: 'חיבור שחקן לא תקין.' }));
      ws.close(4001, 'UNAUTHORIZED');
      return;
    }

    if (typeof message !== 'string' || new TextEncoder().encode(message).byteLength > MAX_WS_MESSAGE_BYTES) {
      ws.send(JSON.stringify({ type: 'error', code: 'MESSAGE_TOO_LARGE', message: 'הודעה חורגת מהגודל המותר.' }));
      return;
    }

    let parsed;
    try {
      parsed = JSON.parse(message);
    } catch {
      ws.send(JSON.stringify({ type: 'error', code: 'INVALID_JSON', message: 'פורמט הודעה לא תקין.' }));
      return;
    }

    if (parsed && parsed.type === 'ping') {
      ws.send(JSON.stringify({ type: 'pong', ts: Date.now() }));
      return;
    }

    const result = applyClientMessage(room, att.playerIndex, parsed);
    if (!result.ok) {
      ws.send(JSON.stringify({ type: 'error', code: result.code, message: result.error }));
      return;
    }

    if (result.mutated) {
      await this.saveRoom(room);
    }

    const counts = this.getPresenceCounts();
    const publicState = toPublicRoomState(room, counts);
    this.broadcast({
      type: 'state',
      event: parsed.type,
      actorIndex: att.playerIndex,
      state: publicState
    });
  }

  async webSocketClose(ws) {
    const room = await this.getRoom();
    if (!room) return;
    let att = null;
    try {
      att = ws.deserializeAttachment();
    } catch {
      att = null;
    }
    const counts = this.getPresenceCounts(ws);
    const publicState = toPublicRoomState(room, counts);
    this.broadcast(
      {
        type: 'presence',
        event: 'leave',
        playerIndex: att && Number.isInteger(att.playerIndex) ? att.playerIndex : null,
        players: publicState.players
      },
      ws
    );
  }

  async webSocketError(ws) {
    await this.webSocketClose(ws);
  }
}

function safeDecodeSegment(segment) {
  try {
    return decodeURIComponent(segment);
  } catch {
    return '';
  }
}

export default {
  async fetch(request, env) {
    const origin = request.headers.get('Origin');
    const corsHeaders = buildCorsHeaders(origin);

    if (origin && !isAllowedOrigin(origin)) {
      return jsonResponse({ error: 'מקור הבקשה אינו מורשה.' }, 403, { Vary: 'Origin' });
    }

    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: corsHeaders });
    }

    const url = new URL(request.url);
    const pathname = url.pathname;

    if (pathname === '/health' && request.method === 'GET') {
      return jsonResponse({ ok: true }, 200, corsHeaders);
    }

    if (pathname === '/rooms' && request.method === 'POST') {
      const contentType = (request.headers.get('content-type') || '').toLowerCase();
      if (!contentType.includes('application/json')) {
        return jsonResponse({ error: 'נדרש Content-Type מסוג application/json.' }, 415, corsHeaders);
      }

      const bodyResult = await readJsonBodyWithLimit(request, MAX_CREATE_BODY_BYTES);
      if (!bodyResult.ok) {
        return jsonResponse({ error: bodyResult.error }, bodyResult.status, corsHeaders);
      }

      const validation = validateCreateRoomPayload(bodyResult.data);
      if (!validation.ok) {
        return jsonResponse({ error: validation.error }, 400, corsHeaders);
      }

      const roomId = generateRandomId(16);
      const id = env.ROOMS.idFromName(roomId);
      const stub = env.ROOMS.get(id);

      const initRes = await stub.fetch('https://room/init', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ roomId, ...validation.normalized })
      });

      const initPayload = await initRes.json();
      return jsonResponse(initPayload, initRes.status, corsHeaders);
    }

    const wsMatch = pathname.match(/^\/rooms\/([^/]+)\/ws$/);
    if (wsMatch && request.method === 'GET') {
      const roomId = safeDecodeSegment(wsMatch[1]);
      if (!isValidRoomId(roomId)) {
        return jsonResponse({ error: 'מזהה חדר לא תקין.' }, 404, corsHeaders);
      }

      const id = env.ROOMS.idFromName(roomId);
      const stub = env.ROOMS.get(id);
      const internalUrl = new URL(request.url);
      internalUrl.pathname = '/ws';

      const doRes = await stub.fetch(new Request(internalUrl.toString(), {
        method: 'GET',
        headers: request.headers
      }));
      if (doRes.status === 101) {
        return doRes;
      }

      const bodyText = await doRes.text();
      return new Response(bodyText, {
        status: doRes.status,
        headers: {
          'Content-Type': 'application/json; charset=utf-8',
          'Cache-Control': 'no-store',
          ...corsHeaders
        }
      });
    }

    const roomMatch = pathname.match(/^\/rooms\/([^/]+)$/);
    if (roomMatch && request.method === 'GET') {
      const roomId = safeDecodeSegment(roomMatch[1]);
      if (!isValidRoomId(roomId)) {
        return jsonResponse({ error: 'החדר לא נמצא.' }, 404, corsHeaders);
      }

      const id = env.ROOMS.idFromName(roomId);
      const stub = env.ROOMS.get(id);
      const doRes = await stub.fetch('https://room/snapshot');
      const bodyText = await doRes.text();
      return new Response(bodyText, {
        status: doRes.status,
        headers: {
          'Content-Type': 'application/json; charset=utf-8',
          'Cache-Control': 'no-store',
          ...corsHeaders
        }
      });
    }

    return jsonResponse({ error: 'נתיב לא נמצא.' }, 404, corsHeaders);
  }
};
