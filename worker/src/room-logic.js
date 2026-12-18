export const MAX_PLAYERS = 4;
export const ROOM_TTL_MS = 48 * 60 * 60 * 1000;
export const MAX_WORD_LENGTH = 60;
export const MAX_TITLE_LENGTH = 80;
export const MAX_SOURCE_LENGTH = 80;
export const MAX_NAME_LENGTH = 18;
export const MAX_GROUP_NAME_LENGTH = 40;
export const MAX_CREATE_BODY_BYTES = 8192;
export const MAX_WS_MESSAGE_BYTES = 4096;

export const PLAYER_SLOTS = [
  { slot: 1, index: 0, color: '#e11d48', colorName: 'אדום', defaultPlayer: 'שחקן 1' },
  { slot: 2, index: 1, color: '#2563eb', colorName: 'כחול', defaultPlayer: 'שחקן 2' },
  { slot: 3, index: 2, color: '#059669', colorName: 'ירוק', defaultPlayer: 'שחקן 3' },
  { slot: 4, index: 3, color: '#d97706', colorName: 'כתום', defaultPlayer: 'שחקן 4' }
];

export const GROUP_IDS = new Set([0, 1, 2, 3]);

export function normalizeRoomText(value, maxLen = Infinity) {
  if (typeof value !== 'string') return '';
  const collapsed = value.trim().replace(/\s+/g, ' ');
  return collapsed.length > maxLen ? collapsed.slice(0, maxLen).trim() : collapsed;
}

export function isValidIsoDateString(dateStr) {
  if (typeof dateStr !== 'string') return false;
  const trimmed = dateStr.trim();
  if (!/^\d{4}-\d{2}-\d{2}$/.test(trimmed)) return false;
  const [y, m, d] = trimmed.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  return dt.getUTCFullYear() === y && dt.getUTCMonth() === m - 1 && dt.getUTCDate() === d;
}

export function isValidRoomId(roomId) {
  return typeof roomId === 'string' && /^[A-Za-z0-9_-]{16,64}$/.test(roomId);
}

export function generateRandomId(byteLength = 16) {
  const bytes = new Uint8Array(byteLength);
  globalThis.crypto.getRandomValues(bytes);
  let binary = '';
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, '');
}

export function isAllowedOrigin(origin) {
  if (!origin || typeof origin !== 'string') return false;
  if (origin === 'https://malachi-levy.github.io') return true;
  try {
    const parsed = new URL(origin);
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
      return false;
    }
    return parsed.hostname === 'localhost' || parsed.hostname === '127.0.0.1' || parsed.hostname === '[::1]';
  } catch {
    return false;
  }
}

export function validateCreateRoomPayload(payload) {
  if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
    return { ok: false, error: 'מבנה הבקשה ליצירת חדר אינו תקין.' };
  }

  if (!Array.isArray(payload.words) || payload.words.length !== 16) {
    return { ok: false, error: 'נדרשות בדיוק 16 מילים ייחודיות לפתיחת חדר.' };
  }

  const seen = new Set();
  const normalizedWords = [];
  for (let i = 0; i < 16; i++) {
    const raw = payload.words[i];
    if (typeof raw !== 'string') {
      return { ok: false, error: `מילה במשבצת ${i + 1} חייבת להיות טקסט.` };
    }
    const trimmed = raw.trim().replace(/\s+/g, ' ');
    if (!trimmed) {
      return { ok: false, error: `חסרה מילה במשבצת ${i + 1}.` };
    }
    if (trimmed.length > MAX_WORD_LENGTH) {
      return { ok: false, error: `מילה במשבצת ${i + 1} ארוכה מדי (עד ${MAX_WORD_LENGTH} תווים).` };
    }
    if (seen.has(trimmed)) {
      return { ok: false, error: `המילה "${trimmed}" מופיעה יותר מפעם אחת.` };
    }
    seen.add(trimmed);
    normalizedWords.push(trimmed);
  }

  if (payload.title !== undefined && payload.title !== null && typeof payload.title !== 'string') {
    return { ok: false, error: 'כותרת הלוח חייבת להיות טקסט.' };
  }
  const rawTitle = typeof payload.title === 'string' ? payload.title.trim().replace(/\s+/g, ' ') : '';
  if (rawTitle.length > MAX_TITLE_LENGTH) {
    return { ok: false, error: `כותרת הלוח ארוכה מדי (עד ${MAX_TITLE_LENGTH} תווים).` };
  }

  if (payload.source !== undefined && payload.source !== null && typeof payload.source !== 'string') {
    return { ok: false, error: 'שדה המקור חייב להיות טקסט.' };
  }
  const rawSource = typeof payload.source === 'string' ? payload.source.trim().replace(/\s+/g, ' ') : '';
  if (rawSource.length > MAX_SOURCE_LENGTH) {
    return { ok: false, error: `שדה המקור ארוך מדי (עד ${MAX_SOURCE_LENGTH} תווים).` };
  }

  let normalizedDate = null;
  if (payload.date !== undefined && payload.date !== null && payload.date !== '') {
    if (typeof payload.date !== 'string' || payload.date.length > 20 || !isValidIsoDateString(payload.date)) {
      return { ok: false, error: 'תאריך הלוח חייב להיות בפורמט YYYY-MM-DD.' };
    }
    normalizedDate = payload.date.trim();
  }

  return {
    ok: true,
    error: null,
    normalized: {
      words: normalizedWords,
      title: rawTitle || 'לוח חי משותף',
      source: rawSource || 'חדר חי',
      date: normalizedDate
    }
  };
}

