// Realtime rooms Worker (Cloudflare Workers + Durable Objects, see worker/README.md)
export const ROOMS_API = 'https://ma-hakesher-rooms.malachi-levy.workers.dev';
export const PUBLIC_APP_URL = 'https://malachi-levy.github.io/ma-hakesher-yachad/';

export const MAX_MISTAKES = 4;
export const MAX_HINTS = 2;

export const DIFFICULTY_META = {
  1: { level: 1, label: 'קל', color: '#f7d046', emoji: '🟨', cssClass: 'diff-1' },
  2: { level: 2, label: 'בינוני', color: '#78c850', emoji: '🟩', cssClass: 'diff-2' },
  3: { level: 3, label: 'מאתגר', color: '#6cb4ff', emoji: '🟦', cssClass: 'diff-3' },
  4: { level: 4, label: 'מתוחכם', color: '#c084fc', emoji: '🟪', cssClass: 'diff-4' }
};

export const PLAYER_COLORS = [
  { id: 0, name: 'אדום', hex: '#e11d48', defaultPlayer: 'שחקן 1' },
  { id: 1, name: 'כחול', hex: '#2563eb', defaultPlayer: 'שחקן 2' },
  { id: 2, name: 'ירוק', hex: '#059669', defaultPlayer: 'שחקן 3' },
  { id: 3, name: 'כתום', hex: '#d97706', defaultPlayer: 'שחקן 4' }
];

export const GROUP_PALETTE = [
  { id: 0, level: 1, name: 'צהוב', hex: '#f7d046', emoji: '🟨', cssClass: 'diff-1' },
  { id: 1, level: 2, name: 'ירוק', hex: '#78c850', emoji: '🟩', cssClass: 'diff-2' },
  { id: 2, level: 3, name: 'כחול', hex: '#6cb4ff', emoji: '🟦', cssClass: 'diff-3' },
  { id: 3, level: 4, name: 'סגול', hex: '#c084fc', emoji: '🟪', cssClass: 'diff-4' }
];

export const CURATED_BOARDS = [
  {
    id: 'classic-connect',
    title: 'הכול מתחבר',
    groups: [
      { level: 1, color: '#f7d046', name: 'פירות הדר', words: ['תפוז', 'לימון', 'אשכולית', 'קלמנטינה'] },
      { level: 2, color: '#78c850', name: 'משקאות קפה', words: ['אספרסו', 'הפוך', 'אמריקנו', 'מקיאטו'] },
      { level: 3, color: '#6cb4ff', name: 'באים אחרי המילה "בית"', words: ['ספר', 'מרקחת', 'חולים', 'משפט'] },
      { level: 4, color: '#c084fc', name: 'באים אחרי המילה "כוכב"', words: ['לכת', 'ים', 'צפון', 'נופל'] }
    ]
  },
  {
    id: 'nonstop-city',
    title: 'עיר ללא הפסקה',
    groups: [
      { level: 1, color: '#f7d046', name: 'שכונות בתל אביב', words: ['פלורנטין', 'נווה צדק', 'רמת אביב', 'מונטיפיורי'] },
      { level: 2, color: '#78c850', name: 'כלי רכב דו-גלגליים', words: ['אופניים', 'קורקינט', 'אופנוע', 'קטנוע'] },
      { level: 3, color: '#6cb4ff', name: 'דברים בחוף הים', words: ['מציל', 'גלשן', 'שמשייה', 'מטקות'] },
      { level: 4, color: '#c084fc', name: 'באים לפני המילה "חופשי"', words: ['כרטיס', 'מעבר', 'רצון', 'שוק'] }
    ]
  },
  {
    id: 'tip-of-tongue',
    title: 'על קצה הלשון',
    groups: [
      { level: 1, color: '#f7d046', name: 'סימני פיסוק', words: ['פסיק', 'נקודה', 'מקף', 'מרכאות'] },
      { level: 2, color: '#78c850', name: 'בניינים בפועל העברי', words: ['פעל', 'נפעל', 'הפעיל', 'התפעל'] },
      { level: 3, color: '#6cb4ff', name: 'מילים שהן גם שמות של אותיות', words: ['כף', 'עין', 'פה', 'וו'] },
      { level: 4, color: '#c084fc', name: 'באים אחרי המילה "ראש"', words: ['עיר', 'ממשלה', 'חודש', 'צוות'] }
    ]
  },
  {
    id: 'nature-trails',
    title: 'טבע וטיולים',
    groups: [
      { level: 1, color: '#f7d046', name: 'נחלים בישראל', words: ['בניאס', 'כזיב', 'ערוגות', 'ירקון'] },
      { level: 2, color: '#78c850', name: 'ציוד לטיול בשטח', words: ['תרמיל', 'מימייה', 'מצפן', 'פנס'] },
      { level: 3, color: '#6cb4ff', name: 'עצי ארץ ישראל', words: ['זית', 'אורן', 'תאנה', 'ברוש'] },
      { level: 4, color: '#c084fc', name: 'דברים שיש להם "ראש" מטאפורי', words: ['שום', 'חץ', 'הר', 'מיטה'] }
    ]
  },
  {
    id: 'behind-screen',
    title: 'מאחורי המסך',
    groups: [
      { level: 1, color: '#f7d046', name: 'מקשי מקלדת', words: ['רווח', 'אנטר', 'שיפט', 'אסקייפ'] },
      { level: 2, color: '#78c850', name: 'תפקידים בהפקת סרט', words: ['במאי', 'תסריטאי', 'צלם', 'עורך'] },
      { level: 3, color: '#6cb4ff', name: 'מושגים ברשתות חברתיות', words: ['עוקב', 'לייק', 'שיתוף', 'תגובה'] },
      { level: 4, color: '#c084fc', name: 'משמעות כפולה: טכנולוגיה ועולם פיזי', words: ['ענן', 'עכבר', 'וירוס', 'חלון'] }
    ]
  },
  {
    id: 'chef-table',
    title: 'ארוחת שף',
    groups: [
      { level: 1, color: '#f7d046', name: 'שיטות בישול', words: ['אפייה', 'טיגון', 'צלייה', 'אידוי'] },
      { level: 2, color: '#78c850', name: 'תבלינים ועשבי תיבול', words: ['כמון', 'פפריקה', 'כורכום', 'אורגנו'] },
      { level: 3, color: '#6cb4ff', name: 'מוצרי חלב', words: ['קוטג׳', 'גבינה', 'יוגורט', 'שמנת'] },
      { level: 4, color: '#c084fc', name: 'דברים שאפשר "לשבור" בביטוי', words: ['שתיקה', 'קרח', 'שיא', 'שיניים'] }
    ]
  },
  {
    id: 'sounds-rhythm',
    title: 'צלילים וקצב',
    groups: [
      { level: 1, color: '#f7d046', name: 'כלי נשיפה', words: ['חליל', 'חצוצרה', 'סקסופון', 'קלרינט'] },
      { level: 2, color: '#78c850', name: 'מושגים בתורת המוזיקה', words: ['פעימה', 'הרמוניה', 'אקורד', 'מלודיה'] },
      { level: 3, color: '#6cb4ff', name: 'סגנונות ריקוד', words: ['סלסה', 'טנגו', 'ואלס', 'הורה'] },
      { level: 4, color: '#c084fc', name: 'דברים ש"מכוונים"', words: ['גיטרה', 'שעון', 'רדיו', 'מטרה'] }
    ]
  },
  {
    id: 'mind-and-time',
    title: 'משחקי חשיבה וזמן',
    groups: [
      { level: 1, color: '#f7d046', name: 'יחידות זמן', words: ['שנייה', 'דקה', 'שעה', 'יממה'] },
      { level: 2, color: '#78c850', name: 'משחקי קופסה ולוח', words: ['שחמט', 'דמקה', 'שש בש', 'מונופול'] },
      { level: 3, color: '#6cb4ff', name: 'כוכבי לכת במערכת השמש', words: ['נוגה', 'מאדים', 'צדק', 'שבתאי'] },
      { level: 4, color: '#c084fc', name: 'באים אחרי המילה "זמן"', words: ['אוויר', 'איכות', 'אמת', 'שאול'] }
    ]
  }
];

/* ------------------ Pure Validation, Daily & Import Helpers ------------------ */

export function normalizeText(value) {
  return typeof value === 'string' ? value.trim().replace(/\s+/g, ' ') : '';
}

export function getDateKeyInTimeZone(date = new Date(), timeZone) {
  const options = { year: 'numeric', month: '2-digit', day: '2-digit' };
  if (timeZone) options.timeZone = timeZone;
  const parts = new Intl.DateTimeFormat('en-US', options).formatToParts(date);
  const byType = Object.fromEntries(parts.map((part) => [part.type, part.value]));
  return `${byType.year}-${byType.month}-${byType.day}`;
}

export function getJerusalemDateKey(date = new Date()) {
  return getDateKeyInTimeZone(date, 'Asia/Jerusalem');
}

// The board shown to a visitor follows the visitor's own calendar date:
// a board dated after the visitor's today is never shown, even if it has
// already been added to the site (e.g. France, an hour behind Israel).
// Boards are added ahead of the earliest relevant local midnight
// (Auckland), so a visitor in Australia / New Zealand sees their
// local today's board, while a visitor still on the previous date
// (e.g. Israel or France) keeps seeing that date's board.
export function getVisitorDateKey(date = new Date(), timeZone) {
  return getDateKeyInTimeZone(date, timeZone);
}

export function pickVisibleBoards(boards, visitorTodayKey) {
  return (Array.isArray(boards) ? boards : [])
    .filter((b) => b && typeof b.date === 'string' && b.date <= visitorTodayKey && Array.isArray(b.words) && b.words.length === 16)
    .sort((a, b) => a.date.localeCompare(b.date));
}

export function pickDefaultBoard(boards, visitorTodayKey) {
  const visible = pickVisibleBoards(boards, visitorTodayKey);
  return visible.length ? visible[visible.length - 1] : null;
}

export function isValidIsoDate(dateStr) {
  if (typeof dateStr !== 'string') return false;
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(dateStr.trim());
  if (!match) return false;
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const utc = new Date(Date.UTC(year, month - 1, day));
  return (
    utc.getUTCFullYear() === year &&
    utc.getUTCMonth() === month - 1 &&
    utc.getUTCDate() === day
  );
}

export function validateBoard(board) {
  if (!board || typeof board !== 'object') {
    return { ok: false, error: 'מבנה הלוח אינו תקין.' };
  }

  const title = normalizeText(board.title);
  if (!title) {
    return { ok: false, error: 'יש להזין שם ללוח.' };
  }

  if (!Array.isArray(board.groups) || board.groups.length !== 4) {
    return { ok: false, error: 'הלוח חייב להכיל בדיוק 4 קבוצות.' };
  }

  const seenWords = new Set();
  const seenLevels = new Set();
  const normalizedGroups = [];

  for (let i = 0; i < board.groups.length; i++) {
    const group = board.groups[i];
    if (!group || typeof group !== 'object') {
      return { ok: false, error: `קבוצה ${i + 1} אינה תקינה.` };
    }

    const name = normalizeText(group.name);
    if (!name) {
      return { ok: false, error: `יש להזין שם לקטגוריה בקבוצה ${i + 1}.` };
    }

    const level = Number(group.level ?? i + 1);
    if (!DIFFICULTY_META[level]) {
      return { ok: false, error: `רמת קושי לא תקינה בקבוצה ${i + 1}.` };
    }
    if (seenLevels.has(level)) {
      return { ok: false, error: 'כל קבוצה חייבת לקבל רמת קושי שונה (1–4).' };
    }
    seenLevels.add(level);

    if (!Array.isArray(group.words) || group.words.length !== 4) {
      return { ok: false, error: `בקבוצה "${name}" חייבות להיות בדיוק 4 מילים.` };
    }

    const cleanWords = [];
    for (let j = 0; j < 4; j++) {
      const word = normalizeText(group.words[j]);
      if (!word) {
        return { ok: false, error: `חסרה מילה ${j + 1} בקבוצה "${name}".` };
      }
      if (seenWords.has(word)) {
        return { ok: false, error: `המילה "${word}" מופיעה יותר מפעם אחת בלוח.` };
      }
      seenWords.add(word);
      cleanWords.push(word);
    }

    normalizedGroups.push({
      level,
      color: DIFFICULTY_META[level].color,
      name,
      words: cleanWords
    });
  }

  if (seenWords.size !== 16) {
    return { ok: false, error: 'נדרשות בדיוק 16 מילים ייחודיות בלוח.' };
  }

  normalizedGroups.sort((a, b) => a.level - b.level);

  return {
    ok: true,
    error: null,
    normalized: {
      id: board.id ? String(board.id) : 'custom',
      title,
      groups: normalizedGroups
    }
  };
}

export function validateDiscussionWords(words) {
  if (!Array.isArray(words) || words.length !== 16) {
    return { ok: false, error: 'נדרשות בדיוק 16 מילים ללוח הדיון.' };
  }
  const seen = new Set();
  const normalized = [];
  for (let i = 0; i < 16; i++) {
    const word = normalizeText(words[i]);
    if (!word) {
      return { ok: false, error: `חסרה מילה במשבצת ${i + 1}.` };
    }
    if (seen.has(word)) {
      return { ok: false, error: `המילה "${word}" מופיעה יותר מפעם אחת.` };
    }
    seen.add(word);
    normalized.push(word);
  }
  return { ok: true, error: null, normalized };
}

export function validateDailyJson(data) {
  if (!data || typeof data !== 'object' || Array.isArray(data)) {
    return { ok: false, error: 'מבנה קובץ daily.json אינו תקין.' };
  }

  const date = typeof data.date === 'string' ? data.date.trim() : '';
  if (!isValidIsoDate(date)) {
    return { ok: false, error: 'השדה date ב-daily.json חייב להיות בפורמט YYYY-MM-DD.' };
  }

  const source = normalizeText(data.source);
  if (!source) {
    return { ok: false, error: 'השדה source ב-daily.json חסר.' };
  }

  const title = normalizeText(data.title);
  if (!title) {
    return { ok: false, error: 'השדה title ב-daily.json חסר.' };
  }

  const wordsCheck = validateDiscussionWords(data.words);
  if (!wordsCheck.ok) {
    return { ok: false, error: wordsCheck.error };
  }

  return {
    ok: true,
    error: null,
    normalized: {
      date,
      source,
      title,
      words: wordsCheck.normalized
    }
  };
}

export function isDailyJsonToday(data, todayKey = getJerusalemDateKey()) {
  return Boolean(data && typeof data.date === 'string' && data.date.trim() === todayKey);
}

export function parseImportWords(rawText) {
  const source = typeof rawText === 'string' ? rawText : '';
  const words = source
    .split(/[\r\n,;،]+/)
    .map((item) => normalizeText(item))
    .filter(Boolean);

  const seen = new Set();
  const uniqueWords = [];
  const duplicatesSet = new Set();
  const duplicates = [];

  for (const word of words) {
    if (seen.has(word)) {
      if (!duplicatesSet.has(word)) {
        duplicatesSet.add(word);
        duplicates.push(word);
      }
    } else {
      seen.add(word);
      uniqueWords.push(word);
    }
  }

  const count = words.length;
  const uniqueCount = uniqueWords.length;

  let ok = false;
  let error = null;

  if (count === 0) {
    error = 'הדביקו 16 מילים (מילה בכל שורה או מופרדות בפסיק).';
  } else if (duplicates.length > 0) {
    error = `נמצאו מילים כפולות (${duplicates.join(', ')}).`;
  } else if (count !== 16) {
    error = `זוהו ${count}/16 מילים — נדרשות בדיוק 16 מילים.`;
  } else {
    ok = true;
  }

  return {
    ok,
    error,
    words,
    uniqueWords,
    count,
    uniqueCount,
    duplicates
  };
}

