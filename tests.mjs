import assert from 'node:assert/strict';
import fs from 'node:fs';
import { createInitialRoomState, applyClientMessage, toPublicRoomState, ensurePlayerModel } from './worker/src/room-logic.js';
import {
  CURATED_BOARDS,
  MAX_MISTAKES,
  validateBoard,
  validateDiscussionWords,
  validateDailyJson,
  isDailyJsonToday,
  getJerusalemDateKey,
  getVisitorDateKey,
  pickVisibleBoards,
  pickDefaultBoard,
  parseImportWords,
  computeBoardStorageKey,
  buildDiscussionSummaryText,
  utf8ToBase64Url,
  base64UrlToUtf8,
  encodeCustomBoardHash,
  decodeCustomBoardHash,
  encodeDiscussionHash,
  decodeDiscussionHash,
  normalizePlayerGroups,
  normalizeTileGroups,
  normalizePlayerGroupNames,
  getDailyBoardIndex,
  evaluateGuess,
  calculateScore,
  buildShareSummary
} from './app.js';

const tests = [];
function test(name, fn) {
  tests.push({ name, fn });
}

test('Curated boards count is at least 6 and each board is strictly valid', () => {
  assert.ok(Array.isArray(CURATED_BOARDS), 'CURATED_BOARDS must be an array');
  assert.ok(CURATED_BOARDS.length >= 6, `Expected at least 6 boards, found ${CURATED_BOARDS.length}`);

  const seenIds = new Set();
  for (const board of CURATED_BOARDS) {
    assert.ok(board.id && typeof board.id === 'string', 'Board must have an id');
    assert.ok(!seenIds.has(board.id), `Duplicate board id: ${board.id}`);
    seenIds.add(board.id);

    assert.ok(board.title && board.title.trim().length > 0, `Board ${board.id} missing title`);
    assert.equal(board.groups.length, 4, `Board ${board.id} must have exactly 4 groups`);

    const allWords = new Set();
    const levels = new Set();
    for (const group of board.groups) {
      assert.ok(group.name && group.name.trim().length > 0, `Board ${board.id} group missing name`);
      assert.ok(group.color, `Board ${board.id} group missing color`);
      assert.ok(!levels.has(group.level), `Board ${board.id} duplicate level ${group.level}`);
      levels.add(group.level);

      assert.equal(group.words.length, 4, `Board ${board.id} group "${group.name}" must have 4 words`);
      const groupUnique = new Set(group.words.map((w) => w.trim()));
      assert.equal(groupUnique.size, 4, `Board ${board.id} group "${group.name}" has duplicate words`);

      for (const word of group.words) {
        assert.ok(word.trim().length > 0, `Board ${board.id} contains empty word`);
        assert.ok(!allWords.has(word.trim()), `Board ${board.id} duplicate word across groups: ${word}`);
        allWords.add(word.trim());
      }
    }

    assert.equal(allWords.size, 16, `Board ${board.id} must have 16 unique words total`);
    const check = validateBoard(board);
    assert.equal(check.ok, true, `validateBoard failed for ${board.id}: ${check.error}`);
  }
});

test('validateBoard rejects invalid boards (duplicate words, missing title, wrong counts)', () => {
  const valid = structuredClone(CURATED_BOARDS[0]);

  const dupWordBoard = structuredClone(valid);
  dupWordBoard.groups[1].words[0] = dupWordBoard.groups[0].words[0];
  assert.equal(validateBoard(dupWordBoard).ok, false);

  const emptyTitleBoard = structuredClone(valid);
  emptyTitleBoard.title = '   ';
  assert.equal(validateBoard(emptyTitleBoard).ok, false);

  const threeGroups = structuredClone(valid);
  threeGroups.groups.pop();
  assert.equal(validateBoard(threeGroups).ok, false);
});

test('daily.json exists and passes strict validateDailyJson shape validation', () => {
  const raw = JSON.parse(fs.readFileSync(new URL('./daily.json', import.meta.url), 'utf8'));
  const check = validateDailyJson(raw);
  assert.equal(check.ok, true, `daily.json validation failed: ${check.error}`);
  assert.equal(check.normalized.date, '2026-12-18');
  assert.equal(check.normalized.source, 'הארץ — מה הקשר');
  assert.equal(check.normalized.words.length, 16);
});