export function createInitialRoomState({ roomId, words, title, source, date, now = Date.now() }) {
  return {
    roomId,
    title: normalizeRoomText(title, MAX_TITLE_LENGTH) || 'לוח חי משותף',
    source: normalizeRoomText(source, MAX_SOURCE_LENGTH) || 'חדר חי',
    date: date && isValidIsoDateString(date) ? date.trim() : null,
    words: [...words],
    players: PLAYER_SLOTS.map((slotMeta) => ({
      slot: slotMeta.slot,
      index: slotMeta.index,
      color: slotMeta.color,
      colorName: slotMeta.colorName,
      name: slotMeta.defaultPlayer,
      claimed: false,
      token: null
    })),
    marks: Array.from({ length: 16 }, () => []),
    groups: Array(16).fill(null),
    groupNames: ['', '', '', ''],
    createdAt: now,
    expiresAt: now + ROOM_TTL_MS
  };
}

export function isRoomExpired(room, now = Date.now()) {
  return !room || typeof room.expiresAt !== 'number' || now > room.expiresAt;
}

export function toPublicRoomState(room, onlineCounts = [0, 0, 0, 0]) {
  return {
    roomId: room.roomId,
    title: room.title,
    source: room.source,
    date: room.date,
    words: room.words,
    players: room.players.map((p, idx) => {
      const connections = Number.isInteger(onlineCounts[idx]) && onlineCounts[idx] > 0 ? onlineCounts[idx] : 0;
      return {
        slot: p.slot,
        index: p.index,
        color: p.color,
        colorName: p.colorName,
        name: p.name,
        claimed: Boolean(p.claimed),
        online: connections > 0,
        connections
      };
    }),
    marks: room.marks.map((list) => [...list]),
    groups: [...room.groups],
    groupNames: [...(room.groupNames || ['', '', '', ''])],
    createdAt: room.createdAt,
    expiresAt: room.expiresAt
  };
}

export function claimOrReconnectPlayer(room, reconnectToken = '', tokenGenerator = () => generateRandomId(24)) {
  const cleanToken = typeof reconnectToken === 'string' ? reconnectToken.trim() : '';
  if (cleanToken) {
    const existing = room.players.find((p) => p.claimed && p.token && p.token === cleanToken);
    if (existing) {
      return {
        ok: true,
        reconnected: true,
        mutated: false,
        playerIndex: existing.index,
        slot: existing.slot,
        token: existing.token
      };
    }
  }

  const freeSlot = room.players.find((p) => !p.claimed);
  if (!freeSlot) {
    return {
      ok: false,
      code: 'ROOM_FULL',
      error: 'החדר מלא — ניתן להשתתף עד 4 שחקנים בחדר זה.'
    };
  }

  const newToken = tokenGenerator();
  freeSlot.claimed = true;
  freeSlot.token = newToken;

  return {
    ok: true,
    reconnected: false,
    mutated: true,
    playerIndex: freeSlot.index,
    slot: freeSlot.slot,
    token: newToken
  };
}

