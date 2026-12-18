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
    // Each player owns a full set of four group colors, and a tile can
    // carry several of that player's colors at once:
    // playerGroups[player][tile] = sorted array of groupIds 0..3.
    playerGroups: Array.from({ length: MAX_PLAYERS }, () => Array.from({ length: 16 }, () => [])),
    playerGroupNames: Array.from({ length: MAX_PLAYERS }, () => ['', '', '', '']),
    createdAt: now,
    expiresAt: now + ROOM_TTL_MS
  };
}

export function normalizeTileGroups(value) {
  if (Number.isInteger(value) && value >= 0 && value < 4) return [value];
  if (Array.isArray(value)) {
    return [...new Set(value.filter((g) => Number.isInteger(g) && g >= 0 && g < 4))].sort((a, b) => a - b);
  }
  return [];
}

export function normalizePlayerGroups(value, legacyGroups) {
  const rows = Array.from({ length: MAX_PLAYERS }, () => Array.from({ length: 16 }, () => []));
  if (Array.isArray(value)) {
    for (let p = 0; p < MAX_PLAYERS; p++) {
      if (!Array.isArray(value[p])) continue;
      for (let i = 0; i < 16; i++) rows[p][i] = normalizeTileGroups(value[p][i]);
    }
    return rows;
  }
  // Legacy shared groups migrate to player 0's own row.
  if (Array.isArray(legacyGroups)) {
    for (let i = 0; i < 16; i++) rows[0][i] = normalizeTileGroups(legacyGroups[i]);
  }
  return rows;
}

export function normalizePlayerGroupNames(value, legacyNames) {
  const rows = Array.from({ length: MAX_PLAYERS }, () => ['', '', '', '']);
  if (Array.isArray(value)) {
    for (let p = 0; p < MAX_PLAYERS; p++) {
      if (!Array.isArray(value[p])) continue;
      for (let g = 0; g < 4; g++) rows[p][g] = normalizeRoomText(value[p][g] || '', MAX_GROUP_NAME_LENGTH);
    }
    return rows;
  }
  if (Array.isArray(legacyNames)) {
    for (let g = 0; g < 4; g++) rows[0][g] = normalizeRoomText(legacyNames[g] || '', MAX_GROUP_NAME_LENGTH);
  }
  return rows;
}

// Migrate rooms stored by older worker versions in place.
export function ensurePlayerModel(room) {
  if (!room || typeof room !== 'object') return room;
  room.playerGroups = normalizePlayerGroups(room.playerGroups, room.groups);
  room.playerGroupNames = normalizePlayerGroupNames(room.playerGroupNames, room.groupNames);
  delete room.marks;
  delete room.groups;
  delete room.groupNames;
  return room;
}

export function isRoomExpired(room, now = Date.now()) {
  return !room || typeof room.expiresAt !== 'number' || now > room.expiresAt;
}