test('validateDailyJson rejects invalid shapes, bad dates, missing fields, and duplicate words', () => {
  const baseWords = CURATED_BOARDS[0].groups.flatMap((g) => g.words);
  const valid = {
    date: '2026-12-18',
    source: 'הארץ — מה הקשר',
    title: 'לוח יומי',
    words: baseWords
  };
  assert.equal(validateDailyJson(valid).ok, true);

  assert.equal(validateDailyJson(null).ok, false);
  assert.equal(validateDailyJson([]).ok, false);
  assert.equal(validateDailyJson({ ...valid, date: '18-12-2026' }).ok, false);
  assert.equal(validateDailyJson({ ...valid, date: '2026-02-30' }).ok, false);
  assert.equal(validateDailyJson({ ...valid, source: '  ' }).ok, false);
  assert.equal(validateDailyJson({ ...valid, title: '' }).ok, false);
  assert.equal(validateDailyJson({ ...valid, words: baseWords.slice(0, 15) }).ok, false);

  const dupWords = [...baseWords];
  dupWords[15] = dupWords[0];
  assert.equal(validateDailyJson({ ...valid, words: dupWords }).ok, false);

  assert.equal(isDailyJsonToday(valid, '2026-12-18'), true);
  assert.equal(isDailyJsonToday(valid, '2026-12-19'), false);
  assert.match(getJerusalemDateKey(new Date('2026-12-18T21:30:00Z')), /^2026-12-18$/);
  assert.match(getJerusalemDateKey(new Date('2026-12-18T22:30:00Z')), /^2026-12-19$/);
});

test('parseImportWords handles newlines, commas, trimming, empty tokens, and duplicates', () => {
  const words = CURATED_BOARDS[1].groups.flatMap((g) => g.words);

  // Newlines + extra spaces + blank lines
  const byLines = parseImportWords(`  ${words.slice(0, 8).join('  \n\n  ')}\r\n${words.slice(8).join('\n')}\n`);
  assert.equal(byLines.ok, true);
  assert.equal(byLines.count, 16);
  assert.equal(byLines.uniqueCount, 16);
  assert.deepEqual(byLines.duplicates, []);
  assert.deepEqual(byLines.words, words);

  // Commas & semicolons, preserving spaces inside two-word Hebrew phrases (e.g. "נווה צדק")
  const byCommas = parseImportWords(` ${words.slice(0, 10).join(' , ')} ; ${words.slice(10).join('، ')} `);
  assert.equal(byCommas.ok, true);
  assert.equal(byCommas.words[1], 'נווה צדק');

  // Duplicates
  const withDups = [...words.slice(0, 15), words[0]];
  const dupRes = parseImportWords(withDups.join('\n'));
  assert.equal(dupRes.ok, false);
  assert.equal(dupRes.count, 16);
  assert.equal(dupRes.uniqueCount, 15);
  assert.deepEqual(dupRes.duplicates, [words[0]]);

  // Too few words
  const tooFew = parseImportWords(words.slice(0, 12).join(','));
  assert.equal(tooFew.ok, false);
  assert.equal(tooFew.count, 12);

  // Empty input
  const empty = parseImportWords('   \n ,  ');
  assert.equal(empty.ok, false);
  assert.equal(empty.count, 0);
});

test('UTF-8 base64url round-trip handles Hebrew and special punctuation', () => {
  const original = 'מה הקשר? יחד — "קוטג׳", שש-בש & ירושלים!';
  const encoded = utf8ToBase64Url(original);
  assert.ok(!/[+/=]/.test(encoded), 'base64url must not contain +, /, or =');
  assert.equal(base64UrlToUtf8(encoded), original);
});

test('Custom board URL hash encode/decode round-trip works and rejects bad hashes', () => {
  const customBoard = {
    title: 'לוח בדיקה "מיוחד" — תשפ״ז',
    groups: [
      { level: 1, name: 'צבעים', words: ['אדום', 'כחול', 'ירוק', 'צהוב'] },
      { level: 2, name: 'כלי נגינה', words: ['פסנתר', 'כינור', 'תוף', 'נבל'] },
      { level: 3, name: 'ערים', words: ['חיפה', 'אילת', 'צפת', 'אשדוד'] },
      { level: 4, name: 'באים אחרי "קוטג׳"', words: ['גבינה', 'שכונה', 'טעם', 'בית'] }
    ]
  };

  const hash = encodeCustomBoardHash(customBoard);
  assert.ok(hash.startsWith('#board='));

  const decoded = decodeCustomBoardHash(hash);
  assert.ok(decoded, 'Decoded board should not be null');
  assert.equal(decoded.title, customBoard.title);
  assert.equal(decoded.isCustom, true);
  assert.deepEqual(decoded.groups.map((g) => g.words), customBoard.groups.map((g) => g.words));

  assert.equal(decodeCustomBoardHash('#board=not-valid-base64!!!'), null);
  assert.equal(decodeCustomBoardHash('#other=abc'), null);
  assert.equal(decodeCustomBoardHash(''), null);
});