export function applyClientMessage(room, playerIndex, msg) {
  if (!msg || typeof msg !== 'object' || Array.isArray(msg) || typeof msg.type !== 'string') {
    return { ok: false, code: 'INVALID_MESSAGE', error: 'הודעה לא תקינה.' };
  }

  if (!Number.isInteger(playerIndex) || playerIndex < 0 || playerIndex >= MAX_PLAYERS) {
    return { ok: false, code: 'INVALID_PLAYER', error: 'מזהה שחקן לא תקין.' };
  }

  switch (msg.type) {
    case 'setName': {
      if (typeof msg.name !== 'string' || msg.name.length > 80) {
        return { ok: false, code: 'INVALID_NAME', error: 'שם השחקן אינו תקין.' };
      }
      const cleanName = normalizeRoomText(msg.name, MAX_NAME_LENGTH) || PLAYER_SLOTS[playerIndex].defaultPlayer;
      if (room.players[playerIndex].name === cleanName) {
        return { ok: true, mutated: false };
      }
      room.players[playerIndex].name = cleanName;
      return { ok: true, mutated: true };
    }

    case 'toggleMark': {
      const idx = msg.tileIndex;
      if (!Number.isInteger(idx) || idx < 0 || idx >= 16) {
        return { ok: false, code: 'INVALID_TILE', error: 'מספר אריח חייב להיות בין 0 ל-15.' };
      }
      const tileMarks = room.marks[idx];
      const pos = tileMarks.indexOf(playerIndex);
      if (pos === -1) {
        tileMarks.push(playerIndex);
        tileMarks.sort((a, b) => a - b);
      } else {
        tileMarks.splice(pos, 1);
      }
      return { ok: true, mutated: true };
    }

    case 'setGroup':
    case 'setGroupName':
    case 'clearAllLegacy': {
      // Helper-board rule: each person changes only their own marks.
      return { ok: false, code: 'OWN_MARKS_ONLY', error: 'בחדר משותף כל אחד משנה רק את הסימונים שלו.' };
    }

    case 'setGroupLegacy': {
      const idx = msg.tileIndex;
      if (!Number.isInteger(idx) || idx < 0 || idx >= 16) {
        return { ok: false, code: 'INVALID_TILE', error: 'מספר אריח חייב להיות בין 0 ל-15.' };
      }
      const groupId = msg.groupId;
      if (groupId !== null && (!Number.isInteger(groupId) || !GROUP_IDS.has(groupId))) {
        return { ok: false, code: 'INVALID_GROUP', error: 'מזהה קבוצה לא תקין.' };
      }
      if (room.groups[idx] === groupId) {
        return { ok: true, mutated: false };
      }
      if (groupId !== null) {
        const count = room.groups.filter((g) => g === groupId).length;
        if (count >= 4) {
          return { ok: false, code: 'GROUP_FULL', error: 'בקבוצה זו יש כבר 4 מילים — הסירו מילה אחת קודם.' };
        }
      }
      room.groups[idx] = groupId;
      return { ok: true, mutated: true };
    }

    case 'setGroupNameLegacy': {
      const groupId = msg.groupId;
      if (!Number.isInteger(groupId) || !GROUP_IDS.has(groupId)) {
        return { ok: false, code: 'INVALID_GROUP', error: 'מזהה קבוצה לא תקין.' };
      }
      if (typeof msg.name !== 'string' || msg.name.length > 100) {
        return { ok: false, code: 'INVALID_GROUP_NAME', error: 'שם קבוצה לא תקין.' };
      }
      if (!Array.isArray(room.groupNames) || room.groupNames.length !== 4) {
        room.groupNames = ['', '', '', ''];
      }
      const cleanName = normalizeRoomText(msg.name, MAX_GROUP_NAME_LENGTH);
      if (room.groupNames[groupId] === cleanName) {
        return { ok: true, mutated: false };
      }
      room.groupNames[groupId] = cleanName;
      return { ok: true, mutated: true };
    }

    case 'clearMyMarks': {
      let changed = false;
      room.marks = room.marks.map((list) => {
        const filtered = list.filter((p) => p !== playerIndex);
        if (filtered.length !== list.length) changed = true;
        return filtered;
      });
      return { ok: true, mutated: changed };
    }

    case 'clearAll': {
      const hadMarks = room.marks.some((list) => list.length > 0);
      const hadGroups = room.groups.some((g) => g !== null);
      room.marks = Array.from({ length: 16 }, () => []);
      room.groups = Array(16).fill(null);
      return { ok: true, mutated: hadMarks || hadGroups };
    }

    default:
      return { ok: false, code: 'UNKNOWN_MESSAGE', error: 'סוג פעולה לא מוכר.' };
  }
}