export function computeBoardStorageKey(words) {
  if (!Array.isArray(words) || words.length === 0) return 'empty';
  const canonical = [...words].map((w) => normalizeText(w)).sort().join('\u001f');
  let h1 = 0x811c9dc5;
  let h2 = 0x9e3779b9;
  for (let i = 0; i < canonical.length; i++) {
    const ch = canonical.charCodeAt(i);
    h1 ^= ch;
    h1 = Math.imul(h1, 0x01000193) >>> 0;
    h2 ^= ch + (i & 255);
    h2 = Math.imul(h2, 0x85ebca6b) >>> 0;
  }
  return `${h1.toString(36)}${h2.toString(36)}`;
}

export function utf8ToBase64Url(str) {
  const bytes = new TextEncoder().encode(str);
  let binary = '';
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

export function base64UrlToUtf8(b64url) {
  if (typeof b64url !== 'string' || !b64url) {
    throw new Error('Empty base64url string');
  }
  const normalized = b64url.replace(/-/g, '+').replace(/_/g, '/');
  const padLength = (4 - (normalized.length % 4)) % 4;
  const padded = normalized + '='.repeat(padLength);
  const binary = atob(padded);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return new TextDecoder().decode(bytes);
}

export function encodeCustomBoardHash(board) {
  const check = validateBoard(board);
  if (!check.ok) {
    throw new Error(check.error);
  }
  const payload = {
    v: 1,
    t: check.normalized.title,
    g: check.normalized.groups.map((grp) => ({
      l: grp.level,
      n: grp.name,
      w: grp.words
    }))
  };
  return `#board=${utf8ToBase64Url(JSON.stringify(payload))}`;
}

export function decodeCustomBoardHash(hash) {
  if (typeof hash !== 'string') return null;
  const cleanHash = hash.startsWith('#') ? hash.slice(1) : hash;
  if (!cleanHash.startsWith('board=')) return null;

  try {
    const encoded = cleanHash.slice('board='.length);
    const jsonText = base64UrlToUtf8(encoded);
    const parsed = JSON.parse(jsonText);
    if (!parsed || parsed.v !== 1 || !Array.isArray(parsed.g)) return null;

    const candidate = {
      id: `custom-${encoded.slice(0, 12)}`,
      title: parsed.t,
      groups: parsed.g.map((grp, idx) => ({
        level: grp?.l ?? idx + 1,
        name: grp?.n,
        words: grp?.w
      }))
    };
    const check = validateBoard(candidate);
    if (!check.ok) return null;
    return { ...check.normalized, isCustom: true };
  } catch {
    return null;
  }
}

export function encodeDiscussionHash(state) {
  const wordCheck = validateDiscussionWords(state?.words);
  if (!wordCheck.ok) {
    throw new Error(wordCheck.error);
  }
  const title = normalizeText(state?.title) || 'לוח דיון משותף';
  const players = Array.isArray(state?.players) && state.players.length > 0
    ? state.players.slice(0, 4).map((name, idx) => normalizeText(name) || PLAYER_COLORS[idx].defaultPlayer)
    : PLAYER_COLORS.map((p) => p.defaultPlayer);

  const compactMarks = {};
  if (state?.marks && typeof state.marks === 'object') {
    for (let i = 0; i < 16; i++) {
      const list = state.marks[i];
      if (Array.isArray(list) && list.length > 0) {
        const clean = [...new Set(list.filter((pIdx) => Number.isInteger(pIdx) && pIdx >= 0 && pIdx < players.length))].sort((a, b) => a - b);
        if (clean.length > 0) {
          compactMarks[String(i)] = clean;
        }
      }
    }
  }

  const payload = {
    v: 1,
    t: title,
    w: wordCheck.normalized,
    p: players,
    m: compactMarks
  };

  if (normalizeText(state?.source)) {
    payload.s = normalizeText(state.source);
  }
  if (isValidIsoDate(state?.date)) {
    payload.d = state.date.trim();
  }

  if (Array.isArray(state?.groups) && state.groups.length === 16) {
    const compactGroups = state.groups.map((g) => (Number.isInteger(g) && g >= 0 && g < 4 ? g : -1));
    if (compactGroups.some((g) => g !== -1)) {
      payload.g = compactGroups;
    }
  }

  if (Array.isArray(state?.groupNames) && state.groupNames.length > 0) {
    const cleanNames = GROUP_PALETTE.map((_, idx) => normalizeText(state.groupNames[idx] || ''));
    if (cleanNames.some(Boolean)) {
      payload.gn = cleanNames;
    }
  }

  return `#discuss=${utf8ToBase64Url(JSON.stringify(payload))}`;
}

export function decodeDiscussionHash(hash) {
  if (typeof hash !== 'string') return null;
  const cleanHash = hash.startsWith('#') ? hash.slice(1) : hash;
  if (!cleanHash.startsWith('discuss=')) return null;

  try {
    const encoded = cleanHash.slice('discuss='.length);
    const parsed = JSON.parse(base64UrlToUtf8(encoded));
    if (!parsed || parsed.v !== 1) return null;

    const wordCheck = validateDiscussionWords(parsed.w);
    if (!wordCheck.ok) return null;

    const title = normalizeText(parsed.t) || 'לוח דיון משותף';
    const rawPlayers = Array.isArray(parsed.p) ? parsed.p.slice(0, 4) : [];
    const players = PLAYER_COLORS.map((pc, idx) => normalizeText(rawPlayers[idx]) || pc.defaultPlayer);

    const marks = Array.from({ length: 16 }, () => []);
    if (parsed.m && typeof parsed.m === 'object') {
      for (let i = 0; i < 16; i++) {
        const rawList = parsed.m[String(i)];
        if (Array.isArray(rawList)) {
          marks[i] = [...new Set(rawList.filter((idx) => Number.isInteger(idx) && idx >= 0 && idx < 4))];
        }
      }
    }

    const groups = Array(16).fill(null);
    if (Array.isArray(parsed.g) && parsed.g.length === 16) {
      for (let i = 0; i < 16; i++) {
        const val = parsed.g[i];
        if (Number.isInteger(val) && val >= 0 && val < 4) {
          groups[i] = val;
        }
      }
    }

    const groupNames = GROUP_PALETTE.map((_, idx) =>
      Array.isArray(parsed.gn) ? normalizeText(parsed.gn[idx] || '') : ''
    );

    return {
      title,
      source: normalizeText(parsed.s) || 'קישור משותף',
      date: isValidIsoDate(parsed.d) ? parsed.d.trim() : null,
      words: wordCheck.normalized,
      players,
      marks,
      groups,
      groupNames
    };
  } catch {
    return null;
  }
}

export function buildDiscussionSummaryText({ title, date, source, words, players, groups, groupNames, elapsedSeconds }) {
  const header = `מה הקשר? יחד — ${normalizeText(title) || 'הלוח היומי'}${date ? ` (${date})` : ''}`;
  const timeLine = `זמן פתרון משותף: ${formatDuration(elapsedSeconds || 0)}`;
  const lines = [header];
  if (source) lines.push(`מקור: ${source}`);
  lines.push(timeLine, '');

  const assigned = new Set();
  GROUP_PALETTE.forEach((gp, gIdx) => {
    const groupWords = [];
    if (Array.isArray(groups)) {
      for (let i = 0; i < words.length; i++) {
        if (groups[i] === gIdx) {
          groupWords.push(words[i]);
          assigned.add(i);
        }
      }
    }
    const label = normalizeText(groupNames?.[gIdx]) || `קבוצה ${gp.name}`;
    if (groupWords.length > 0) {
      lines.push(`${gp.emoji} ${label}: ${groupWords.join(' • ')}`);
    } else {
      lines.push(`${gp.emoji} ${label}: (לא שויכו מילים)`);
    }
  });

  const unassigned = words.filter((_, idx) => !assigned.has(idx));
  if (unassigned.length > 0) {
    lines.push('', `מילים שטרם שויכו (${unassigned.length}): ${unassigned.join(' • ')}`);
  }

  if (Array.isArray(players) && players.length > 0) {
    lines.push('', `משתתפים: ${players.map((p, idx) => normalizeText(p) || PLAYER_COLORS[idx].defaultPlayer).join(', ')}`);
  }

  return lines.join('\n');
}

export function getTodayDateKey(date = new Date()) {
  return getJerusalemDateKey(date);
}

export function getDailyBoardIndex(dateKey, totalBoards = CURATED_BOARDS.length) {
  if (!totalBoards || totalBoards <= 0) return 0;
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(dateKey));
  if (!match) return 0;
  const utcDays = Math.floor(Date.UTC(Number(match[1]), Number(match[2]) - 1, Number(match[3])) / 86400000);
  const epochDays = Math.floor(Date.UTC(2026, 0, 1) / 86400000);
  const diff = utcDays - epochDays;
  return ((diff % totalBoards) + totalBoards) % totalBoards;
}

export function shuffleArray(items, rng = Math.random) {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function evaluateGuess(selectedWords, groups) {
  const selectedSet = new Set(selectedWords);
  let bestCount = 0;
  let matchedGroup = null;

  for (const group of groups) {
    let matches = 0;
    for (const word of group.words) {
      if (selectedSet.has(word)) {
        matches++;
      }
    }
    if (matches > bestCount) {
      bestCount = matches;
    }
    if (matches === 4) {
      matchedGroup = group;
      break;
    }
  }

  if (matchedGroup) {
    return { status: 'match', matchedGroup, bestCount: 4 };
  }
  if (bestCount === 3) {
    return { status: 'one_away', matchedGroup: null, bestCount: 3 };
  }
  return { status: 'miss', matchedGroup: null, bestCount };
}

export function calculateScore({ solvedCount, mistakes, hintsUsed, elapsedSeconds, won }) {
  const base = solvedCount * 250;
  const penalty = mistakes * 100 + hintsUsed * 75;
  const speedBonus = won ? Math.max(0, 300 - Math.floor(elapsedSeconds)) : 0;
  return Math.max(0, base - penalty + speedBonus);
}

export function formatDuration(totalSeconds) {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const mins = String(Math.floor(safe / 60)).padStart(2, '0');
  const secs = String(safe % 60).padStart(2, '0');
  return `${mins}:${secs}`;
}

export function buildShareSummary({ title, sourceLabel, won, score, elapsedSeconds, mistakes, maxMistakes, guessHistory }) {
  const header = `מה הקשר? יחד — ${title} (${sourceLabel})`;
  const outcome = won ? 'ניצחון! ✅' : 'לא הפעם ❌';
  const statsLine = `${outcome} | ציון: ${score} | זמן: ${formatDuration(elapsedSeconds)} | טעויות: ${mistakes}/${maxMistakes}`;
  const gridLines = (guessHistory || []).map((entry) =>
    entry.levels.map((lvl) => DIFFICULTY_META[lvl]?.emoji || '⬜').join('')
  );
  return [header, statsLine, '', ...gridLines].join('\n');
}

/* ------------------ Browser Application Controller ------------------ */

const STORAGE_KEYS = {
  theme: 'mahakesher_pro_v1_theme',
  stats: 'mahakesher_pro_v1_stats',
  dailyPractice: 'mahakesher_pro_v1_daily',
  solvedBoards: 'mahakesher_pro_v1_solved_boards',
  discussBoardPrefix: 'mahakesher_yachad_v1_discuss_',
  visitorTimeZone: 'mahakesher_yachad_v1_visitor_timezone'
};

function createDefaultStats() {
  return {
    gamesPlayed: 0,
    gamesWon: 0,
    currentStreak: 0,
    bestStreak: 0,
    bestTimeSeconds: null,
    lastWonDate: null,
    mistakeHistogram: [0, 0, 0, 0, 0]
  };
}

function safeReadStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function safeWriteStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota or private-mode restrictions
  }
}