test('Discussion board URL hash round-trip preserves words, players, and per-player groups', () => {
  const words = CURATED_BOARDS[0].groups.flatMap((g) => g.words);
  assert.equal(validateDiscussionWords(words).ok, true);

  const groups = [[0, 1], [0], [0], [0], [1], [1], [1], [2], [2], [2], [], [], [3], [3], [3], [3]];
  const groupNames = ['פירות הדר', 'קפה', 'בית', 'כוכב'];
  const playerGroups = [groups, [[1], [], [], [], [], [], [], [], [], [], [], [], [], [], [], [2, 3]],
    Array.from({ length: 16 }, () => []), Array.from({ length: 16 }, () => [])];
  const playerGroupNames = [groupNames, ['', 'שלי', '', ''], ['', '', '', ''], ['', '', '', '']];

  const hash = encodeDiscussionHash({
    title: 'סיעור מוחות משפחתי',
    source: 'הארץ — מה הקשר',
    date: '2026-12-18',
    words,
    players: ['דנה', 'אורי', 'מאיה', 'גיא'],
    playerGroups,
    playerGroupNames
  });
  assert.ok(hash.startsWith('#discuss='));

  const decoded = decodeDiscussionHash(hash);
  assert.ok(decoded);
  assert.equal(decoded.title, 'סיעור מוחות משפחתי');
  assert.equal(decoded.source, 'הארץ — מה הקשר');
  assert.equal(decoded.date, '2026-12-18');
  assert.deepEqual(decoded.words, words);
  assert.deepEqual(decoded.players, ['דנה', 'אורי', 'מאיה', 'גיא']);
  assert.deepEqual(decoded.playerGroups, playerGroups);
  assert.deepEqual(decoded.playerGroupNames, playerGroupNames);

  // Storage key is deterministic and invariant to tile order
  const keyA = computeBoardStorageKey(words);
  const keyB = computeBoardStorageKey([...words].reverse());
  assert.equal(keyA, keyB);

  const summary = buildDiscussionSummaryText({
    title: decoded.title,
    date: decoded.date,
    source: decoded.source,
    words: decoded.words,
    players: decoded.players,
    groups: decoded.playerGroups[0],
    groupNames: decoded.playerGroupNames[0],
    elapsedSeconds: 125
  });
  assert.ok(summary.includes('02:05'));
  assert.ok(summary.includes('פירות הדר'));
  assert.ok(summary.includes('מילים שטרם שויכו (2)'));
  // Word 0 is in both yellow and green: listed under both groups.
  assert.ok(summary.split(words[0]).length - 1 >= 2);
});

test('Daily board selection is deterministic by date and stays within bounds', () => {
  const idxA = getDailyBoardIndex('2026-12-18', CURATED_BOARDS.length);
  const idxB = getDailyBoardIndex('2026-12-18', CURATED_BOARDS.length);
  const idxNext = getDailyBoardIndex('2026-12-19', CURATED_BOARDS.length);

  assert.equal(idxA, idxB);
  assert.ok(idxA >= 0 && idxA < CURATED_BOARDS.length);
  assert.notEqual(idxA, idxNext);
});

test('evaluateGuess, calculateScore, and spoiler-free buildShareSummary behave accurately', () => {
  const board = CURATED_BOARDS[0];
  const g0 = board.groups[0].words;
  const g1 = board.groups[1].words;

  const exact = evaluateGuess(g0, board.groups);
  assert.equal(exact.status, 'match');
  assert.equal(exact.matchedGroup.level, 1);

  const oneAway = evaluateGuess([g0[0], g0[1], g0[2], g1[0]], board.groups);
  assert.equal(oneAway.status, 'one_away');
  assert.equal(oneAway.bestCount, 3);

  const miss = evaluateGuess([g0[0], g0[1], g1[0], g1[1]], board.groups);
  assert.equal(miss.status, 'miss');

  const score = calculateScore({ solvedCount: 4, mistakes: 1, hintsUsed: 0, elapsedSeconds: 90, won: true });
  assert.equal(score, 1110);

  const summary = buildShareSummary({
    title: board.title,
    sourceLabel: 'תרגול יומי 2026-12-18',
    won: true,
    score,
    elapsedSeconds: 90,
    mistakes: 1,
    maxMistakes: MAX_MISTAKES,
    guessHistory: [
      { levels: [1, 1, 1, 2] },
      { levels: [1, 1, 1, 1] }
    ]
  });

  assert.ok(summary.includes('🟨🟨🟨🟩'));
  assert.ok(summary.includes('🟨🟨🟨🟨'));
  for (const word of g0) {
    assert.equal(summary.includes(word), false, 'Share summary must not leak puzzle words');
  }
});