export function toPublicRoomState(room, onlineCounts = [0, 0, 0, 0]) {
  ensurePlayerModel(room);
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
    playerGroups: room.playerGroups.map((row) => row.map((set) => [...set])),
    playerGroupNames: room.playerGroupNames.map((row) => [...row]),
    // Legacy mirrors for old clients: player 0's row + who assigned each tile.
    groups: room.playerGroups[0].map((set) => (set.length ? set[0] : null)),
    groupNames: [...room.playerGroupNames[0]],
    marks: Array.from({ length: 16 }, (_, i) =>
      room.playerGroups.flatMap((row, p) => (row[i].length ? [p] : []))),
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

  ensurePlayerModel(room);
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

    case 'setMyGroup':
    case 'toggleMyGroup':
    case 'setGroup':
    case 'setGroupLegacy': {
      // A player only ever mutates their own row, whatever the client asks.
      // toggle:true adds/removes one color, keeping the player's other
      // colors on the tile. Without toggle (old clients) the tile's set
      // is replaced by the single group, or cleared when groupId is null.
      const idx = msg.tileIndex;
      if (!Number.isInteger(idx) || idx < 0 || idx >= 16) {
        return { ok: false, code: 'INVALID_TILE', error: 'מספר אריח חייב להיות בין 0 ל-15.' };
      }
      const groupId = msg.groupId;
      if (groupId !== null && (!Number.isInteger(groupId) || !GROUP_IDS.has(groupId))) {
        return { ok: false, code: 'INVALID_GROUP', error: 'מזהה קבוצה לא תקין.' };
      }
      const myRow = room.playerGroups[playerIndex];
      const current = myRow[idx];
      const toggle = msg.toggle === true || msg.type === 'toggleMyGroup';
      if (toggle) {
        if (groupId === null) return { ok: false, code: 'INVALID_GROUP', error: 'מזהה קבוצה לא תקין.' };
        if (current.includes(groupId)) {
          myRow[idx] = current.filter((g) => g !== groupId);
          return { ok: true, mutated: true };
        }
        if (myRow.filter((set) => set.includes(groupId)).length >= 4) {
          return { ok: false, code: 'GROUP_FULL', error: 'בקבוצה זו יש כבר 4 מילים — הסירו מילה אחת קודם.' };
        }
        myRow[idx] = [...current, groupId].sort((a, b) => a - b);
        return { ok: true, mutated: true };
      }
      const next = groupId === null ? [] : [groupId];
      if (current.length === next.length && current.every((g, i) => g === next[i])) {
        return { ok: true, mutated: false };
      }
      if (groupId !== null && !current.includes(groupId) &&
          myRow.filter((set) => set.includes(groupId)).length >= 4) {
        return { ok: false, code: 'GROUP_FULL', error: 'בקבוצה זו יש כבר 4 מילים — הסירו מילה אחת קודם.' };
      }
      myRow[idx] = next;
      return { ok: true, mutated: true };
    }

    case 'setMyGroupName':
    case 'setGroupName':
    case 'setGroupNameLegacy': {
      const groupId = msg.groupId;
      if (!Number.isInteger(groupId) || !GROUP_IDS.has(groupId)) {
        return { ok: false, code: 'INVALID_GROUP', error: 'מזהה קבוצה לא תקין.' };
      }
      if (typeof msg.name !== 'string' || msg.name.length > 100) {
        return { ok: false, code: 'INVALID_GROUP_NAME', error: 'שם קבוצה לא תקין.' };
      }
      const cleanName = normalizeRoomText(msg.name, MAX_GROUP_NAME_LENGTH);
      if (room.playerGroupNames[playerIndex][groupId] === cleanName) {
        return { ok: true, mutated: false };
      }
      room.playerGroupNames[playerIndex][groupId] = cleanName;
      return { ok: true, mutated: true };
    }

    case 'toggleMark': {
      // Legacy personal-mark clients: toggle sender's own assignment
      // (assign to their yellow group, or remove their assignment).
      const idx = msg.tileIndex;
      if (!Number.isInteger(idx) || idx < 0 || idx >= 16) {
        return { ok: false, code: 'INVALID_TILE', error: 'מספר אריח חייב להיות בין 0 ל-15.' };
      }
      const myRow = room.playerGroups[playerIndex];
      if (myRow[idx].length > 0) {
        myRow[idx] = [];
        return { ok: true, mutated: true };
      }
      if (myRow.filter((set) => set.includes(0)).length >= 4) {
        return { ok: false, code: 'GROUP_FULL', error: 'בקבוצה זו יש כבר 4 מילים — הסירו מילה אחת קודם.' };
      }
      myRow[idx] = [0];
      return { ok: true, mutated: true };
    }

    case 'clearMyGroup': {
      const groupId = msg.groupId;
      if (!Number.isInteger(groupId) || !GROUP_IDS.has(groupId)) {
        return { ok: false, code: 'INVALID_GROUP', error: 'מזהה קבוצה לא תקין.' };
      }
      let changed = room.playerGroupNames[playerIndex][groupId] !== '';
      room.playerGroups[playerIndex] = room.playerGroups[playerIndex].map((set) => {
        if (set.includes(groupId)) { changed = true; return set.filter((g) => g !== groupId); }
        return set;
      });
      room.playerGroupNames[playerIndex][groupId] = '';
      return { ok: true, mutated: changed };
    }

    case 'clearMyMarks':
    case 'clearMyAssignments': {
      const changed = room.playerGroups[playerIndex].some((set) => set.length > 0);
      room.playerGroups[playerIndex] = Array.from({ length: 16 }, () => []);
      return { ok: true, mutated: changed };
    }

    case 'clearAll':
    case 'clearAllLegacy': {
      // Nobody can clear other players' groupings.
      return { ok: false, code: 'OWN_ONLY', error: 'אפשר לנקות רק את הסימונים שלך.' };
    }

    default:
      return { ok: false, code: 'UNKNOWN_MESSAGE', error: 'סוג פעולה לא מוכר.' };
  }
}