function initBrowserApp() {
  const $ = (id) => document.getElementById(id);
  const setText = (id, text) => { const el = $(id); if (el) el.textContent = text; };

  // Theme setup immediately
  const root = document.documentElement;
  const themeMeta = $('theme-color-meta');
  const savedTheme = safeReadStorage(STORAGE_KEYS.theme, null);
  const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  let currentTheme = savedTheme === 'dark' || savedTheme === 'light' ? savedTheme : (prefersDark ? 'dark' : 'light');

  function applyTheme(theme) {
    currentTheme = theme;
    root.setAttribute('data-theme', theme);
    if (themeMeta) {
      themeMeta.setAttribute('content', theme === 'dark' ? '#0c1018' : '#3b5bdb');
    }
    safeWriteStorage(STORAGE_KEYS.theme, theme);
  }
  applyTheme(currentTheme);

  function selectedVisitorTimeZone() {
    const saved = safeReadStorage(STORAGE_KEYS.visitorTimeZone, '');
    if (typeof saved !== 'string' || !saved) return undefined;
    try {
      new Intl.DateTimeFormat('en-US', { timeZone: saved });
      return saved;
    } catch {
      return undefined;
    }
  }

  function currentVisitorDateKey() {
    return getVisitorDateKey(new Date(), selectedVisitorTimeZone());
  }

  function initVisitorTimeZoneSelect() {
    const select = $('visitor-timezone-select');
    if (!select) return;
    select.value = selectedVisitorTimeZone() || '';
    select.addEventListener('change', () => {
      safeWriteStorage(STORAGE_KEYS.visitorTimeZone, select.value || '');
      initBoardDatePicker();
      if (!isLiveMode()) initDailyFromJson();
    });
  }

  // App state
  let stats = { ...createDefaultStats(), ...safeReadStorage(STORAGE_KEYS.stats, {}) };
  if (!Array.isArray(stats.mistakeHistogram) || stats.mistakeHistogram.length !== 5) {
    stats.mistakeHistogram = [0, 0, 0, 0, 0];
  }
  let solvedBoardIds = new Set(safeReadStorage(STORAGE_KEYS.solvedBoards, []));

  let activeView = 'daily';
  let toastTimer = null;
  let gameTimerInterval = null;
  let discussTimerInterval = null;
  let practiceInitialized = false;
  let screenshotObjectUrl = null;
  let screenshotGridVisible = true;

  const game = {
    mode: 'daily', // 'daily' | 'random' | 'archive' | 'custom'
    dateKey: getTodayDateKey(),
    board: CURATED_BOARDS[0],
    tileOrder: [],
    selectedWords: [],
    solvedLevels: [],
    guessHistory: [],
    mistakes: 0,
    hintsUsed: 0,
    hintedWords: [],
    elapsedSeconds: 0,
    status: 'playing',
    statsRecorded: false
  };

  const discussion = {
    title: 'הלוח היומי',
    source: 'הארץ — מה הקשר',
    date: getJerusalemDateKey(),
    words: [],
    players: PLAYER_COLORS.map((p) => p.defaultPlayer),
    marks: Array.from({ length: 16 }, () => []),
    groups: Array(16).fill(null),
    groupNames: GROUP_PALETTE.map(() => ''),
    activePlayer: 0,
    paletteGroup: 0, // null = personal mark mode, 0..3 = group color mode (default: first group)
    elapsedSeconds: 0,
    timerRunning: true,
    undoStack: [],
    importOpen: false,
    importMode: 'screenshot',
    boardStatus: 'loading', // 'loading' | 'loaded' | 'empty'
    staleDate: null
  };

  const live = {
    roomId: null,
    ws: null,
    playerIndex: null,
    players: [], // public player objects from server (claimed/online/name/color)
    status: 'idle', // 'idle' | 'connecting' | 'connected' | 'disconnected'
    reconnectAttempts: 0,
    reconnectTimer: null,
    pingTimer: null,
    nameTimer: null,
    groupNameTimer: null,
    intentionalClose: false
  };

  function isLiveMode() {
    return Boolean(live.roomId);
  }

  function showToast(message, variant = 'default', duration = 2600) {
    const toast = $('toast');
    if (!toast) return;
    toast.textContent = message;
    toast.className = 'toast';
    if (variant !== 'default') {
      toast.classList.add(`is-${variant}`);
    }
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.hidden = true;
    }, duration);
  }

  function setStatusBanner(message, variant = 'info') {
    const banner = $('play-status-banner');
    if (!banner) return;
    if (!message) {
      banner.hidden = true;
      banner.textContent = '';
      return;
    }
    banner.textContent = message;
    banner.className = `status-banner is-${variant}`;
    banner.hidden = false;
  }

  async function copyTextWithFallback(text, fallbackBoxId, fallbackInputId) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        return true;
      }
    } catch {
      // Fall through to execCommand fallback
    }

    const temp = document.createElement('textarea');
    temp.value = text;
    temp.setAttribute('readonly', '');
    temp.style.position = 'fixed';
    temp.style.opacity = '0';
    document.body.appendChild(temp);
    temp.select();
    let copied = false;
    try {
      copied = document.execCommand('copy');
    } catch {
      copied = false;
    }
    document.body.removeChild(temp);

    if (!copied && fallbackBoxId && fallbackInputId) {
      const box = $(fallbackBoxId);
      const input = $(fallbackInputId);
      if (box && input) {
        box.hidden = false;
        input.value = text;
        input.focus();
        input.select();
      }
    }
    return copied;
  }

  /* ------------------ Navigation & Modals ------------------ */

  function switchView(viewName) {
    activeView = viewName;
    const views = {
      daily: $('view-daily'),
      play: $('view-play'),
      creator: $('view-creator')
    };
    const navTabs = {
      daily: $('nav-daily'),
      play: $('nav-play'),
      creator: $('nav-creator')
    };

    Object.entries(views).forEach(([key, el]) => {
      if (el) {
        el.hidden = key !== viewName;
        el.classList.toggle('is-active', key === viewName);
      }
    });

    Object.entries(navTabs).forEach(([key, el]) => {
      if (el) {
        const isCurrent = key === viewName;
        el.classList.toggle('is-active', isCurrent);
        if (isCurrent) {
          el.setAttribute('aria-current', 'page');
        } else {
          el.removeAttribute('aria-current');
        }
      }
    });

    const contextLabels = {
      daily: 'חושבים יחד, מגישים בהארץ',
      play: 'אימון עצמי בלוחות חיבורי מילים',
      creator: 'יצירת לוח מותאם אישית לשיתוף'
    };
    setText('header-context-label', contextLabels[viewName] || '');

    if (viewName === 'play' && !practiceInitialized) {
      practiceInitialized = true;
      startDailyPracticeBoard(false);
    }

    if (viewName === 'daily') {
      renderDailyView();
    }

    syncTimerLoops();
  }

  function openModal(id) {
    const dialog = $(id);
    if (!dialog) return;
    if (typeof dialog.showModal === 'function') {
      dialog.showModal();
    } else {
      dialog.setAttribute('open', '');
    }
  }

  function closeModal(id) {
    const dialog = $(id);
    if (!dialog) return;
    if (typeof dialog.close === 'function') {
      dialog.close();
    } else {
      dialog.removeAttribute('open');
    }
  }

  function clearLocationHashIfNeeded() {
    if (history.replaceState && window.location.hash) {
      history.replaceState(null, '', window.location.pathname + window.location.search);
    }
  }

  /* ------------------ Discussion Persistence & Timers ------------------ */

  function getDiscussionStorageKey(words = discussion.words) {
    return `${STORAGE_KEYS.discussBoardPrefix}${computeBoardStorageKey(words)}`;
  }

  function buildCurrentDiscussionHash() {
    return encodeDiscussionHash({
      title: discussion.title,
      source: discussion.source,
      date: discussion.date,
      words: discussion.words,
      players: discussion.players,
      marks: discussion.marks,
      groups: discussion.groups,
      groupNames: discussion.groupNames
    });
  }

  function persistDiscussionState({ syncUrlIfDiscussHash = true } = {}) {
    if (discussion.words.length !== 16) return;
    const key = getDiscussionStorageKey(discussion.words);
    let currentHash = '';
    try {
      currentHash = buildCurrentDiscussionHash();
      if (syncUrlIfDiscussHash && window.location.hash.startsWith('#discuss=') && history.replaceState) {
        history.replaceState(null, '', `${window.location.pathname}${window.location.search}${currentHash}`);
      }
    } catch {
      currentHash = '';
    }

    safeWriteStorage(key, {
      title: discussion.title,
      source: discussion.source,
      date: discussion.date,
      words: discussion.words,
      players: discussion.players,
      marks: discussion.marks,
      groups: discussion.groups,
      groupNames: discussion.groupNames,
      activePlayer: discussion.activePlayer,
      elapsedSeconds: discussion.elapsedSeconds,
      lastSyncedHash: currentHash,
      updatedAt: Date.now()
    });
  }

  function hydrateSavedDiscussionForWords(words) {
    const key = getDiscussionStorageKey(words);
    const saved = safeReadStorage(key, null);
    if (!saved || !Array.isArray(saved.words) || saved.words.length !== 16) return null;
    if (computeBoardStorageKey(saved.words) !== computeBoardStorageKey(words)) return null;
    return saved;
  }

  function applySavedFieldsToDiscussion(saved) {
    if (!saved) return;
    if (Array.isArray(saved.words) && saved.words.length === 16) {
      discussion.words = saved.words;
    }
    if (Array.isArray(saved.players) && saved.players.length === 4) {
      discussion.players = saved.players.map((p, i) => normalizeText(p) || PLAYER_COLORS[i].defaultPlayer);
    }
    if (Array.isArray(saved.marks) && saved.marks.length === 16) {
      discussion.marks = saved.marks.map((list) =>
        Array.isArray(list) ? [...new Set(list.filter((n) => Number.isInteger(n) && n >= 0 && n < 4))] : []
      );
    }
    if (Array.isArray(saved.groups) && saved.groups.length === 16) {
      discussion.groups = saved.groups.map((g) => (Number.isInteger(g) && g >= 0 && g < 4 ? g : null));
    }
    if (Array.isArray(saved.groupNames) && saved.groupNames.length === 4) {
      discussion.groupNames = saved.groupNames.map((n) => normalizeText(n || ''));
    }
    if (typeof saved.elapsedSeconds === 'number' && saved.elapsedSeconds >= 0) {
      discussion.elapsedSeconds = Math.floor(saved.elapsedSeconds);
    }
  }

  function syncTimerLoops() {
    clearInterval(gameTimerInterval);
    gameTimerInterval = null;
    if (activeView === 'play' && game.status === 'playing') {
      gameTimerInterval = setInterval(() => {
        if (document.hidden || activeView !== 'play' || game.status !== 'playing') return;
        game.elapsedSeconds += 1;
        $('hud-timer').textContent = formatDuration(game.elapsedSeconds);
        $('hud-score').textContent = String(getCurrentScore());
        if (game.elapsedSeconds % 5 === 0) {
          saveDailyProgressIfApplicable();
        }
      }, 1000);
    }

    clearInterval(discussTimerInterval);
    discussTimerInterval = null;
    if (activeView === 'daily' && discussion.words.length === 16 && discussion.timerRunning) {
      discussTimerInterval = setInterval(() => {
        if (document.hidden || activeView !== 'daily' || discussion.words.length !== 16 || !discussion.timerRunning) return;
        discussion.elapsedSeconds += 1;
        const timerEl = $('discuss-timer');
        if (timerEl) timerEl.textContent = formatDuration(discussion.elapsedSeconds);
        if (discussion.elapsedSeconds % 5 === 0) {
          persistDiscussionState({ syncUrlIfDiscussHash: false });
        }
      }, 1000);
    }
  }

  /* ------------------ Daily Board Loader & 3-Way Import ------------------ */

  function loadDiscussionBoard({ title, source, date, words, players, marks, groups, groupNames, preferSaved = true, updateUrlHash = false }) {
    discussion.title = normalizeText(title) || 'הלוח היומי';
    discussion.source = normalizeText(source) || 'קלט מקומי';
    discussion.date = date || getJerusalemDateKey();
    discussion.words = [...words];
    discussion.players = Array.isArray(players) && players.length === 4
      ? players.map((p, i) => normalizeText(p) || PLAYER_COLORS[i].defaultPlayer)
      : PLAYER_COLORS.map((p) => p.defaultPlayer);
    discussion.marks = Array.isArray(marks) && marks.length === 16
      ? marks.map((list) => [...list])
      : Array.from({ length: 16 }, () => []);
    discussion.groups = Array.isArray(groups) && groups.length === 16
      ? groups.map((g) => (Number.isInteger(g) && g >= 0 && g < 4 ? g : null))
      : Array(16).fill(null);
    discussion.groupNames = Array.isArray(groupNames) && groupNames.length === 4
      ? groupNames.map((n) => normalizeText(n || ''))
      : GROUP_PALETTE.map(() => '');
    discussion.activePlayer = 0;
    discussion.paletteGroup = 0;
    discussion.elapsedSeconds = 0;
    discussion.timerRunning = true;
    discussion.undoStack = [];
    discussion.boardStatus = 'loaded';
    discussion.importOpen = false;
    discussion.staleDate = null;

    if (preferSaved) {
      const saved = hydrateSavedDiscussionForWords(words);
      if (saved) {
        applySavedFieldsToDiscussion(saved);
      }
    }

    if (updateUrlHash && history.replaceState) {
      try {
        const hash = buildCurrentDiscussionHash();
        history.replaceState(null, '', `${window.location.pathname}${window.location.search}${hash}`);
      } catch {
        // Ignore URL hash errors
      }
    }

    persistDiscussionState({ syncUrlIfDiscussHash: false });
    renderDailyView();
    syncTimerLoops();
  }


  async function initBoardDatePicker() {
    const picker = $('board-date-picker');
    const wrap = $('board-date-buttons');
    if (!picker || !wrap) return;
    try {
      const res = await fetch('./boards.json', { cache: 'no-store' });
      if (!res.ok) return;
      const data = await res.json();
      const todayKey = currentVisitorDateKey();
      const boards = pickVisibleBoards(data.boards, todayKey);
      if (!boards.length) return;
      wrap.innerHTML = '';
      boards.forEach((b) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'pill-btn' + (b.date === discussion.date ? ' is-active' : '');
        const [, mm, dd] = b.date.split('-');
        btn.textContent = b.date === todayKey ? (b.level ? `היום · ${b.level}` : 'היום') : `${dd}.${mm}`;
        btn.title = b.level ? `${b.date} · רמה ${b.level}` : b.date;
        btn.addEventListener('click', () => {
          if (isLiveMode()) { showToast('כדי להחליף לוח, צאו קודם מהחדר החי.', 'warn'); return; }
          loadDiscussionBoard({
            title: `הלוח היומי · רמה ${b.level || 'בינונית'}`,
            source: data.source || 'הארץ — מה הקשר',
            date: b.date,
            words: b.words,
            preferSaved: true,
            updateUrlHash: false
          });
          initBoardDatePicker();
        });
        wrap.appendChild(btn);
      });
      const latestVisible = boards[boards.length - 1];
      const lockBtn = document.createElement('button');
      lockBtn.type = 'button';
      lockBtn.className = 'pill-btn';
      lockBtn.disabled = true;
      if (latestVisible && latestVisible.date < todayKey) {
        // Visitor's local today's board has not been added yet.
        lockBtn.textContent = 'היום 🔒';
        lockBtn.title = 'הלוח של היום אצלך יתווסף לאתר בקרוב';
      } else {
        lockBtn.textContent = 'מחר 🔒';
        lockBtn.title = 'הלוח הבא יופיע כאן כשהתאריך אצלך יתחלף';
      }
      wrap.appendChild(lockBtn);
      picker.hidden = false;
    } catch { /* archive is optional */ }
  }

  async function initDailyFromJson() {
    const todayKey = currentVisitorDateKey();
    discussion.date = todayKey;
    discussion.boardStatus = 'loading';
    renderDailyView();

    try {
      const [boardsRes, dailyRes] = await Promise.all([
        fetch('./boards.json', { cache: 'no-store' }).catch(() => null),
        fetch('./daily.json', { cache: 'no-store' }).catch(() => null)
      ]);

      let archive = null;
      if (boardsRes && boardsRes.ok) {
        const data = await boardsRes.json().catch(() => null);
        if (data) {
          const board = pickDefaultBoard(data.boards, todayKey);
          if (board) {
            archive = {
              title: `הלוח היומי · רמה ${board.level || 'בינונית'}`,
              source: data.source || 'הארץ — מה הקשר',
              date: board.date,
              words: board.words
            };
          }
        }
      }

      let daily = null;
      if (dailyRes && dailyRes.ok) {
        const raw = await dailyRes.json().catch(() => null);
        const check = raw ? validateDailyJson(raw) : null;
        // Never show a board dated after the visitor's own today.
        if (check && check.ok && check.normalized.date <= todayKey) {
          daily = check.normalized;
        } else if (check && check.ok && !archive) {
          discussion.staleDate = check.normalized.date;
        }
      }

      const chosen = daily && (!archive || daily.date >= archive.date) ? daily : archive;
      if (!chosen) {
        discussion.words = [];
        discussion.boardStatus = 'empty';
        discussion.importOpen = true;
        renderDailyView();
        return;
      }

      discussion.staleDate = null;
      loadDiscussionBoard({
        title: chosen.title,
        source: chosen.source,
        date: chosen.date,
        words: chosen.words,
        preferSaved: true,
        updateUrlHash: false
      });
    } catch {
      discussion.words = [];
      discussion.boardStatus = 'empty';
      discussion.importOpen = true;
      discussion.staleDate = null;
      renderDailyView();
    }
  }

  function buildImportGridInputs(containerId, prefix, onChange) {
    const container = $(containerId);
    if (!container) return;
    container.innerHTML = '';
    for (let i = 0; i < 16; i++) {
      const wrap = document.createElement('div');
      wrap.className = 'import-cell-wrap';

      const num = document.createElement('span');
      num.className = 'import-cell-num';
      num.textContent = String(i + 1);

      const input = document.createElement('input');
      input.type = 'text';
      input.id = `${prefix}-${i}`;
      input.className = 'text-input import-cell-input';
      input.placeholder = `מילה ${i + 1}`;
      input.maxLength = 35;
      input.setAttribute('aria-label', `משבצת ${i + 1}`);
      input.addEventListener('input', onChange);

      wrap.append(num, input);
      container.appendChild(wrap);
    }
  }

  function buildScreenshotOverlayCells() {
    const overlay = $('screenshot-grid-overlay');
    if (!overlay) return;
    overlay.innerHTML = '';
    for (let i = 0; i < 16; i++) {
      const cell = document.createElement('div');
      cell.className = 'screenshot-overlay-cell';
      const badge = document.createElement('span');
      badge.className = 'screenshot-overlay-num';
      badge.textContent = String(i + 1);
      cell.appendChild(badge);
      overlay.appendChild(cell);
    }
  }


  // --- Screenshot OCR: recognize the 16 tiles locally in the browser ---
  let tesseractLoading = null;
  function loadTesseract() {
    if (window.Tesseract) return Promise.resolve(window.Tesseract);
    if (!tesseractLoading) {
      tesseractLoading = new Promise((resolve, reject) => {
        const s = document.createElement('script');
        s.src = 'https://cdn.jsdelivr.net/npm/tesseract.js@5/dist/tesseract.min.js';
        s.onload = () => resolve(window.Tesseract);
        s.onerror = () => reject(new Error('לא הצלחנו לטעון את מנוע הזיהוי. בדקו חיבור לאינטרנט ונסו שוב.'));
        document.head.appendChild(s);
      });
    }
    return tesseractLoading;
  }

  function cleanOcrWord(text) {
    return String(text || '')
      .replace(/[^\u0590-\u05FFa-zA-Z0-9'\u05F3\u05F4"\- ]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  async function runScreenshotOcr() {
    const img = $('screenshot-preview-img');
    const status = $('screenshot-ocr-status');
    const btn = $('btn-screenshot-ocr');
    if (!img || !img.src || !img.naturalWidth) {
      showToast('קודם העלו צילום מסך של הלוח.', 'warn');
      return;
    }
    status.hidden = false;
    $('ocr-crop-controls').hidden = false;
    btn.disabled = true;
    status.className = 'validation-box';
    status.textContent = 'מזהה את 16 המשבצות… זה יכול לקחת כמה שניות.';
    try {
      const Tesseract = await loadTesseract();
      const worker = await Tesseract.createWorker('heb');
      try { await worker.setParameters({ tessedit_pageseg_mode: '6' }); } catch (e) { /* older builds */ }
      const W = img.naturalWidth, H = img.naturalHeight;
      const top = (Number($('ocr-crop-top').value) / 100) * H;
      const bottom = (Number($('ocr-crop-bottom').value) / 100) * H;
      const right = (Number($('ocr-crop-right').value) / 100) * W;
      const left = (Number($('ocr-crop-left').value) / 100) * W;
      const boardW = Math.max(40, left - right), boardH = Math.max(40, bottom - top);
      let found = 0;
      for (let i = 0; i < 16; i++) {
        const row = Math.floor(i / 4), colFromRight = i % 4;
        const cellW = boardW / 4, cellH = boardH / 4;
        const sx = right + (3 - colFromRight) * cellW;
        const sy = top + row * cellH;
        const padX = cellW * 0.06, padY = cellH * 0.10;
        const canvas = document.createElement('canvas');
        const scale = 2;
        canvas.width = Math.max(60, (cellW - padX * 2) * scale);
        canvas.height = Math.max(40, (cellH - padY * 2) * scale);
        const ctx = canvas.getContext('2d');
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(img, sx + padX, sy + padY, cellW - padX * 2, cellH - padY * 2, 0, 0, canvas.width, canvas.height);
        const { data } = await worker.recognize(canvas);
        const word = cleanOcrWord(data && data.text);
        const input = $(`screenshot-word-${i}`);
        if (input && word) { input.value = word; found++; }
        status.textContent = `מזהה… ${i + 1}/16`;
      }
      await worker.terminate();
      updateGridImportValidation('screenshot-word', 'import-screenshot-status', 'btn-import-screenshot-submit');
      status.className = found >= 12 ? 'validation-box is-ok' : 'validation-box is-error';
      status.textContent = found >= 12
        ? `זוהו ${found}/16 מילים. בדקו את הרשימה, תקנו טעויות, ולחצו "טען ללוח הדיון".`
        : `זוהו רק ${found}/16 מילים. נסו צילום חד יותר, כוונו את גבולות הלוח למטה, או תקנו ידנית.`;
    } catch (err) {
      status.className = 'validation-box is-error';
      status.textContent = (err && err.message) || 'הזיהוי נכשל. אפשר להקליד את המילים ידנית.';
    } finally {
      btn.disabled = false;
    }
  }

  function setImportMode(mode) {
    discussion.importMode = mode;
    const tabs = {
      paste: $('import-tab-paste'),
      screenshot: $('import-tab-screenshot'),
      manual: $('import-tab-manual')
    };
    const panels = {
      paste: $('import-panel-paste'),
      screenshot: $('import-panel-screenshot'),
      manual: $('import-panel-manual')
    };

    Object.entries(tabs).forEach(([key, btn]) => {
      if (!btn) return;
      const active = key === mode;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', String(active));
    });

    Object.entries(panels).forEach(([key, panel]) => {
      if (!panel) return;
      panel.hidden = key !== mode;
    });
  }

  function updatePasteImportValidation() {
    const parsed = parseImportWords($('import-paste-input').value);
    const statusEl = $('import-paste-status');
    const submitBtn = $('btn-import-paste-submit');

    if (parsed.ok) {
      statusEl.textContent = '✓ זוהו 16/16 מילים ייחודיות — מוכן לטעינה.';
      statusEl.className = 'validation-box is-ok';
      submitBtn.disabled = false;
    } else if (parsed.count === 0) {
      statusEl.textContent = 'זוהו 0/16 מילים';
      statusEl.className = 'validation-box';
      submitBtn.disabled = true;
    } else {
      statusEl.textContent = parsed.error;
      statusEl.className = 'validation-box is-error';
      submitBtn.disabled = true;
    }
    return parsed;
  }

  function readGridImportWords(prefix) {
    const words = [];
    for (let i = 0; i < 16; i++) {
      const el = $(`${prefix}-${i}`);
      words.push(el ? el.value : '');
    }
    return words;
  }

  function updateGridImportValidation(prefix, statusId, submitBtnId) {
    const rawWords = readGridImportWords(prefix);
    const nonEmptyCount = rawWords.filter((w) => normalizeText(w).length > 0).length;
    const check = validateDiscussionWords(rawWords);
    const statusEl = $(statusId);
    const submitBtn = $(submitBtnId);

    if (check.ok) {
      statusEl.textContent = '✓ הוזנו 16/16 מילים ייחודיות — מוכן לטעינה.';
      statusEl.className = 'validation-box is-ok';
      submitBtn.disabled = false;
    } else if (nonEmptyCount === 0) {
      statusEl.textContent = 'הוזנו 0/16 מילים ייחודיות';
      statusEl.className = 'validation-box';
      submitBtn.disabled = true;
    } else if (nonEmptyCount < 16 && !check.error.includes('יותר מפעם אחת')) {
      statusEl.textContent = `הוזנו ${nonEmptyCount}/16 מילים — השלימו את כל המשבצות.`;
      statusEl.className = 'validation-box';
      submitBtn.disabled = true;
    } else {
      statusEl.textContent = check.error;
      statusEl.className = 'validation-box is-error';
      submitBtn.disabled = true;
    }
    return check;
  }

  function activateImportedBoard(words, sourceLabel) {
    const todayKey = currentVisitorDateKey();
    const customTitle = normalizeText($('import-title-input').value);
    const title = customTitle || `לוח יומי — ${todayKey}`;

    loadDiscussionBoard({
      title,
      source: sourceLabel,
      date: todayKey,
      words,
      preferSaved: true,
      updateUrlHash: true
    });

    $('discuss-link-box').hidden = true;
    showToast('הלוח נטען לדיון המשותף! אפשר גם להעתיק קישור לשיתוף.', 'success');
  }

  /* ------------------ Discussion Workspace Rendering & Actions ------------------ */

  function pushDiscussionUndo(label) {
    discussion.undoStack.push({
      label,
      marks: discussion.marks.map((list) => [...list]),
      groups: [...discussion.groups]
    });
    if (discussion.undoStack.length > 60) {
      discussion.undoStack.shift();
    }
  }

  function getPlayerMarkCounts() {
    const counts = [0, 0, 0, 0];
    for (const tileMarks of discussion.marks) {
      for (const pIdx of tileMarks) {
        if (pIdx >= 0 && pIdx < 4) counts[pIdx] += 1;
      }
    }
    return counts;
  }

  function getGroupTileCounts() {
    const counts = [0, 0, 0, 0];
    for (const gIdx of discussion.groups) {
      if (gIdx !== null && gIdx >= 0 && gIdx < 4) counts[gIdx] += 1;
    }
    return counts;
  }

  function renderDailyView() {
    const hasBoard = discussion.words.length === 16;
    const todayKey = currentVisitorDateKey();

    setText('daily-date-badge', discussion.date || todayKey);
    setText('daily-source-badge', hasBoard ? discussion.source : 'ממתין ללוח');

    if (discussion.boardStatus === 'loading') {
      setText('daily-board-title', 'טוען את הלוח היומי...');
    } else if (hasBoard) {
      setText('daily-board-title', discussion.title);
    } else {
      setText('daily-board-title', 'הלוח היומי');
    }

    $('btn-daily-share').hidden = !hasBoard;
    $('btn-toggle-import').textContent = discussion.importOpen && hasBoard ? 'סגור ייבוא' : 'ייבוא';
    $('btn-toggle-import').hidden = !hasBoard;

    // Empty state
    const showEmpty = !hasBoard && discussion.boardStatus !== 'loading';
    $('daily-empty-state').hidden = !showEmpty;
    if (showEmpty) {
      $('daily-empty-desc').textContent = discussion.staleDate
        ? `הלוח הבא (${discussion.staleDate}) עוד לא הגיע לתאריך אצלך (${todayKey}). הכניסו את 16 המילים של היום באחת משלוש הדרכים למטה:`
        : 'הכניסו את 16 המילים של היום מתוך "מה הקשר" באחת משלוש הדרכים למטה כדי להתחיל לסמן ולפתור יחד.';
    }

    // Import panel
    $('daily-import-panel').hidden = hasBoard ? !discussion.importOpen : discussion.boardStatus === 'loading';
    setImportMode(discussion.importMode);

    // Workspace
    $('discuss-workspace').hidden = !hasBoard;
    if (hasBoard) {
      renderDiscussionWorkspace();
    }
  }

  function renderDiscussionWorkspace() {
    setText('discuss-board-title-display', discussion.title);
    $('discuss-timer').textContent = formatDuration(discussion.elapsedSeconds);
    $('btn-discuss-timer-toggle').textContent = discussion.timerRunning ? 'השהה' : 'המשך';
    $('btn-discuss-undo').disabled = discussion.undoStack.length === 0 || isLiveMode();
    const shuffleBtn = $('btn-discuss-shuffle');
    if (shuffleBtn) shuffleBtn.disabled = isLiveMode();
    // Group colors are the main interaction, solo and in a live room
    // (shared there). Personal marks stay own-only; no clear-all/shuffle live.
    const paletteBar = $('group-palette-bar');
    if (paletteBar) paletteBar.hidden = false;
    // Players row only matters inside a live room (names + counts).
    // Solo, it is just clutter above the board.
    const playersBar = $('players-bar');
    if (playersBar) playersBar.hidden = !isLiveMode();
    const clearAllBtn = $('btn-discuss-clear-all');
    if (clearAllBtn) clearAllBtn.hidden = isLiveMode();
    if (shuffleBtn) shuffleBtn.hidden = isLiveMode();
    renderLivePanel();

    renderDiscussionPlayers();
    renderGroupPalette();
    renderDiscussionGrid();
  }

  function renderDiscussionPlayers() {
    const list = $('discuss-players-list');
    list.innerHTML = '';
    const counts = getPlayerMarkCounts();

    PLAYER_COLORS.forEach((pc, idx) => {
      const isActive = discussion.activePlayer === idx;
      const chip = document.createElement('div');
      chip.className = `player-chip ${isActive ? 'is-active is-self' : ''}`;
      chip.style.setProperty('--chip-color', pc.hex);

      const swatch = document.createElement('span');
      swatch.className = 'player-swatch';
      swatch.setAttribute('aria-hidden', 'true');

      const nameInput = document.createElement('input');
      nameInput.type = 'text';
      nameInput.className = 'player-name-input';
      nameInput.value = discussion.players[idx];
      nameInput.maxLength = 18;
      nameInput.setAttribute('aria-label', `שם משתתף ${idx + 1}`);
      if (idx !== discussion.activePlayer) {
        nameInput.disabled = true;
      }
      nameInput.addEventListener('input', (e) => {
        discussion.players[idx] = e.target.value;
        persistDiscussionState();
        renderDiscussionGrid();
        if (isLiveMode() && idx === live.playerIndex) {
          clearTimeout(live.nameTimer);
          live.nameTimer = setTimeout(() => sendLive({ type: 'setName', name: e.target.value }), 450);
        }
      });
      const countBadge = document.createElement('span');
      countBadge.className = 'player-count-badge tabular';
      countBadge.textContent = String(counts[idx]);
      countBadge.title = `${counts[idx]} סימונים`;

      chip.append(swatch, nameInput, countBadge);
      list.appendChild(chip);
    });
  }

  function renderGroupPalette() {
    const modeBtn = $('btn-mode-player-marks');
    const isPlayerMode = discussion.paletteGroup === null;
    modeBtn.classList.toggle('is-active', isPlayerMode);
    modeBtn.setAttribute('aria-pressed', String(isPlayerMode));

    const list = $('group-palette-list');
    list.innerHTML = '';
    modeBtn.className = `group-palette-btn personal-chip ${isPlayerMode ? 'is-active' : ''}`;
    modeBtn.hidden = !isLiveMode();
    if (!isLiveMode() && discussion.paletteGroup === null) discussion.paletteGroup = 0;
    modeBtn.textContent = 'סימון אישי';
    list.appendChild(modeBtn);
    const counts = getGroupTileCounts();

    GROUP_PALETTE.forEach((gp, gIdx) => {
      const isActive = discussion.paletteGroup === gIdx;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `group-palette-btn ${isActive ? 'is-active' : ''}`;
      btn.style.setProperty('--group-color', gp.hex);
      btn.setAttribute('aria-pressed', String(isActive));

      const main = document.createElement('span');
      main.className = 'group-palette-btn-main';
      const swatch = document.createElement('span');
      swatch.className = 'group-swatch';
      const label = document.createElement('span');
      label.className = 'group-palette-label';
      const customName = normalizeText(discussion.groupNames[gIdx]);
      label.textContent = customName || gp.name;
      main.append(swatch, label);

      const countPill = document.createElement('span');
      countPill.className = 'group-count-pill tabular';
      countPill.textContent = `${counts[gIdx]}/4`;

      btn.append(main, countPill);
      btn.addEventListener('click', () => {
        discussion.paletteGroup = isActive ? null : gIdx;
        renderGroupPalette();
        renderDiscussionGrid();
      });

      list.appendChild(btn);
    });

    const editor = $('group-name-editor');
    if (discussion.paletteGroup === null || counts[discussion.paletteGroup] === 0) {
      editor.hidden = true;
    } else {
      const gp = GROUP_PALETTE[discussion.paletteGroup];
      editor.hidden = false;
      $('group-name-label').textContent = `שם לקבוצת ${gp.name} (לא חובה):`;
      $('group-name-input').value = discussion.groupNames[gp.id] || '';
    }
  }

  function renderDiscussionGrid() {
    const grid = $('discuss-grid');
    grid.innerHTML = '';

    discussion.words.forEach((word, tileIdx) => {
      const tileMarks = discussion.marks[tileIdx] || [];
      const groupIdx = discussion.groups[tileIdx];
      const activeMarked = tileMarks.includes(discussion.activePlayer);

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'word-tile discuss-tile';
      btn.dataset.index = String(tileIdx);

      const isActive = discussion.paletteGroup !== null
        ? groupIdx === discussion.paletteGroup
        : activeMarked;
      btn.setAttribute('aria-pressed', String(isActive));

      if (groupIdx !== null && groupIdx >= 0 && groupIdx < 4) {
        btn.classList.add('has-group', `group-${groupIdx}`);
        const customGroupName = normalizeText(discussion.groupNames[groupIdx]);
        btn.setAttribute('aria-label', `${word}, קבוצה ${GROUP_PALETTE[groupIdx].name}${customGroupName ? `, ${customGroupName}` : ''}`);
        if (customGroupName) {
          const badge = document.createElement('span');
          badge.className = `discuss-group-badge group-${groupIdx}`;
          badge.textContent = customGroupName;
          btn.appendChild(badge);
        }
      }

      if (discussion.paletteGroup === null && activeMarked) {
        const activeHex = PLAYER_COLORS[discussion.activePlayer].hex;
        btn.style.borderColor = activeHex;
        btn.style.boxShadow = `0 0 0 2px ${activeHex}40`;
      } else if (discussion.paletteGroup !== null && groupIdx === discussion.paletteGroup) {
        const grpHex = GROUP_PALETTE[discussion.paletteGroup].hex;
        btn.style.boxShadow = `0 0 0 2px ${grpHex}80`;
      }

      const wordSpan = document.createElement('span');
      wordSpan.className = 'discuss-tile-word';
      wordSpan.textContent = word;

      const marksBar = document.createElement('div');
      marksBar.className = 'discuss-marks';
      tileMarks.forEach((playerIdx) => {
        const pc = PLAYER_COLORS[playerIdx];
        if (!pc) return;
        const pill = document.createElement('span');
        pill.className = 'mark-pill';
        pill.style.backgroundColor = pc.hex;
        const displayName = normalizeText(discussion.players[playerIdx]) || pc.defaultPlayer;
        pill.textContent = displayName.slice(0, 6);
        marksBar.appendChild(pill);
      });

      btn.append(wordSpan, marksBar);
      btn.addEventListener('click', () => handleDiscussTileClick(tileIdx));
      grid.appendChild(btn);
    });
  }

  function handleDiscussTileClick(tileIdx) {
    if (isLiveMode()) {
      if (live.status !== 'connected') {
        showToast('אין חיבור לחדר כרגע — מנסה להתחבר מחדש.', 'warn');
        return;
      }
      if (discussion.paletteGroup !== null) {
        const targetGroup = discussion.paletteGroup;
        const currentGroup = discussion.groups[tileIdx];
        if (currentGroup === targetGroup) {
          discussion.groups[tileIdx] = null;
          sendLive({ type: 'setGroupLegacy', tileIndex: tileIdx, groupId: null });
        } else {
          const currentCount = discussion.groups.filter((g) => g === targetGroup).length;
          if (currentCount >= 4) {
            showToast(`בקבוצת ${GROUP_PALETTE[targetGroup].name} יש כבר 4 מילים — הסירו מילה אחת או בחרו צבע אחר.`, 'warn');
            return;
          }
          discussion.groups[tileIdx] = targetGroup;
          sendLive({ type: 'setGroupLegacy', tileIndex: tileIdx, groupId: targetGroup });
        }
        renderDiscussionWorkspace();
        return;
      }
      // Personal mark mode: each person changes only their own marks.
      const me = live.playerIndex ?? discussion.activePlayer;
      const current = discussion.marks[tileIdx];
      const pos = current.indexOf(me);
      if (pos === -1) current.push(me); else current.splice(pos, 1);
      sendLive({ type: 'toggleMark', tileIndex: tileIdx });
      renderDiscussionWorkspace();
      return;
    }

    if (discussion.paletteGroup !== null) {
      const targetGroup = discussion.paletteGroup;
      const currentGroup = discussion.groups[tileIdx];

      if (currentGroup === targetGroup) {
        pushDiscussionUndo('הסרה מקבוצה');
        discussion.groups[tileIdx] = null;
      } else {
        const currentCount = discussion.groups.filter((g) => g === targetGroup).length;
        if (currentCount >= 4) {
          showToast(`בקבוצת ${GROUP_PALETTE[targetGroup].name} יש כבר 4 מילים — הסירו מילה אחת או בחרו צבע אחר.`, 'warn');
          return;
        }
        pushDiscussionUndo('שיוך לקבוצה');
        discussion.groups[tileIdx] = targetGroup;
      }
      persistDiscussionState();
      renderDiscussionWorkspace();
      return;
    }

    pushDiscussionUndo('סימון שחקן');
    const current = discussion.marks[tileIdx];
    const pos = current.indexOf(discussion.activePlayer);
    if (pos === -1) {
      current.push(discussion.activePlayer);
    } else {
      current.splice(pos, 1);
    }
    persistDiscussionState();
    renderDiscussionWorkspace();
  }

  /* ------------------ Live Multiplayer Rooms (Cloudflare Worker) ------------------ */

  function liveInviteUrl(roomId) {
    const origin = window.location.origin && window.location.origin !== 'null' ? window.location.origin : '';
    const base = origin ? `${origin}${window.location.pathname}` : PUBLIC_APP_URL;
    return `${base}?room=${encodeURIComponent(roomId)}`;
  }

  function setLiveStatus(status, text) {
    live.status = status;
    const pill = $('live-status-pill');
    if (!pill) return;
    pill.hidden = !isLiveMode();
    pill.className = `live-status-pill is-${status === 'connected' ? 'connected' : status === 'connecting' ? 'connecting' : 'disconnected'}`;
    $('live-status-text').textContent = text || (status === 'connected' ? 'מחובר' : status === 'connecting' ? 'מתחבר…' : 'מנותק');
    const reconnectBtn = $('btn-live-reconnect');
    if (reconnectBtn) reconnectBtn.hidden = !(isLiveMode() && status === 'disconnected');
  }

  function showLiveAlert(message) {
    const alertBox = $('live-room-alert');
    if (!alertBox) return;
    if (!message) {
      alertBox.hidden = true;
      return;
    }
    $('live-room-alert-text').textContent = message;
    alertBox.hidden = false;
  }

  function renderLivePanel() {
    const openBtn = $('btn-open-live-room');
    if (!openBtn) return;
    const active = isLiveMode();
    openBtn.hidden = active;
    const topBtn = $('btn-open-live-room-top');
    if (topBtn) topBtn.hidden = active;
    $('btn-leave-live-room').hidden = !active;
    $('live-room-local-desc').hidden = active;
    $('live-room-active-body').hidden = !active;
    if (!active) {
      $('live-status-pill').hidden = true;
      return;
    }
    setLiveStatus(live.status);

    const invite = liveInviteUrl(live.roomId);
    $('live-invite-url').value = invite;
    $('btn-live-whatsapp').href = `https://wa.me/?text=${encodeURIComponent(`בואו לפתור יחד את הלוח היומי של מה הקשר: ${invite}`)}`;

    const selfBadge = $('live-self-badge');
    if (live.playerIndex !== null) {
      const pc = PLAYER_COLORS[live.playerIndex];
      selfBadge.style.setProperty('--self-color', pc.hex);
      const myName = normalizeText(discussion.players[live.playerIndex]) || pc.defaultPlayer;
      selfBadge.innerHTML = '';
      const dot = document.createElement('span');
      dot.className = 'live-self-dot';
      const label = document.createElement('span');
      label.textContent = `אתה: ${myName} (${pc.name})`;
      selfBadge.append(dot, label);
    } else {
      selfBadge.textContent = 'מצטרף לחדר…';
    }

    const list = $('live-presence-list');
    list.innerHTML = '';
    const players = live.players.length === 4
      ? live.players
      : PLAYER_COLORS.map((pc, idx) => ({ index: idx, name: discussion.players[idx], claimed: false, online: false }));
    players.forEach((player, idx) => {
      const pc = PLAYER_COLORS[idx];
      const pill = document.createElement('span');
      pill.className = `live-avatar-pill ${player.online ? 'is-online' : 'is-offline'}`;
      const circle = document.createElement('span');
      circle.className = 'live-avatar-circle';
      circle.style.setProperty('--avatar-color', pc.hex);
      circle.textContent = String(idx + 1);
      const name = document.createElement('span');
      name.textContent = player.claimed ? (normalizeText(player.name) || pc.defaultPlayer) : 'מקום פנוי';
      const state = document.createElement('span');
      state.className = 'live-avatar-state';
      pill.append(circle, name, state);
      pill.title = player.online ? 'מחובר עכשיו' : player.claimed ? 'לא מחובר כרגע' : 'ממתין לשחקן';
      list.appendChild(pill);
    });
  }

  function sendLive(message) {
    if (live.ws && live.ws.readyState === WebSocket.OPEN) {
      live.ws.send(JSON.stringify(message));
      return true;
    }
    return false;
  }

  function applyLiveState(state, { actorIndex = null, event = null } = {}) {
    if (!state || !Array.isArray(state.words) || state.words.length !== 16) return;
    discussion.title = normalizeText(state.title) || discussion.title;
    discussion.source = normalizeText(state.source) || discussion.source;
    discussion.date = state.date || discussion.date;
    discussion.words = [...state.words];
    if (Array.isArray(state.players)) {
      live.players = state.players;
      discussion.players = state.players.map((p, i) => normalizeText(p.name) || PLAYER_COLORS[i].defaultPlayer);
    }
    if (Array.isArray(state.marks) && state.marks.length === 16) {
      discussion.marks = state.marks.map((list) => [...list]);
    }
    if (Array.isArray(state.groups) && state.groups.length === 16) {
      discussion.groups = state.groups.map((g) => (Number.isInteger(g) && g >= 0 && g < 4 ? g : null));
    }
    if (Array.isArray(state.groupNames) && state.groupNames.length === 4) {
      discussion.groupNames = state.groupNames.map((n) => normalizeText(n || ''));
    }
    discussion.boardStatus = 'loaded';
    if (live.playerIndex !== null) discussion.activePlayer = live.playerIndex;

    // Avoid stealing focus while the local user types their own name / group name.
    const activeEl = document.activeElement;
    const typingOwnName = activeEl && activeEl.classList && activeEl.classList.contains('player-name-input');
    const typingGroupName = activeEl && activeEl.id === 'group-name-input';
    if ((event === 'setName' && typingOwnName) || (event === 'setGroupName' && typingGroupName)) {
      renderLivePanel();
      renderDiscussionGrid();
      return;
    }
    renderDailyView();
  }

  function connectLiveRoom(roomId) {
    live.roomId = roomId;
    live.intentionalClose = false;
    setLiveStatus('connecting');
    renderLivePanel();

    const tokenKey = `mahakesher.roomToken.${roomId}`;
    let token = '';
    try { token = window.localStorage.getItem(tokenKey) || ''; } catch { token = ''; }
    const wsBase = ROOMS_API.replace(/^https:/, 'wss:').replace(/^http:/, 'ws:');
    const wsUrl = `${wsBase}/rooms/${encodeURIComponent(roomId)}/ws${token ? `?token=${encodeURIComponent(token)}` : ''}`;

    let ws;
    try {
      ws = new WebSocket(wsUrl);
    } catch {
      setLiveStatus('disconnected');
      showLiveAlert('לא הצלחנו להתחבר לחדר החי. אפשר להמשיך במצב מקומי או לנסות שוב.');
      return;
    }
    live.ws = ws;

    ws.addEventListener('open', () => {
      live.reconnectAttempts = 0;
      clearInterval(live.pingTimer);
      live.pingTimer = setInterval(() => sendLive({ type: 'ping' }), 25000);
    });

    ws.addEventListener('message', (event) => {
      let msg;
      try { msg = JSON.parse(event.data); } catch { return; }
      if (msg.type === 'welcome') {
        live.playerIndex = msg.playerIndex;
        discussion.activePlayer = msg.playerIndex;
        if (msg.reconnectToken) {
          try { window.localStorage.setItem(tokenKey, msg.reconnectToken); } catch { /* ignore */ }
        }
        setLiveStatus('connected');
        showLiveAlert('');
        applyLiveState(msg.state);
        showToast('התחברת לחדר החי! שתפו את הקישור עם עד 3 חברים נוספים.', 'success');
      } else if (msg.type === 'state') {
        applyLiveState(msg.state, { actorIndex: msg.actorIndex, event: msg.event });
      } else if (msg.type === 'presence') {
        if (Array.isArray(msg.players)) {
          live.players = msg.players;
          discussion.players = msg.players.map((p, i) => normalizeText(p.name) || PLAYER_COLORS[i].defaultPlayer);
        }
        renderLivePanel();
        renderDiscussionPlayers();
        renderDiscussionGrid();
      } else if (msg.type === 'error') {
        if (msg.code === 'ROOM_FULL' || msg.code === 'ROOM_EXPIRED' || msg.code === 'ROOM_NOT_FOUND') {
          live.intentionalClose = true;
          showLiveAlert(msg.message || 'לא ניתן להצטרף לחדר זה.');
          setLiveStatus('disconnected');
        } else if (msg.message) {
          showToast(msg.message, 'warn');
        }
      }
    });

    ws.addEventListener('close', () => {
      clearInterval(live.pingTimer);
      if (live.ws === ws) live.ws = null;
      if (!isLiveMode() || live.intentionalClose) return;
      setLiveStatus('disconnected');
      live.reconnectAttempts += 1;
      const delay = Math.min(15000, 1000 * 2 ** Math.min(live.reconnectAttempts, 4));
      clearTimeout(live.reconnectTimer);
      live.reconnectTimer = setTimeout(() => {
        if (isLiveMode() && !live.intentionalClose) connectLiveRoom(roomId);
      }, delay);
    });

    ws.addEventListener('error', () => {
      // close handler schedules reconnect
    });
  }

  async function openLiveRoom() {
    if (discussion.words.length !== 16) {
      showToast('אין לוח טעון לפתיחת חדר.', 'warn');
      return;
    }
    const btn = $('btn-open-live-room');
    btn.disabled = true;
    btn.textContent = 'פותח חדר…';
    try {
      const response = await fetch(`${ROOMS_API}/rooms`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          words: discussion.words,
          title: discussion.title,
          source: discussion.source,
          date: discussion.date
        })
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok || !data.roomId) {
        throw new Error(data.error || `HTTP ${response.status}`);
      }
      if (history.replaceState) {
        history.replaceState(null, '', `${window.location.pathname}?room=${encodeURIComponent(data.roomId)}`);
      }
      connectLiveRoom(data.roomId);
    } catch (err) {
      showToast(`פתיחת החדר נכשלה: ${err.message || 'שגיאת רשת'}`, 'error', 4000);
    } finally {
      btn.disabled = false;
      btn.textContent = 'פתיחת חדר חי';
    }
  }

  async function joinLiveRoomFromUrl(roomId) {
    switchView('daily');
    discussion.boardStatus = 'loading';
    renderDailyView();
    try {
      const response = await fetch(`${ROOMS_API}/rooms/${encodeURIComponent(roomId)}`, { cache: 'no-store' });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        throw new Error(data.error || 'החדר לא נמצא או שפג תוקפו.');
      }
      loadDiscussionBoard({
        title: data.title,
        source: data.source,
        date: data.date || getJerusalemDateKey(),
        words: data.words,
        players: Array.isArray(data.players) ? data.players.map((p) => p.name) : undefined,
        marks: data.marks,
        groups: data.groups,
        groupNames: data.groupNames,
        preferSaved: false,
        updateUrlHash: false
      });
      live.players = Array.isArray(data.players) ? data.players : [];
      connectLiveRoom(roomId);
    } catch (err) {
      showLiveAlert(err.message || 'לא הצלחנו להצטרף לחדר. אפשר להמשיך במצב מקומי עם הלוח היומי.');
      initDailyFromJson();
    }
  }

  function leaveLiveRoom({ reloadDaily = false } = {}) {
    live.intentionalClose = true;
    clearTimeout(live.reconnectTimer);
    clearInterval(live.pingTimer);
    if (live.ws) {
      try { live.ws.close(); } catch { /* ignore */ }
      live.ws = null;
    }
    live.roomId = null;
    live.playerIndex = null;
    live.players = [];
    live.status = 'idle';
    showLiveAlert('');
    if (history.replaceState) {
      history.replaceState(null, '', window.location.pathname);
    }
    if (reloadDaily) {
      initDailyFromJson();
    } else {
      renderDailyView();
    }
  }


  function renderDiscussionSummaryModal() {
    const body = $('discuss-summary-body');
    body.innerHTML = '';

    const counts = getPlayerMarkCounts();
    const statsRow = document.createElement('div');
    statsRow.className = 'summary-stats-row';

    const timePill = document.createElement('span');
    timePill.className = 'summary-stat-pill';
    timePill.textContent = `⏱ זמן סשן: ${formatDuration(discussion.elapsedSeconds)}`;
    statsRow.appendChild(timePill);

    PLAYER_COLORS.forEach((pc, idx) => {
      if (counts[idx] === 0 && normalizeText(discussion.players[idx]) === pc.defaultPlayer) return;
      const pill = document.createElement('span');
      pill.className = 'summary-stat-pill';
      pill.style.borderColor = pc.hex;
      const name = normalizeText(discussion.players[idx]) || pc.defaultPlayer;
      pill.textContent = `${name}: ${counts[idx]} סימונים`;
      statsRow.appendChild(pill);
    });
    body.appendChild(statsRow);

    const assigned = new Set();
    GROUP_PALETTE.forEach((gp, gIdx) => {
      const groupWords = [];
      discussion.words.forEach((word, wIdx) => {
        if (discussion.groups[wIdx] === gIdx) {
          groupWords.push(word);
          assigned.add(wIdx);
        }
      });

      const card = document.createElement('div');
      card.className = `summary-group-card ${gp.cssClass}`;
      const titleEl = document.createElement('div');
      titleEl.className = 'summary-group-title';
      const customName = normalizeText(discussion.groupNames[gIdx]);
      titleEl.textContent = `${gp.emoji} ${customName || `קבוצה ${gp.name}`} (${groupWords.length}/4)`;

      const wordsEl = document.createElement('div');
      wordsEl.className = 'summary-group-words';
      wordsEl.textContent = groupWords.length > 0 ? groupWords.join(' • ') : 'טרם שויכו מילים לקבוצה זו';

      card.append(titleEl, wordsEl);
      body.appendChild(card);
    });

    const unassigned = discussion.words.filter((_, idx) => !assigned.has(idx));
    if (unassigned.length > 0) {
      const box = document.createElement('div');
      box.className = 'summary-unassigned';
      box.textContent = `מילים שטרם שויכו לקבוצה (${unassigned.length}): ${unassigned.join(' • ')}`;
      body.appendChild(box);
    }
  }

  /* ------------------ Practice Play Engine (Secondary Tab) ------------------ */

  function getBoardWords(board) {
    return board.groups.flatMap((g) => g.words);
  }

  function getWordLevelMap(board) {
    const map = new Map();
    for (const grp of board.groups) {
      for (const w of grp.words) {
        map.set(w, grp.level);
      }
    }
    return map;
  }

  function getUnsolvedGroups() {
    return game.board.groups.filter((g) => !game.solvedLevels.includes(g.level));
  }

  function getRemainingWords() {
    const solvedSet = new Set(
      game.board.groups
        .filter((g) => game.solvedLevels.includes(g.level))
        .flatMap((g) => g.words)
    );
    return game.tileOrder.filter((w) => !solvedSet.has(w));
  }

  function saveDailyProgressIfApplicable() {
    if (game.mode !== 'daily') return;
    safeWriteStorage(STORAGE_KEYS.dailyPractice, {
      dateKey: game.dateKey,
      boardId: game.board.id,
      tileOrder: game.tileOrder,
      solvedLevels: game.solvedLevels,
      guessHistory: game.guessHistory,
      mistakes: game.mistakes,
      hintsUsed: game.hintsUsed,
      hintedWords: game.hintedWords,
      elapsedSeconds: game.elapsedSeconds,
      status: game.status,
      statsRecorded: game.statsRecorded
    });
  }

  function loadBoard(board, mode, savedDaily = null) {
    game.mode = mode;
    game.board = board;
    game.dateKey = getTodayDateKey();
    game.selectedWords = [];
    practiceInitialized = true;

    if (savedDaily && savedDaily.dateKey === game.dateKey && savedDaily.boardId === board.id) {
      game.tileOrder = Array.isArray(savedDaily.tileOrder) && savedDaily.tileOrder.length === 16
        ? savedDaily.tileOrder
        : shuffleArray(getBoardWords(board));
      game.solvedLevels = Array.isArray(savedDaily.solvedLevels) ? savedDaily.solvedLevels : [];
      game.guessHistory = Array.isArray(savedDaily.guessHistory) ? savedDaily.guessHistory : [];
      game.mistakes = Number(savedDaily.mistakes) || 0;
      game.hintsUsed = Number(savedDaily.hintsUsed) || 0;
      game.hintedWords = Array.isArray(savedDaily.hintedWords) ? savedDaily.hintedWords : [];
      game.elapsedSeconds = Number(savedDaily.elapsedSeconds) || 0;
      game.status = savedDaily.status || 'playing';
      game.statsRecorded = Boolean(savedDaily.statsRecorded);
    } else {
      game.tileOrder = shuffleArray(getBoardWords(board));
      game.solvedLevels = [];
      game.guessHistory = [];
      game.mistakes = 0;
      game.hintsUsed = 0;
      game.hintedWords = [];
      game.elapsedSeconds = 0;
      game.status = 'playing';
      game.statsRecorded = false;
    }

    setStatusBanner('');
    $('share-fallback').hidden = true;
    saveDailyProgressIfApplicable();
    renderPlayView();
    syncTimerLoops();
  }

  function startDailyPracticeBoard(clearHash = true) {
    const todayKey = getTodayDateKey();
    const idx = getDailyBoardIndex(todayKey, CURATED_BOARDS.length);
    const dailyBoard = CURATED_BOARDS[idx];
    const saved = safeReadStorage(STORAGE_KEYS.dailyPractice, null);
    if (clearHash) clearLocationHashIfNeeded();
    loadBoard(dailyBoard, 'daily', saved);
  }

  function startRandomBoard() {
    const candidates = CURATED_BOARDS.filter((b) => b.id !== game.board.id);
    const chosen = candidates[Math.floor(Math.random() * candidates.length)] || CURATED_BOARDS[0];
    clearLocationHashIfNeeded();
    loadBoard(chosen, 'random');
  }

  function getCurrentScore() {
    return calculateScore({
      solvedCount: game.solvedLevels.length,
      mistakes: game.mistakes,
      hintsUsed: game.hintsUsed,
      elapsedSeconds: game.elapsedSeconds,
      won: game.status === 'won'
    });
  }

  function getSourceLabel() {
    if (game.mode === 'daily') return `תרגול יומי ${game.dateKey}`;
    if (game.mode === 'custom') return 'לוח מותאם אישית';
    if (game.mode === 'random') return 'לוח אקראי';
    return 'לוח מהארכיון';
  }

  function recordOutcome(won) {
    if (game.statsRecorded) return;
    game.statsRecorded = true;
    stats.gamesPlayed += 1;

    if (won) {
      stats.gamesWon += 1;
      const bucket = Math.min(3, Math.max(0, game.mistakes));
      stats.mistakeHistogram[bucket] += 1;

      if (stats.bestTimeSeconds === null || game.elapsedSeconds < stats.bestTimeSeconds) {
        stats.bestTimeSeconds = game.elapsedSeconds;
      }

      if (game.mode === 'daily') {
        const today = getTodayDateKey();
        if (stats.lastWonDate !== today) {
          const yesterdayDate = new Date();
          yesterdayDate.setDate(yesterdayDate.getDate() - 1);
          const yesterdayKey = getTodayDateKey(yesterdayDate);
          stats.currentStreak = stats.lastWonDate === yesterdayKey ? stats.currentStreak + 1 : 1;
          stats.lastWonDate = today;
        }
      } else {
        stats.currentStreak += 1;
      }
      stats.bestStreak = Math.max(stats.bestStreak, stats.currentStreak);

      if (!game.board.isCustom) {
        solvedBoardIds.add(game.board.id);
        safeWriteStorage(STORAGE_KEYS.solvedBoards, [...solvedBoardIds]);
      }
    } else {
      stats.mistakeHistogram[4] += 1;
      stats.currentStreak = 0;
    }

    safeWriteStorage(STORAGE_KEYS.stats, stats);
    saveDailyProgressIfApplicable();
  }

  function handleTileToggle(word) {
    if (game.status !== 'playing') return;
    const idx = game.selectedWords.indexOf(word);
    if (idx !== -1) {
      game.selectedWords.splice(idx, 1);
    } else {
      if (game.selectedWords.length >= 4) {
        showToast('אפשר לבחור עד 4 מילים בלבד.', 'warn', 1800);
        return;
      }
      game.selectedWords.push(word);
    }
    renderPlayGrid();
    renderPlayControls();
  }

  function handleSubmitGuess() {
    if (game.status !== 'playing' || game.selectedWords.length !== 4) return;

    const sortedSelected = [...game.selectedWords].sort();
    const isDuplicate = game.guessHistory.some((entry) => {
      const sortedPrev = [...entry.words].sort();
      return sortedPrev.every((w, idx) => w === sortedSelected[idx]);
    });

    if (isDuplicate) {
      showToast('כבר ניסית את הצירוף הזה!', 'warn');
      return;
    }

    const levelMap = getWordLevelMap(game.board);
    game.guessHistory.push({
      words: [...game.selectedWords],
      levels: game.selectedWords.map((w) => levelMap.get(w) || 1)
    });

    const result = evaluateGuess(game.selectedWords, getUnsolvedGroups());

    if (result.status === 'match') {
      const matched = result.matchedGroup;
      game.solvedLevels.push(matched.level);
      game.selectedWords = [];
      game.hintedWords = game.hintedWords.filter((w) => !matched.words.includes(w));

      if (game.solvedLevels.length === 4) {
        game.status = 'won';
        recordOutcome(true);
        setStatusBanner(`פתרת את כל הלוח ב-${formatDuration(game.elapsedSeconds)}!`, 'success');
        showToast('כל הכבוד! הלוח נפתר במלואו!', 'success');
      } else {
        setStatusBanner(`נכון! "${matched.name}"`, 'success');
      }

      saveDailyProgressIfApplicable();
      renderPlayView();
      syncTimerLoops();
      return;
    }

    game.mistakes += 1;

    if (game.mistakes >= MAX_MISTAKES) {
      game.status = 'lost';
      game.selectedWords = [];
      for (const grp of game.board.groups) {
        if (!game.solvedLevels.includes(grp.level)) {
          game.solvedLevels.push(grp.level);
        }
      }
      recordOutcome(false);
      setStatusBanner('נגמרו הניסיונות — הנה הפתרון המלא של הלוח.', 'error');
      showToast('נגמרו הניסיונות! הקבוצות נחשפו.', 'error');
      saveDailyProgressIfApplicable();
      renderPlayView();
      syncTimerLoops();
      return;
    }

    if (result.status === 'one_away') {
      setStatusBanner('קרוב מאוד! חסרה רק מילה אחת (3 מתוך 4).', 'warn');
      showToast('קרוב מאוד! 3 מתוך 4 שייכות לאותה קבוצה.', 'warn');
    } else {
      setStatusBanner('לא הפעם — נסו זווית חשיבה אחרת.', 'error');
    }

    saveDailyProgressIfApplicable();
    renderPlayView({ shakeSelected: true });
  }

  function handleHint() {
    if (game.status !== 'playing') return;
    if (game.hintsUsed >= MAX_HINTS) {
      showToast('נוצלו כל הרמזים ללוח זה.', 'warn');
      return;
    }

    const unsolved = getUnsolvedGroups().sort((a, b) => a.level - b.level);
    if (unsolved.length === 0) return;

    const targetGroup =
      unsolved.find((grp) => grp.words.filter((w) => game.hintedWords.includes(w)).length < 2) ||
      unsolved[0];

    const availableWords = targetGroup.words.filter((w) => !game.hintedWords.includes(w));
    const needed = Math.min(2 - targetGroup.words.filter((w) => game.hintedWords.includes(w)).length, availableWords.length);
    const chosen = shuffleArray(availableWords).slice(0, Math.max(1, needed));

    game.hintedWords.push(...chosen);
    game.hintsUsed += 1;

    setStatusBanner(`רמז: המילים המסומנות ב-💡 שייכות יחד לקבוצה אחת.`, 'info');
    showToast('סומנו מילים השייכות לאותה קבוצה 💡', 'default');
    saveDailyProgressIfApplicable();
    renderPlayView();
  }

  function handleShuffle() {
    if (game.status !== 'playing') return;
    const solvedSet = new Set(
      game.board.groups
        .filter((g) => game.solvedLevels.includes(g.level))
        .flatMap((g) => g.words)
    );
    const remaining = shuffleArray(game.tileOrder.filter((w) => !solvedSet.has(w)));
    const solvedWords = game.tileOrder.filter((w) => solvedSet.has(w));
    game.tileOrder = [...solvedWords, ...remaining];
    saveDailyProgressIfApplicable();
    renderPlayGrid();
  }

  function handleDeselectAll() {
    if (game.selectedWords.length === 0) return;
    game.selectedWords = [];
    renderPlayGrid();
    renderPlayControls();
  }

  function handleRestart() {
    const keepStatsRecorded = game.statsRecorded;
    loadBoard(game.board, game.mode);
    if (keepStatsRecorded && game.mode === 'daily') {
      game.statsRecorded = true;
      saveDailyProgressIfApplicable();
    }
    showToast('הלוח אותחל מחדש.');
  }

  function renderPlayView(options = {}) {
    $('btn-mode-daily').classList.toggle('is-active', game.mode === 'daily');
    $('btn-mode-random').classList.toggle('is-active', game.mode === 'random');
    $('btn-mode-archive').classList.toggle('is-active', game.mode === 'archive');

    $('board-source-badge').textContent = getSourceLabel();
    $('play-board-title').textContent = game.board.title;
    $('archive-count').textContent = String(CURATED_BOARDS.length);

    const dots = $('mistakes-dots').querySelectorAll('.m-dot');
    const remainingMistakes = Math.max(0, MAX_MISTAKES - game.mistakes);
    $('mistakes-dots').setAttribute('aria-label', `${remainingMistakes} ניסיונות שנותרו`);
    dots.forEach((dot, idx) => {
      dot.classList.toggle('is-used', idx >= remainingMistakes);
    });

    $('hud-timer').textContent = formatDuration(game.elapsedSeconds);
    $('hud-score').textContent = String(getCurrentScore());

    renderSolvedGroups();
    renderPlayGrid(options);
    renderPlayControls();
    renderResultCard();
  }

  function renderSolvedGroups() {
    const container = $('solved-groups');
    container.innerHTML = '';
    for (const level of game.solvedLevels) {
      const grp = game.board.groups.find((g) => g.level === level);
      if (!grp) continue;
      const meta = DIFFICULTY_META[grp.level];
      const row = document.createElement('div');
      row.className = `solved-row ${meta.cssClass}`;

      const head = document.createElement('div');
      head.className = 'solved-row-head';

      const pill = document.createElement('span');
      pill.className = 'solved-diff-pill';
      pill.textContent = `רמה ${meta.level} • ${meta.label}`;

      const cat = document.createElement('span');
      cat.className = 'solved-category';
      cat.textContent = grp.name;

      head.append(pill, cat);

      const words = document.createElement('div');
      words.className = 'solved-words';
      words.textContent = grp.words.join(' • ');

      row.append(head, words);
      container.appendChild(row);
    }
  }

  function renderPlayGrid(options = {}) {
    const grid = $('play-grid');
    grid.innerHTML = '';
    const remaining = getRemainingWords();
    grid.hidden = remaining.length === 0;

    remaining.forEach((word, index) => {
      const isSelected = game.selectedWords.includes(word);
      const isHinted = game.hintedWords.includes(word);

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'word-tile';
      btn.dataset.index = String(index);
      btn.setAttribute('aria-pressed', String(isSelected));
      btn.disabled = game.status !== 'playing';

      if (isHinted) {
        btn.classList.add('is-hinted');
        const tag = document.createElement('span');
        tag.className = 'hint-tag';
        tag.setAttribute('aria-hidden', 'true');
        tag.textContent = '💡';
        btn.appendChild(tag);
      }

      if (options.shakeSelected && isSelected) {
        btn.classList.add('is-shaking');
      }

      const span = document.createElement('span');
      span.textContent = word;
      btn.appendChild(span);

      btn.addEventListener('click', () => handleTileToggle(word));
      grid.appendChild(btn);
    });
  }

  function renderPlayControls() {
    const isPlaying = game.status === 'playing';
    const selCount = game.selectedWords.length;
    $('selected-count').textContent = String(selCount);
    $('btn-submit').disabled = !isPlaying || selCount !== 4;
    $('btn-deselect').disabled = !isPlaying || selCount === 0;
    $('btn-shuffle').disabled = !isPlaying;

    const hintsLeft = Math.max(0, MAX_HINTS - game.hintsUsed);
    $('hints-left').textContent = String(hintsLeft);
    $('btn-hint').disabled = !isPlaying || hintsLeft === 0;
  }

  function renderResultCard() {
    const card = $('result-card');
    if (game.status === 'playing') {
      card.hidden = true;
      return;
    }

    card.hidden = false;
    const won = game.status === 'won';
    $('result-title').textContent = won ? 'כל הכבוד! פיצחת את הלוח!' : 'לא נורא — בפעם הבאה!';
    $('result-subtitle').textContent = `${game.board.title} • זמן: ${formatDuration(game.elapsedSeconds)} • טעויות: ${game.mistakes}/${MAX_MISTAKES}`;
    $('result-score').textContent = String(getCurrentScore());

    const emojiGrid = $('result-emoji-grid');
    emojiGrid.innerHTML = '';
    for (const entry of game.guessHistory) {
      const line = document.createElement('div');
      line.textContent = entry.levels.map((lvl) => DIFFICULTY_META[lvl]?.emoji || '⬜').join('');
      emojiGrid.appendChild(line);
    }
  }

  /* ------------------ Archive & Stats Modals ------------------ */

  function renderArchiveModal() {
    const list = $('archive-list');
    list.innerHTML = '';
    const dailyIdx = getDailyBoardIndex(getTodayDateKey(), CURATED_BOARDS.length);

    CURATED_BOARDS.forEach((board, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'archive-item';
      if (board.id === game.board.id) {
        btn.classList.add('is-current');
      }

      const info = document.createElement('div');
      const title = document.createElement('span');
      title.className = 'archive-item-title';
      title.textContent = `${idx + 1}. ${board.title}`;

      const sub = document.createElement('span');
      sub.className = 'archive-item-sub';
      sub.textContent = idx === dailyIdx ? 'תרגול יומי מומלץ' : board.groups.map((g) => g.name.split(' ')[0]).join(' • ');
      info.append(title, sub);

      const status = document.createElement('span');
      const isSolved = solvedBoardIds.has(board.id);
      status.className = `archive-status ${isSolved ? 'is-solved' : ''}`;
      status.textContent = isSolved ? '✓ נפתר' : 'לפתירה';

      btn.append(info, status);
      btn.addEventListener('click', () => {
        closeModal('modal-archive');
        loadBoard(board, idx === dailyIdx ? 'daily' : 'archive', idx === dailyIdx ? safeReadStorage(STORAGE_KEYS.dailyPractice, null) : null);
      });
      list.appendChild(btn);
    });
  }

  function renderStatsModal() {
    const grid = $('stats-grid');
    const winPct = stats.gamesPlayed > 0 ? Math.round((stats.gamesWon / stats.gamesPlayed) * 100) : 0;
    const bestTimeText = stats.bestTimeSeconds !== null ? formatDuration(stats.bestTimeSeconds) : '--:--';

    const items = [
      { label: 'משחקי אימון', value: String(stats.gamesPlayed) },
      { label: 'אחוז ניצחון', value: `${winPct}%` },
      { label: 'רצף נוכחי', value: String(stats.currentStreak) },
      { label: 'שיא רצף', value: String(stats.bestStreak) },
      { label: 'זמן שיא', value: bestTimeText },
      { label: 'לוחות שנפתרו', value: `${solvedBoardIds.size}/${CURATED_BOARDS.length}` }
    ];

    grid.innerHTML = '';
    for (const item of items) {
      const box = document.createElement('div');
      box.className = 'stat-box';
      const num = document.createElement('span');
      num.className = 'stat-num tabular';
      num.textContent = item.value;
      const lbl = document.createElement('span');
      lbl.className = 'stat-label';
      lbl.textContent = item.label;
      box.append(num, lbl);
      grid.appendChild(box);
    }

    const dist = $('stats-distribution');
    const maxVal = Math.max(1, ...stats.mistakeHistogram);
    dist.innerHTML = '<h3 class="dist-title">התפלגות תוצאות אימון</h3>';
    const labels = ['0 טעויות', 'טעות 1', '2 טעויות', '3 טעויות', 'הפסד'];
    stats.mistakeHistogram.forEach((count, idx) => {
      const row = document.createElement('div');
      row.className = 'dist-row';
      const lbl = document.createElement('span');
      lbl.textContent = labels[idx];
      const barWrap = document.createElement('div');
      barWrap.className = 'dist-bar-wrap';
      const bar = document.createElement('div');
      bar.className = 'dist-bar';
      bar.style.width = `${Math.max(4, Math.round((count / maxVal) * 100))}%`;
      barWrap.appendChild(bar);
      const val = document.createElement('span');
      val.className = 'tabular';
      val.textContent = String(count);
      row.append(lbl, barWrap, val);
      dist.appendChild(row);
    });
  }

  /* ------------------ Creator View (Secondary Tab) ------------------ */

  function buildCreatorFormUI() {
    const container = $('creator-groups');
    container.innerHTML = '';

    for (let gIdx = 0; gIdx < 4; gIdx++) {
      const level = gIdx + 1;
      const meta = DIFFICULTY_META[level];
      const card = document.createElement('div');
      card.className = `creator-group-card ${meta.cssClass}`;

      const head = document.createElement('div');
      head.className = 'creator-group-head';
      const label = document.createElement('label');
      label.className = 'field-label';
      label.htmlFor = `creator-cat-${level}`;
      label.textContent = `קטגוריה ${level}`;
      const badge = document.createElement('span');
      badge.className = `diff-tag ${meta.cssClass}`;
      badge.textContent = `רמה ${meta.level} • ${meta.label}`;
      head.append(label, badge);

      const catInput = document.createElement('input');
      catInput.type = 'text';
      catInput.id = `creator-cat-${level}`;
      catInput.className = 'text-input';
      catInput.placeholder = `שם הקטגוריה (למשל: ${['צבעים', 'מדינות', 'צירופי מילים', 'משמעות כפולה'][gIdx]})`;
      catInput.maxLength = 50;
      catInput.addEventListener('input', updateCreatorValidation);

      const wordsGrid = document.createElement('div');
      wordsGrid.className = 'creator-words-grid';
      for (let wIdx = 0; wIdx < 4; wIdx++) {
        const wInput = document.createElement('input');
        wInput.type = 'text';
        wInput.id = `creator-word-${level}-${wIdx}`;
        wInput.className = 'text-input';
        wInput.placeholder = `מילה ${wIdx + 1}`;
        wInput.maxLength = 30;
        wInput.setAttribute('aria-label', `קטגוריה ${level} מילה ${wIdx + 1}`);
        wInput.addEventListener('input', updateCreatorValidation);
        wordsGrid.appendChild(wInput);
      }

      card.append(head, catInput, wordsGrid);
      container.appendChild(card);
    }
  }

  function readCreatorForm() {
    const groups = [];
    for (let level = 1; level <= 4; level++) {
      const words = [];
      for (let wIdx = 0; wIdx < 4; wIdx++) {
        words.push($(`creator-word-${level}-${wIdx}`).value);
      }
      groups.push({
        level,
        name: $(`creator-cat-${level}`).value,
        words
      });
    }
    return {
      title: $('creator-title').value,
      groups
    };
  }

  function updateCreatorValidation() {
    const board = readCreatorForm();
    const check = validateBoard(board);
    const box = $('creator-validation');
    if (check.ok) {
      box.textContent = '✓ הלוח תקין ומוכן למשחק ולשיתוף (16 מילים ייחודיות).';
      box.className = 'validation-box is-ok';
    } else {
      box.textContent = check.error;
      box.className = 'validation-box is-error';
    }
    return check;
  }

  function fillCreatorSample() {
    const sample = {
      title: 'קפה ומאפה של בוקר',
      groups: [
        { level: 1, name: 'מאפים מתוקים', words: ['קרואסון', 'רוגעלך', 'דניש', 'מאפין'] },
        { level: 2, name: 'סוגי תה וחליטות', words: ['נענע', 'קמומיל', 'ארל גריי', 'יסמין'] },
        { level: 3, name: 'כלים על השולחן', words: ['ספל', 'כפית', 'מפית', 'קנקן'] },
        { level: 4, name: 'באים לפני המילה "בוקר"', words: ['אור', 'שעת', 'משמרת', 'תוכנית'] }
      ]
    };
    $('creator-title').value = sample.title;
    sample.groups.forEach((grp) => {
      $(`creator-cat-${grp.level}`).value = grp.name;
      grp.words.forEach((word, idx) => {
        $(`creator-word-${grp.level}-${idx}`).value = word;
      });
    });
    updateCreatorValidation();
  }

  function clearCreatorForm() {
    $('creator-title').value = '';
    for (let level = 1; level <= 4; level++) {
      $(`creator-cat-${level}`).value = '';
      for (let wIdx = 0; wIdx < 4; wIdx++) {
        $(`creator-word-${level}-${wIdx}`).value = '';
      }
    }
    $('creator-link-box').hidden = true;
    $('creator-validation').textContent = '';
    $('creator-validation').className = 'validation-box';
  }

  /* ------------------ URL Hash Routing ------------------ */

  function handleUrlHash() {
    const hash = window.location.hash || '';
    if (hash.startsWith('#board=')) {
      const decodedBoard = decodeCustomBoardHash(hash);
      if (decodedBoard) {
        // Old custom-board links open as a thinking board only:
        // shuffled words, no groups, names, hints or answer checking.
        loadDiscussionBoard({
          title: decodedBoard.title,
          source: 'קישור לוח',
          date: currentVisitorDateKey(),
          words: shuffleArray(getBoardWords(decodedBoard)),
          preferSaved: true,
          updateUrlHash: false
        });
        switchView('daily');
        showToast(`נטען לוח: "${decodedBoard.title}"`, 'success');
      } else {
        showToast('הקישור ללוח המותאם אינו תקין או שבור.', 'error', 3500);
        switchView('daily');
        initDailyFromJson();
      }
      return true;
    }

    if (hash.startsWith('#discuss=')) {
      const decodedDiscuss = decodeDiscussionHash(hash);
      if (decodedDiscuss) {
        const saved = hydrateSavedDiscussionForWords(decodedDiscuss.words);
        const shouldPreferSaved = Boolean(saved && saved.lastSyncedHash === hash);
        loadDiscussionBoard({
          title: decodedDiscuss.title,
          source: decodedDiscuss.source,
          date: decodedDiscuss.date || getJerusalemDateKey(),
          words: decodedDiscuss.words,
          players: decodedDiscuss.players,
          marks: decodedDiscuss.marks,
          groups: decodedDiscuss.groups,
          groupNames: decodedDiscuss.groupNames,
          preferSaved: shouldPreferSaved,
          updateUrlHash: false
        });
        switchView('daily');
        showToast(`נטען לוח דיון: "${decodedDiscuss.title}"`, 'success');
      } else {
        showToast('קישור לוח הדיון אינו תקין.', 'error', 3500);
        switchView('daily');
        initDailyFromJson();
      }
      return true;
    }

    return false;
  }

  /* ------------------ Event Wiring ------------------ */

  function shareDiscussionUrl() {
    try {
      const hash = buildCurrentDiscussionHash();
      if (history.replaceState) {
        history.replaceState(null, '', `${window.location.pathname}${window.location.search}${hash}`);
      } else {
        window.location.hash = hash;
      }
      const origin = window.location.origin && window.location.origin !== 'null' ? window.location.origin : '';
      const url = `${origin}${window.location.pathname}${window.location.search}${hash}`;
      $('discuss-link-box').hidden = false;
      $('discuss-copy-box-label').textContent = 'קישור ישיר ללוח הדיון (כולל המילים, המשתתפים, הסימונים והקבוצות):';
      $('discuss-share-url').value = url;
      persistDiscussionState({ syncUrlIfDiscussHash: false });
      copyTextWithFallback(url, 'discuss-link-box', 'discuss-share-url').then((copied) => {
        showToast(copied ? 'קישור לוח הדיון הועתק!' : 'הקישור מוכן להעתקה למטה.', copied ? 'success' : 'warn');
      });
    } catch (err) {
      showToast(err.message || 'שגיאה ביצירת קישור השיתוף.', 'error');
    }
  }

  function attachGridArrowNavigation(gridId) {
    const grid = $(gridId);
    if (!grid) return;
    grid.addEventListener('keydown', (e) => {
      const tiles = [...grid.querySelectorAll('.word-tile')];
      const currentIndex = tiles.indexOf(document.activeElement);
      if (currentIndex === -1) return;

      let nextIndex = null;
      if (e.key === 'ArrowRight') nextIndex = currentIndex - 1;
      else if (e.key === 'ArrowLeft') nextIndex = currentIndex + 1;
      else if (e.key === 'ArrowDown') nextIndex = currentIndex + 4;
      else if (e.key === 'ArrowUp') nextIndex = currentIndex - 4;
      else if (e.key === 'Escape' && gridId === 'play-grid') {
        handleDeselectAll();
        return;
      }

      if (nextIndex !== null && nextIndex >= 0 && nextIndex < tiles.length) {
        e.preventDefault();
        tiles[nextIndex].focus();
      }
    });
  }

  function wireEvents() {
    // Nav tabs
    $('nav-daily')?.addEventListener('click', () => switchView('daily'));
    $('nav-play')?.addEventListener('click', () => switchView('play'));
    $('nav-creator')?.addEventListener('click', () => switchView('creator'));

    // Header actions
    $('btn-theme').addEventListener('click', () => {
      applyTheme(currentTheme === 'dark' ? 'light' : 'dark');
    });

    $('btn-stats')?.addEventListener('click', () => {
      renderStatsModal();
      openModal('modal-stats');
    });

    $('btn-help').addEventListener('click', () => {
      openModal('modal-help');
    });

    $('btn-reset-stats').addEventListener('click', () => {
      stats = createDefaultStats();
      solvedBoardIds = new Set();
      safeWriteStorage(STORAGE_KEYS.stats, stats);
      safeWriteStorage(STORAGE_KEYS.solvedBoards, []);
      renderStatsModal();
      showToast('הסטטיסטיקה אופסה.');
    });

    // Modal close buttons & backdrop click
    document.querySelectorAll('[data-close-modal]').forEach((btn) => {
      btn.addEventListener('click', () => closeModal(btn.dataset.closeModal));
    });
    document.querySelectorAll('dialog.modal').forEach((dialog) => {
      dialog.addEventListener('click', (e) => {
        if (e.target === dialog) {
          closeModal(dialog.id);
        }
      });
    });

    // Daily header & 3-way import events
    $('btn-open-live-room').addEventListener('click', openLiveRoom);
    $('btn-leave-live-room').addEventListener('click', () => leaveLiveRoom({ reloadDaily: true }));
    $('btn-live-reconnect').addEventListener('click', () => {
      if (live.roomId) connectLiveRoom(live.roomId);
    });
    $('btn-live-copy-invite').addEventListener('click', async () => {
      const copied = await copyTextWithFallback($('live-invite-url').value, null, null);
      showToast(copied ? 'קישור ההזמנה הועתק!' : 'בחרו את הקישור והעתיקו ידנית.', copied ? 'success' : 'warn');
    });
    $('btn-live-alert-local').addEventListener('click', () => leaveLiveRoom({ reloadDaily: true }));

    $('btn-toggle-import').addEventListener('click', () => {
      discussion.importOpen = !discussion.importOpen;
      renderDailyView();
    });

    $('btn-daily-share').addEventListener('click', shareDiscussionUrl);

    $('import-tab-paste').addEventListener('click', () => setImportMode('paste'));
    $('import-tab-screenshot').addEventListener('click', () => setImportMode('screenshot'));
    $('import-tab-manual').addEventListener('click', () => setImportMode('manual'));

    $('import-paste-input').addEventListener('input', updatePasteImportValidation);
    $('btn-import-paste-clear').addEventListener('click', () => {
      $('import-paste-input').value = '';
      updatePasteImportValidation();
    });
    $('btn-import-paste-submit').addEventListener('click', () => {
      const parsed = updatePasteImportValidation();
      if (!parsed.ok) {
        showToast(parsed.error, 'error');
        return;
      }
      activateImportedBoard(parsed.words, 'ייבוא בהדבקה');
    });

    // Screenshot upload + local transcription
    $('import-screenshot-file').addEventListener('change', (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      if (screenshotObjectUrl) {
        URL.revokeObjectURL(screenshotObjectUrl);
      }
      screenshotObjectUrl = URL.createObjectURL(file);
      $('screenshot-preview-img').src = screenshotObjectUrl;
      $('screenshot-preview-wrap').hidden = false;
      $('screenshot-empty-hint').hidden = true;
      $('btn-screenshot-toggle-grid').hidden = false;
      $('btn-screenshot-clear').hidden = false;
      $('btn-screenshot-ocr').hidden = false;
      const ocrImg = $('screenshot-preview-img');
      const startOcr = () => runScreenshotOcr();
      if (ocrImg.complete && ocrImg.naturalWidth) startOcr();
      else ocrImg.addEventListener('load', startOcr, { once: true });
      screenshotGridVisible = true;
      $('screenshot-grid-overlay').classList.remove('is-hidden');
      $('btn-screenshot-toggle-grid').textContent = 'הסתר רשת עזר';
    });

    $('btn-screenshot-toggle-grid').addEventListener('click', () => {
      screenshotGridVisible = !screenshotGridVisible;
      $('screenshot-grid-overlay').classList.toggle('is-hidden', !screenshotGridVisible);
      $('btn-screenshot-toggle-grid').textContent = screenshotGridVisible ? 'הסתר רשת עזר' : 'הצג רשת עזר';
    });

    $('btn-screenshot-clear').addEventListener('click', () => {
      if (screenshotObjectUrl) {
        URL.revokeObjectURL(screenshotObjectUrl);
        screenshotObjectUrl = null;
      }
      $('import-screenshot-file').value = '';
      $('screenshot-preview-img').removeAttribute('src');
      $('screenshot-preview-wrap').hidden = true;
      $('screenshot-empty-hint').hidden = false;
      $('btn-screenshot-toggle-grid').hidden = true;
      $('btn-screenshot-clear').hidden = true;
      $('btn-screenshot-ocr').hidden = true;
      $('screenshot-ocr-status').hidden = true;
      $('ocr-crop-controls').hidden = true;
    });

    $('btn-screenshot-ocr').addEventListener('click', runScreenshotOcr);

    $('btn-import-screenshot-submit').addEventListener('click', () => {
      const check = updateGridImportValidation('screenshot-word', 'import-screenshot-status', 'btn-import-screenshot-submit');
      if (!check.ok) {
        showToast(check.error, 'error');
        return;
      }
      activateImportedBoard(check.normalized, 'תמלול מצילום מסך');
    });

    // Manual 4x4 grid import
    $('btn-import-manual-clear').addEventListener('click', () => {
      for (let i = 0; i < 16; i++) {
        const el = $(`manual-word-${i}`);
        if (el) el.value = '';
      }
      updateGridImportValidation('manual-word', 'import-manual-status', 'btn-import-manual-submit');
    });

    $('btn-import-manual-submit').addEventListener('click', () => {
      const check = updateGridImportValidation('manual-word', 'import-manual-status', 'btn-import-manual-submit');
      if (!check.ok) {
        showToast(check.error, 'error');
        return;
      }
      activateImportedBoard(check.normalized, 'הזנה ידנית');
    });

    // Discussion workspace events
    $('btn-discuss-timer-toggle').addEventListener('click', () => {
      discussion.timerRunning = !discussion.timerRunning;
      syncTimerLoops();
      renderDiscussionWorkspace();
    });

    $('btn-discuss-timer-reset').addEventListener('click', () => {
      discussion.elapsedSeconds = 0;
      persistDiscussionState({ syncUrlIfDiscussHash: false });
      $('discuss-timer').textContent = '00:00';
      showToast('טיימר הסשן אופס.');
    });

    $('btn-discuss-finish').addEventListener('click', () => {
      renderDiscussionSummaryModal();
      openModal('modal-discuss-summary');
    });

    $('btn-copy-summary-text').addEventListener('click', async () => {
      const text = buildDiscussionSummaryText({
        title: discussion.title,
        date: discussion.date,
        source: discussion.source,
        words: discussion.words,
        players: discussion.players,
        groups: discussion.groups,
        groupNames: discussion.groupNames,
        elapsedSeconds: discussion.elapsedSeconds
      });
      const copied = await copyTextWithFallback(text);
      showToast(copied ? 'הסיכום הועתק לשיתוף!' : 'לא ניתן להעתיק אוטומטית.', copied ? 'success' : 'warn');
    });

    $('btn-open-live-room-top')?.addEventListener('click', () => {
      $('btn-open-live-room')?.click();
    });

    $('btn-mode-player-marks').addEventListener('click', () => {
      discussion.paletteGroup = null;
      renderGroupPalette();
      renderDiscussionGrid();
    });

    $('group-name-input').addEventListener('input', (e) => {
      if (discussion.paletteGroup === null) return;
      const groupId = discussion.paletteGroup;
      discussion.groupNames[groupId] = e.target.value;
      persistDiscussionState();
      renderGroupPalette();
      renderDiscussionGrid();
      if (isLiveMode()) {
        clearTimeout(live.groupNameTimer);
        live.groupNameTimer = setTimeout(() => sendLive({ type: 'setGroupNameLegacy', groupId, name: e.target.value }), 450);
      }
    });

    $('btn-assign-active-marks')?.addEventListener('click', () => {
      if (discussion.paletteGroup === null) return;
      const targetGroup = discussion.paletteGroup;
      const markedIndices = [];
      discussion.marks.forEach((list, idx) => {
        if (list.includes(discussion.activePlayer)) markedIndices.push(idx);
      });
      if (markedIndices.length === 0) {
        showToast('השחקן הפעיל טרם סימן אריחים.', 'warn');
        return;
      }
      if (markedIndices.length > 4) {
        showToast(`השחקן הפעיל סימן ${markedIndices.length} אריחים — מותר לשייך עד 4 לקבוצה.`, 'warn');
        return;
      }
      if (!isLiveMode()) pushDiscussionUndo('שיוך מסומנות לקבוצה');
      for (let i = 0; i < 16; i++) {
        if (discussion.groups[i] === targetGroup && !markedIndices.includes(i)) {
          discussion.groups[i] = null;
          if (isLiveMode()) sendLive({ type: 'setGroupLegacy', tileIndex: i, groupId: null });
        }
      }
      for (const idx of markedIndices) {
        discussion.groups[idx] = targetGroup;
        if (isLiveMode()) sendLive({ type: 'setGroupLegacy', tileIndex: idx, groupId: targetGroup });
      }
      persistDiscussionState();
      renderDiscussionWorkspace();
      showToast(`שויכו ${markedIndices.length} מילים לקבוצת ${GROUP_PALETTE[targetGroup].name}.`, 'success');
    });

    $('btn-clear-active-group').addEventListener('click', () => {
      if (discussion.paletteGroup === null) return;
      const targetGroup = discussion.paletteGroup;
      if (!isLiveMode()) pushDiscussionUndo('ניקוי קבוצה');
      for (let i = 0; i < 16; i++) {
        if (discussion.groups[i] === targetGroup) {
          discussion.groups[i] = null;
          if (isLiveMode()) sendLive({ type: 'setGroupLegacy', tileIndex: i, groupId: null });
        }
      }
      discussion.groupNames[targetGroup] = '';
      if (isLiveMode()) sendLive({ type: 'setGroupNameLegacy', groupId: targetGroup, name: '' });
      persistDiscussionState();
      renderDiscussionWorkspace();
      showToast(`קבוצת ${GROUP_PALETTE[targetGroup].name} נוקתה.`);
    });

    $('btn-discuss-undo').addEventListener('click', () => {
      const prev = discussion.undoStack.pop();
      if (!prev) return;
      discussion.marks = prev.marks;
      discussion.groups = prev.groups;
      persistDiscussionState();
      renderDiscussionWorkspace();
      showToast(`בוטל: ${prev.label}`);
    });

    $('btn-discuss-clear-player').addEventListener('click', () => {
      if (isLiveMode()) {
        discussion.marks = discussion.marks.map((list) => list.filter((p) => p !== live.playerIndex));
        sendLive({ type: 'clearMyMarks' });
        renderDiscussionWorkspace();
        showToast('הסימונים שלך נוקו.');
        return;
      }
      pushDiscussionUndo('ניקוי סימוני שחקן');
      discussion.marks = discussion.marks.map((list) => list.filter((p) => p !== discussion.activePlayer));
      persistDiscussionState();
      renderDiscussionWorkspace();
      showToast('הסימונים שלך נוקו.');
    });

    $('btn-discuss-clear-all').addEventListener('click', () => {
      if (isLiveMode()) {
        discussion.marks = Array.from({ length: 16 }, () => []);
        discussion.groups = Array(16).fill(null);
        sendLive({ type: 'clearAll' });
        renderDiscussionWorkspace();
        showToast('כל הסימונים והקבוצות נוקו.');
        return;
      }
      pushDiscussionUndo('ניקוי כל הסימונים והקבוצות');
      discussion.marks = Array.from({ length: 16 }, () => []);
      discussion.groups = Array(16).fill(null);
      persistDiscussionState();
      renderDiscussionWorkspace();
      showToast('כל הסימונים והקבוצות נוקו.');
    });

    $('btn-discuss-shuffle').addEventListener('click', () => {
      if (isLiveMode()) {
        showToast('בחדר חי סדר המילים קבוע לכולם.', 'warn');
        return;
      }
      const paired = discussion.words.map((word, idx) => ({
        word,
        marks: discussion.marks[idx] || [],
        group: discussion.groups[idx] ?? null
      }));
      const shuffled = shuffleArray(paired);
      discussion.words = shuffled.map((item) => item.word);
      discussion.marks = shuffled.map((item) => item.marks);
      discussion.groups = shuffled.map((item) => item.group);
      persistDiscussionState();
      renderDiscussionGrid();
    });

    $('btn-discuss-share').addEventListener('click', shareDiscussionUrl);

    $('btn-discuss-copy-words').addEventListener('click', async () => {
      const rows = [];
      for (let r = 0; r < 16; r += 4) {
        rows.push(discussion.words.slice(r, r + 4).join(' | '));
      }
      const text = `${discussion.title}\n${rows.join('\n')}`;
      $('discuss-copy-box-label').textContent = 'מילות הלוח להעתקה:';
      const copied = await copyTextWithFallback(text, 'discuss-link-box', 'discuss-share-url');
      showToast(copied ? '16 מילות הלוח הועתקו כטקסט!' : 'המילים מוכנות להעתקה למטה.', copied ? 'success' : 'warn');
    });

    $('btn-discuss-copy-again').addEventListener('click', async () => {
      const copied = await copyTextWithFallback($('discuss-share-url').value);
      showToast(copied ? 'הועתק!' : 'בחרו את הטקסט והעתיקו ידנית.', copied ? 'success' : 'warn');
    });

    attachGridArrowNavigation('discuss-grid');
    attachGridArrowNavigation('play-grid');

    // Practice Play events
    $('btn-mode-daily').addEventListener('click', () => startDailyPracticeBoard(true));
    $('btn-mode-random').addEventListener('click', startRandomBoard);
    $('btn-mode-archive').addEventListener('click', () => {
      renderArchiveModal();
      openModal('modal-archive');
    });

    $('btn-submit').addEventListener('click', handleSubmitGuess);
    $('btn-deselect').addEventListener('click', handleDeselectAll);
    $('btn-shuffle').addEventListener('click', handleShuffle);
    $('btn-hint').addEventListener('click', handleHint);
    $('btn-restart').addEventListener('click', handleRestart);
    $('btn-play-another').addEventListener('click', startRandomBoard);

    $('btn-open-discuss-from-board').addEventListener('click', () => {
      loadDiscussionBoard({
        title: `דיון: ${game.board.title}`,
        source: 'לוח אימון',
        date: getJerusalemDateKey(),
        words: shuffleArray(getBoardWords(game.board)),
        preferSaved: true,
        updateUrlHash: true
      });
      switchView('daily');
      showToast('המילים הועברו ללוח הדיון!');
    });

    $('btn-share-result').addEventListener('click', async () => {
      const summary = buildShareSummary({
        title: game.board.title,
        sourceLabel: getSourceLabel(),
        won: game.status === 'won',
        score: getCurrentScore(),
        elapsedSeconds: game.elapsedSeconds,
        mistakes: game.mistakes,
        maxMistakes: MAX_MISTAKES,
        guessHistory: game.guessHistory
      });
      const copied = await copyTextWithFallback(summary, 'share-fallback', 'share-fallback-text');
      if (copied) {
        showToast('סיכום התוצאה הועתק ללוח!', 'success');
      } else {
        showToast('הטקסט מוכן להעתקה ידנית למטה.', 'warn');
      }
    });

    document.addEventListener('keydown', (e) => {
      if (activeView === 'play' && (e.ctrlKey || e.metaKey) && e.key === 'Enter') {
        handleSubmitGuess();
      }
    });

    // Creator events
    $('creator-title').addEventListener('input', updateCreatorValidation);
    $('btn-creator-sample').addEventListener('click', fillCreatorSample);
    $('btn-creator-clear').addEventListener('click', clearCreatorForm);

    $('creator-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const check = updateCreatorValidation();
      if (!check.ok) {
        showToast(check.error, 'error');
        return;
      }
      const hash = encodeCustomBoardHash(check.normalized);
      window.location.hash = hash;
      switchView('play');
      loadBoard({ ...check.normalized, isCustom: true }, 'custom');
      showToast('הלוח המותאם נוצר ונטען למשחק!', 'success');
    });

    $('btn-creator-copy-link').addEventListener('click', async () => {
      const check = updateCreatorValidation();
      if (!check.ok) {
        showToast(check.error, 'error');
        return;
      }
      const hash = encodeCustomBoardHash(check.normalized);
      const origin = window.location.origin && window.location.origin !== 'null' ? window.location.origin : '';
      const url = `${origin}${window.location.pathname}${hash}`;
      $('creator-link-box').hidden = false;
      $('creator-share-url').value = url;
      const copied = await copyTextWithFallback(url);
      showToast(copied ? 'קישור הלוח המותאם הועתק!' : 'הקישור מוכן להעתקה למטה.', copied ? 'success' : 'warn');
    });

    $('btn-creator-copy-again').addEventListener('click', async () => {
      const copied = await copyTextWithFallback($('creator-share-url').value);
      showToast(copied ? 'הקישור הועתק!' : 'בחרו את הקישור והעתיקו ידנית.', copied ? 'success' : 'warn');
    });

    window.addEventListener('hashchange', handleUrlHash);
  }

  function registerServiceWorker() {
    if (!('serviceWorker' in navigator)) return;
    const isSecureLocal =
      window.location.protocol === 'https:' ||
      window.location.hostname === 'localhost' ||
      window.location.hostname === '127.0.0.1';
    if (!isSecureLocal) return;

    // Auto-update: when a new version takes control, reload once so
    // visitors never have to refresh manually to get updates.
    const hadController = Boolean(navigator.serviceWorker.controller);
    let refreshingForUpdate = false;
    navigator.serviceWorker.addEventListener('controllerchange', () => {
      if (!hadController || refreshingForUpdate) return;
      refreshingForUpdate = true;
      window.location.reload();
    });

    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').then((registration) => {
        const checkForUpdate = () => { registration.update().catch(() => {}); };
        checkForUpdate();
        setInterval(checkForUpdate, 60 * 1000);
        document.addEventListener('visibilitychange', () => {
          if (document.visibilityState === 'visible') checkForUpdate();
        });
        window.addEventListener('focus', checkForUpdate);
      }).catch(() => {
        // Offline cache is progressive enhancement; ignore registration failures
      });
    });
  }

  // Bootstrap UI
  buildCreatorFormUI();
  buildScreenshotOverlayCells();
  initVisitorTimeZoneSelect();
  initBoardDatePicker();
  buildImportGridInputs('screenshot-word-inputs', 'screenshot-word', () =>
    updateGridImportValidation('screenshot-word', 'import-screenshot-status', 'btn-import-screenshot-submit')
  );
  buildImportGridInputs('manual-word-inputs', 'manual-word', () =>
    updateGridImportValidation('manual-word', 'import-manual-status', 'btn-import-manual-submit')
  );
  wireEvents();
  registerServiceWorker();

  const roomParam = new URLSearchParams(window.location.search).get('room');
  if (roomParam) {
    joinLiveRoomFromUrl(roomParam);
  } else if (!handleUrlHash()) {
    switchView('daily');
    initDailyFromJson();
  }
}

if (typeof document !== 'undefined' && typeof window !== 'undefined') {
  initBrowserApp();
}