test('Visitor-time board selection: France never sees tomorrow early, Auckland sees newest available', () => {
  const mk = (date) => ({ date, level: 'בינוני', words: Array.from({ length: 16 }, (_, i) => `${date}-${i}`) });
  const boards = [mk('2026-12-17'), mk('2026-12-18'), mk('2026-12-19')];

  // 2026-12-18T22:30Z = Israel 19.12 00:30, Paris 18.12 23:30, Auckland 19.12 11:30
  const afterIsraelMidnight = new Date('2026-12-18T22:30:00Z');
  assert.equal(getVisitorDateKey(afterIsraelMidnight, 'Europe/Paris'), '2026-12-18');
  assert.equal(pickDefaultBoard(boards, getVisitorDateKey(afterIsraelMidnight, 'Europe/Paris')).date, '2026-12-18');
  assert.deepEqual(
    pickVisibleBoards(boards, getVisitorDateKey(afterIsraelMidnight, 'Europe/Paris')).map((b) => b.date),
    ['2026-12-17', '2026-12-18']
  );
  assert.equal(pickDefaultBoard(boards, getVisitorDateKey(afterIsraelMidnight, 'Asia/Jerusalem')).date, '2026-12-19');
  assert.equal(pickDefaultBoard(boards, getVisitorDateKey(afterIsraelMidnight, 'Pacific/Auckland')).date, '2026-12-19');
  assert.equal(pickDefaultBoard(boards, getVisitorDateKey(afterIsraelMidnight, 'Australia/Sydney')).date, '2026-12-19');

  // If the 19.12 board has not been added yet, Auckland (already on
  // 19.12) falls back to the newest available board (18.12).
  const beforeIsraelMidnight = new Date('2026-12-18T14:00:00Z');
  assert.equal(getVisitorDateKey(beforeIsraelMidnight, 'Pacific/Auckland'), '2026-12-19');
  assert.equal(pickDefaultBoard(boards.slice(0, 2), getVisitorDateKey(beforeIsraelMidnight, 'Pacific/Auckland')).date, '2026-12-18');
});


test('Legacy shared groups migrate to player 0; normalize helpers are strict', () => {
  const legacy = [0, 1, null, 9, -1, 'x', 3, null, null, null, null, null, null, null, null, 2];
  const rows = normalizePlayerGroups(null, legacy);
  assert.deepEqual(rows[0], [[0], [1], [], [], [], [], [3], [], [], [], [], [], [], [], [], [2]]);
  assert.deepEqual(rows[1], Array.from({ length: 16 }, () => []));
  // Single-color rows from the previous model migrate to one-element sets;
  // multi-color sets are deduped/sorted/validated.
  assert.deepEqual(normalizeTileGroups(2), [2]);
  assert.deepEqual(normalizeTileGroups(null), []);
  assert.deepEqual(normalizeTileGroups([2, 0, 2, 9, 'x']), [0, 2]);
  assert.deepEqual(normalizePlayerGroups([[0, null, [1, 0]]])[0].slice(0, 3), [[0], [], [0, 1]]);
  assert.deepEqual(normalizePlayerGroupNames(null, ['א', '', 'ג', ''])[0], ['א', '', 'ג', '']);
  // Old hash payload (g/gn/m) still decodes into player 0.
  const words = CURATED_BOARDS[0].groups.flatMap((g) => g.words);
  const oldPayload = { v: 1, t: 'ישן', w: words, p: ['א', 'ב', 'ג', 'ד'], m: { 0: [1] },
    g: [0, 0, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, 3], gn: ['צהוב שלי', '', '', ''] };
  const decoded = decodeDiscussionHash(`#discuss=${utf8ToBase64Url(JSON.stringify(oldPayload))}`);
  assert.deepEqual(decoded.playerGroups[0][0], [0]);
  assert.deepEqual(decoded.playerGroups[0][15], [3]);
  assert.equal(decoded.playerGroupNames[0][0], 'צהוב שלי');
  assert.deepEqual(decoded.playerGroups[1], Array.from({ length: 16 }, () => []));
});

test('Worker room logic: own row only, word can carry several of my colors', () => {
  const words = CURATED_BOARDS[0].groups.flatMap((g) => g.words);
  const room = createInitialRoomState({ roomId: 'x'.repeat(16), words, title: 't', source: 's', date: '2026-12-18' });
  const toggle = (p, tileIndex, groupId) =>
    applyClientMessage(room, p, { type: 'setMyGroup', tileIndex, groupId, toggle: true });
  // A marks tile0 yellow+green, tile1 yellow, names yellow; B marks tile0 purple.
  assert.equal(toggle(0, 0, 0).ok, true);
  assert.equal(toggle(0, 0, 1).ok, true);
  assert.equal(toggle(0, 1, 0).ok, true);
  assert.equal(applyClientMessage(room, 0, { type: 'setMyGroupName', groupId: 0, name: 'הדרים' }).ok, true);
  assert.equal(toggle(1, 0, 3).ok, true);
  assert.deepEqual(room.playerGroups[0][0], [0, 1]);
  assert.deepEqual(room.playerGroups[1][0], [3]);
  // Toggling green off A tile0 keeps yellow.
  assert.equal(toggle(0, 0, 1).ok, true);
  assert.deepEqual(room.playerGroups[0][0], [0]);
  assert.equal(toggle(0, 0, 1).ok, true);
  // B via legacy routes only touches B's row, never A's.
  applyClientMessage(room, 1, { type: 'setGroupLegacy', tileIndex: 1, groupId: 2 });
  applyClientMessage(room, 1, { type: 'toggleMark', tileIndex: 2 });
  assert.deepEqual(room.playerGroups[0].slice(0, 3), [[0, 1], [0], []]);
  assert.deepEqual(room.playerGroups[1].slice(0, 3), [[3], [2], [0]]);
  assert.equal(room.playerGroupNames[0][0], 'הדרים');
  // Cap: max 4 tiles per my group, counted across multi-color tiles; per player.
  for (const i of [2, 3]) toggle(0, i, 0);
  const full = toggle(0, 4, 0);
  assert.equal(full.ok, false); assert.equal(full.code, 'GROUP_FULL');
  assert.equal(toggle(0, 4, 1).ok, true); // other color still fine
  assert.equal(toggle(1, 4, 0).ok, true); // B's yellow is separate
  // clearMyGroup removes only that color, keeping others on the tile.
  applyClientMessage(room, 0, { type: 'clearMyGroup', groupId: 1 });
  assert.deepEqual(room.playerGroups[0][0], [0]);
  assert.deepEqual(room.playerGroups[0][4], []);
  // clearAll rejected; clear mine only clears mine.
  assert.equal(applyClientMessage(room, 1, { type: 'clearAll' }).ok, false);
  applyClientMessage(room, 1, { type: 'clearMyAssignments' });
  assert.deepEqual(room.playerGroups[1], Array.from({ length: 16 }, () => []));
  assert.equal(room.playerGroups[0].filter((set) => set.includes(0)).length, 4);
  const pub = toPublicRoomState(room);
  assert.deepEqual(pub.playerGroups[0][0], [0]);
  assert.deepEqual(pub.groups[0], 0);
  assert.deepEqual(pub.marks[0], [0]);
  // Pre-multi-color stored room migrates: single ints -> one-element sets.
  const oldRoom = createInitialRoomState({ roomId: 'y'.repeat(16), words, title: 't', source: 's', date: null });
  oldRoom.playerGroups = [[0, null, 2], [1], [], []];
  ensurePlayerModel(oldRoom);
  assert.deepEqual(oldRoom.playerGroups[0].slice(0, 3), [[0], [], [2]]);
  assert.deepEqual(oldRoom.playerGroups[1][0], [1]);
});

let passed = 0;
for (const t of tests) {
  try {
    t.fn();
    passed++;
    console.log(`PASS: ${t.name}`);
  } catch (err) {
    console.error(`FAIL: ${t.name}`);
    console.error(err);
    process.exitCode = 1;
  }
}

console.log(`\n${passed}/${tests.length} tests passed.`);
