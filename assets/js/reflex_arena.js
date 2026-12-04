// ==========================================
// PHẢN XẠ TỐC ĐỘ N3 — REFLEX ARENA ENGINE
// 2 Auto-Run Modes: ⚡ Bắn Tốc Độ (1-of-4 Countdown) & 🔗 Nối Cặp Siêu Tốc (5-Pair Confusable Boards)
// 7 Unified Pools (1,121+ items + 131 M2 Trap Groups) • Smart Confusable Distractors • In-Session Re-Queue • Unified Kho Phục Thù [2/2]
// ==========================================

const LS_REFLEX_STATS_KEY = 'n3_reflex_stats';

const REFLEX_POOL_META = [
    { id: 'syn',    icon: '🔁', label: 'Đồng Nghĩa M4',       sub: '255 cặp A ＝ B (Gốc + Taisaku)',  bankId: 'syn80' },
    { id: 'kanji',  icon: '🈴', label: 'Kanji Đề Thật',       sub: '311 từ (Kanji ⇄ Hira/Nghĩa)',     bankId: 'kanji240' },
    { id: 'm2trap', icon: '⚠️', label: 'Bẫy Kanji Na Ná M2',  sub: '131 nhóm Âm On • Hình • Âm Kun',  bankId: 'kanji240' },
    { id: 'hira',   icon: '✨', label: 'Hiragana & Từ Láy',   sub: '205 từ (Top 35 + nhóm từ láy)',   bankId: 'hira35' },
    { id: 'kata',   icon: '🔤', label: 'Katakana N3',         sub: '90 từ (78 Gốc + 12 Đề thật)',     bankId: 'kata78' },
    { id: 'm3',     icon: '🧩', label: 'Từ Vựng M3',          sub: '191 từ ngữ cảnh & Collocation',   bankId: 'm3_191' },
    { id: 'm5',     icon: '🎯', label: 'Cách Dùng Từ M5',     sub: '239 từ + Công thức tránh bẫy',    bankId: 'm5_107' }
];

const REFLEX_SPEED_PRESETS = {
    relaxed: { label: '🟢 Thư thả',      cardMs: 7000, boardMs: 25000, okDelayMs: 550, badDelayMs: 1850 },
    normal:  { label: '🟡 Chuẩn áp lực', cardMs: 4500, boardMs: 18000, okDelayMs: 450, badDelayMs: 1650 },
    turbo:   { label: '🔴 Siêu tốc',     cardMs: 3000, boardMs: 12000, okDelayMs: 350, badDelayMs: 1450 }
};

const REFLEX_KANJI_RE = /[\u4e00-\u9fff]/g;
const REFLEX_HIRA_ONLY_RE = /^[\u3040-\u309fー]+$/;
const REFLEX_ONOMA_AABB_RE = /^([\u3040-\u309f]{2})\1$|^([\u30a0-\u30ff]{2})\2$/;
const REFLEX_ONOMA_KKARI_RE = /っ[\u3040-\u309f]り$/;
const REFLEX_ONOMA_RI_RE = /^[\u3040-\u309f]{3,}り$/;

// Persistent Reflex Config & Runtime State
let reflexCatalogCache = null;
let reflexConfig = {
    mode: 'speed',           // 'speed' | 'match'
    pools: ['syn'],          // Selected pool IDs (1..7)
    speed: 'normal',         // 'relaxed' | 'normal' | 'turbo'
    direction: 'forward',    // 'forward' | 'reverse' | 'mixed'
    length: '40',            // '20' | '40' | '60' | 'time3m'
    ttsMode: 'after',        // 'after' | 'on_show' | 'off'
    confusable: true,        // Smart look-alike distractors & boards
    prioritizeWeak: true,    // Prioritize mistakes + slow + unseen
    revengeOnly: false,      // Only pull cards currently in Kho Phục Thù
    kanjiTarget: 'reading',  // 'reading' (Kanji⇄Hira) | 'meaning' (Kanji⇄Việt)
    hiraFilter: 'all'        // 'all' (205) | 'top35' | 'onoma' (từ láy)
};
let reflexSession = null;
let reflexKeyboardBound = false;

// ==========================================
// 1. PURE-KANA TTS & CATALOG NORMALIZER
// ==========================================
function toSafeKanaTts(raw) {
    if (!raw) return '';
    let s = String(raw).split(/[\/・|｜(（]/)[0].trim();
    s = s.replace(REFLEX_KANJI_RE, '').replace(/[A-Za-z0-9\[\]{}]/g, '').trim();
    return s;
}

function shortMeaning(txt, maxLen = 58) {
    if (!txt) return '';
    const clean = String(txt).replace(/\s*\([^)]*\)/g, '').trim();
    if (clean.length <= maxLen) return clean;
    const cut = clean.split(/[;,]/)[0].trim();
    if (cut.length >= 12 && cut.length <= maxLen) return cut;
    return clean.slice(0, maxLen - 1).trim() + '…';
}

function detectOnomaPattern(word) {
    if (!word) return '';
    if (REFLEX_ONOMA_AABB_RE.test(word)) return 'onoma_aabb';
    if (REFLEX_ONOMA_KKARI_RE.test(word)) return 'onoma_kkari';
    if (REFLEX_ONOMA_RI_RE.test(word)) return 'onoma_ri';
    return '';
}

function buildReflexCatalog(forceRebuild = false) {
    if (reflexCatalogCache && !forceRebuild) return reflexCatalogCache;
    const byPool = { syn: [], kanji: [], m2trap: [], hira: [], kata: [], m3: [], m5: [] };

    // 1. SYNONYM M4 (255 pairs)
    if (typeof SYNONYM_80_PAIRS !== 'undefined') {
        SYNONYM_80_PAIRS.forEach(p => {
            const matchQ = (typeof findQuizForPair === 'function') ? findQuizForPair(p) : null;
            const ttsA = toSafeKanaTts(p.read_a) || toSafeKanaTts(p.word_a);
            const ttsB = toSafeKanaTts(p.read_b) || toSafeKanaTts(p.word_b);
            byPool.syn.push({
                uid: `syn:${p.id}`,
                poolId: 'syn',
                poolTag: p.source_label || '🔁 Đồng nghĩa M4',
                bankId: 'syn80',
                quizId: p.quiz_id || (matchQ ? matchQ.id : null),
                front: p.word_a,
                frontSub: '',
                back: p.word_b,
                backAlt: shortMeaning(p.meaning_vi),
                reading: p.read_a,
                backReading: p.read_b,
                meaningVi: p.meaning_vi,
                tip: `${p.word_a}（${p.read_a}）＝ ${p.word_b}（${p.read_b}）→ ${p.meaning_vi}`,
                tts: ttsA || ttsB,
                ttsReverse: ttsB || ttsA,
                category: p.category || 'Đồng nghĩa',
                confuseKey: detectOnomaPattern(p.word_a) || `syn_${p.category || 'x'}`,
                freq: p.source_tier === 'pred' ? 1 : 2
            });
        });
    }

    // 2. KANJI MASTER (311 words)
    if (typeof KANJI_MASTER_LIST !== 'undefined') {
        KANJI_MASTER_LIST.forEach(p => {
            const safeRead = toSafeKanaTts(p.reading);
            byPool.kanji.push({
                uid: `kanji:${p.stt}`,
                poolId: 'kanji',
                poolTag: `🈴 Kanji ${p.dir_lbl || 'N3'}`,
                bankId: 'kanji240',
                quizId: p.quiz_id || null,
                front: p.word,
                frontSub: '',
                back: p.reading, // dynamically swapped to shortMeaning if kanjiTarget === 'meaning'
                backMeaning: shortMeaning(p.meaning_vi),
                reading: p.reading,
                hanViet: p.han_viet || '',
                meaningVi: p.meaning_vi,
                tip: `${p.word}（${p.reading} • ${p.han_viet}）→ ${p.meaning_vi}. ${p.trap_note || ''}`,
                tts: safeRead,
                ttsReverse: safeRead,
                category: p.dir_type || 'kanji',
                confuseKey: `kanji_${(safeRead || '').slice(0, 2)}`,
                freq: p.count_m12 || 1
            });
        });
    }

    // 3. KANJI M2 TRAPS (131 groups / 340 items)
    if (typeof KANJI_M2_TRAPS_LIST !== 'undefined') {
        KANJI_M2_TRAPS_LIST.forEach(g => {
            (g.items || []).forEach((it, idx) => {
                const primaryWord = (it.word_jp || '').split('・')[0].trim();
                const primaryRead = toSafeKanaTts(it.word_read) || toSafeKanaTts(it.read);
                byPool.m2trap.push({
                    uid: `m2trap:${g.id}:${idx}`,
                    poolId: 'm2trap',
                    poolTag: g.trap_label || '⚠️ Bẫy M2',
                    bankId: 'kanji240',
                    quizId: null,
                    front: primaryWord ? `${it.kanji}（${primaryWord}）` : it.kanji,
                    frontSub: '',
                    back: `${primaryRead} • ${shortMeaning(it.meaning_vi, 38)}`,
                    reading: primaryRead,
                    hanViet: it.hv || '',
                    meaningVi: it.meaning_vi,
                    tip: `[${g.group_title}] ${it.kanji} (${it.hv}) • ${it.word_jp} (${it.word_read}): ${g.diff_tip}`,
                    tts: primaryRead,
                    ttsReverse: primaryRead,
                    category: g.trap_type || 'shape',
                    confuseKey: g.id, // Exact trap group so twins ALWAYS appear together!
                    trapGroupId: g.id,
                    trapType: g.trap_type,
                    freq: 3
                });
            });
        });
    }

    // 4. HIRAGANA & TỪ LÁY (Unified 205 pure-Hiragana/onomatopoeia words from Hira35 + M3/M4/M5)
    const seenHira = new Set();
    if (typeof HIRAGANA_35_LIST !== 'undefined') {
        HIRAGANA_35_LIST.forEach(p => {
            seenHira.add(p.word);
            const pat = detectOnomaPattern(p.word);
            const isOnoma = !!pat || (p.category || '').includes('Từ láy');
            byPool.hira.push({
                uid: `hira:${p.id}`,
                poolId: 'hira',
                poolTag: isOnoma ? '🎭 Từ láy tủ' : '✨ Hiragana tủ',
                bankId: 'hira35',
                quizId: p.quiz_id || null,
                front: p.word,
                frontSub: '',
                back: shortMeaning(p.meaning_vi, 52),
                reading: p.word,
                meaningVi: p.meaning_vi,
                tip: `${p.word}（＝ ${p.syn_jp}）→ ${p.meaning_vi}. ${p.nuance_note || ''}`,
                tts: toSafeKanaTts(p.word),
                ttsReverse: toSafeKanaTts(p.word),
                category: p.category || 'Hiragana',
                confuseKey: pat || `hira_${p.category || 'gen'}`,
                isTop35: true,
                isOnoma,
                freq: p.freq_count || 2
            });
        });
    }
    if (typeof SYNONYM_80_PAIRS !== 'undefined') {
        SYNONYM_80_PAIRS.forEach(p => {
            if (!REFLEX_HIRA_ONLY_RE.test(p.word_a) || seenHira.has(p.word_a)) return;
            seenHira.add(p.word_a);
            const pat = detectOnomaPattern(p.word_a);
            const matchQ = (typeof findQuizForPair === 'function') ? findQuizForPair(p) : null;
            byPool.hira.push({
                uid: `hira_syn:${p.id}`,
                poolId: 'hira',
                poolTag: pat ? '🎭 Từ láy (M4)' : '✨ Hiragana (M4)',
                bankId: 'syn80',
                quizId: p.quiz_id || (matchQ ? matchQ.id : null),
                front: p.word_a,
                frontSub: '',
                back: `${shortMeaning(p.meaning_vi, 42)} (＝${p.word_b})`,
                reading: p.word_a,
                meaningVi: p.meaning_vi,
                tip: `${p.word_a} ＝ ${p.word_b}（${p.read_b}）→ ${p.meaning_vi}`,
                tts: toSafeKanaTts(p.word_a),
                ttsReverse: toSafeKanaTts(p.word_a),
                category: p.category || 'Hiragana',
                confuseKey: pat || `hira_${p.category || 'gen'}`,
                isTop35: false,
                isOnoma: !!pat,
                freq: 1
            });
        });
    }
    if (typeof MONDAI3_191_LIST !== 'undefined') {
        MONDAI3_191_LIST.forEach(p => {
            if (!REFLEX_HIRA_ONLY_RE.test(p.word) || seenHira.has(p.word)) return;
            seenHira.add(p.word);
            const pat = detectOnomaPattern(p.word);
            byPool.hira.push({
                uid: `hira_m3:${p.id}`,
                poolId: 'hira',
                poolTag: pat ? '🎭 Từ láy (M3)' : '✨ Hiragana (M3)',
                bankId: 'm3_191',
                quizId: p.quiz_id || null,
                front: p.word,
                frontSub: '',
                back: shortMeaning(p.meaning_vi, 52),
                reading: p.word,
                meaningVi: p.meaning_vi,
                tip: `${p.word} → ${p.meaning_vi} | 🔑 ${p.collocation}`,
                tts: toSafeKanaTts(p.word),
                ttsReverse: toSafeKanaTts(p.word),
                category: p.category || 'Hiragana',
                confuseKey: pat || `hira_${p.category || 'gen'}`,
                isTop35: false,
                isOnoma: !!pat,
                freq: p.freq_all || 1
            });
        });
    }
    if (typeof MONDAI5_107_LIST !== 'undefined') {
        MONDAI5_107_LIST.forEach(p => {
            if (!REFLEX_HIRA_ONLY_RE.test(p.word) || seenHira.has(p.word)) return;
            seenHira.add(p.word);
            const pat = detectOnomaPattern(p.word);
            byPool.hira.push({
                uid: `hira_m5:${p.id}`,
                poolId: 'hira',
                poolTag: pat ? '🎭 Từ láy (M5)' : '✨ Hiragana (M5)',
                bankId: 'm5_107',
                quizId: p.quiz_id || null,
                front: p.word,
                frontSub: '',
                back: shortMeaning(p.meaning_vi, 52),
                reading: p.word,
                meaningVi: p.meaning_vi,
                tip: `${p.word} → ${p.meaning_vi} | 🔑 ${p.collocation}`,
                tts: toSafeKanaTts(p.word),
                ttsReverse: toSafeKanaTts(p.word),
                category: p.pos || 'Hiragana',
                confuseKey: pat || `hira_${p.pos || 'gen'}`,
                isTop35: false,
                isOnoma: !!pat,
                freq: p.freq_all || 1
            });
        });
    }

    // 5. KATAKANA N3 (90 words)
    if (typeof KATAKANA_78_LIST !== 'undefined') {
        KATAKANA_78_LIST.forEach(p => {
            const safeKata = toSafeKanaTts(p.word);
            byPool.kata.push({
                uid: `kata:${p.id}`,
                poolId: 'kata',
                poolTag: `🔤 ${p.category || 'Katakana'}`,
                bankId: 'kata78',
                quizId: p.quiz_id || null,
                front: p.word,
                frontSub: '',
                back: shortMeaning(p.meaning_vi, 50),
                reading: p.word,
                meaningVi: p.meaning_vi,
                tip: `${p.word} (${p.origin}) ＝ ${p.native_jp} → ${p.meaning_vi}. ${p.wasei_note || ''}`,
                tts: safeKata,
                ttsReverse: safeKata,
                category: p.category || 'Katakana',
                confuseKey: `kata_${p.category || 'gen'}`,
                freq: (p.freq_count || 0) + (p.is_extra ? 2 : 1)
            });
        });
    }

    // 6. MONDAI 3 CONTEXT (191 words)
    if (typeof MONDAI3_191_LIST !== 'undefined') {
        MONDAI3_191_LIST.forEach(p => {
            const safeRead = toSafeKanaTts(p.reading) || toSafeKanaTts(p.word);
            byPool.m3.push({
                uid: `m3:${p.id}`,
                poolId: 'm3',
                poolTag: `🧩 M3 • ${p.tier_label || 'Ngữ cảnh'}`,
                bankId: 'm3_191',
                quizId: p.quiz_id || null,
                front: p.word,
                frontSub: '',
                back: shortMeaning(p.meaning_vi, 52),
                reading: p.reading,
                meaningVi: p.meaning_vi,
                tip: `${p.word}（${p.reading}）→ ${p.meaning_vi} | 🔑 ${p.collocation}`,
                tts: safeRead,
                ttsReverse: safeRead,
                category: p.category || 'M3',
                confuseKey: detectOnomaPattern(p.word) || `m3_${p.category || 'gen'}`,
                freq: p.freq_all || 1
            });
        });
    }

    // 7. MONDAI 5 USAGE (239 words)
    if (typeof MONDAI5_107_LIST !== 'undefined') {
        MONDAI5_107_LIST.forEach(p => {
            const safeRead = toSafeKanaTts(p.reading) || toSafeKanaTts(p.word);
            const firstCol = (p.collocation || '').split('/')[0].trim();
            byPool.m5.push({
                uid: `m5:${p.id}`,
                poolId: 'm5',
                poolTag: `🎯 M5 • ${p.tier_label || 'Cách dùng'}`,
                bankId: 'm5_107',
                quizId: p.quiz_id || null,
                front: p.word,
                frontSub: '',
                back: shortMeaning(p.meaning_vi, 52),
                reading: p.reading,
                meaningVi: p.meaning_vi,
                tip: `${p.word}（${p.reading}）| 🔑 ${firstCol || p.collocation} | ⚠️ ${p.trap_rule}`,
                tts: safeRead,
                ttsReverse: safeRead,
                category: p.pos || 'M5',
                confuseKey: detectOnomaPattern(p.word) || `m5_${p.pos || 'gen'}`,
                freq: p.freq_all || 1
            });
        });
    }

    reflexCatalogCache = byPool;
    return byPool;
}

// Resolve front/back according to kanjiTarget & direction
function getCardSides(card, isReversed) {
    const rawFront = card.front;
    const rawBack = (card.poolId === 'kanji' && reflexConfig.kanjiTarget === 'meaning')
        ? card.backMeaning
        : card.back;
    if (!isReversed) {
        return {
            prompt: rawFront,
            answerText: rawBack,
            promptKind: 'Xuôi',
            ttsShow: card.tts,
            ttsAfter: card.tts
        };
    }
    return {
        prompt: rawBack,
        answerText: rawFront,
        promptKind: 'Đảo chiều',
        ttsShow: (card.poolId === 'syn') ? card.ttsReverse : '', // Don't speak JP prompt if prompt is Vietnamese!
        ttsAfter: card.tts
    };
}

// ==========================================
// 2. SMART CONFUSABLE DISTRACTOR & BOARD ENGINE
// ==========================================
function confusionScore(a, b) {
    if (!a || !b || a.uid === b.uid) return -9999;
    let score = 0;

    // 1. Exact M2 Kanji Trap group twin (+100)
    if (a.trapGroupId && a.trapGroupId === b.trapGroupId) score += 100;
    else if (a.trapType && a.trapType === b.trapType) score += 35;

    // 2. Same onomatopoeia skeleton (+65)
    if (a.confuseKey && a.confuseKey.startsWith('onoma_') && a.confuseKey === b.confuseKey) score += 65;

    // 3. Same pool & category (+30)
    if (a.poolId === b.poolId) score += 25;
    if (a.category && a.category === b.category) score += 22;

    // 4. Shared first or last character in reading / word (+45 / +30)
    const ra = a.reading || a.front || '';
    const rb = b.reading || b.front || '';
    if (ra.length >= 2 && rb.length >= 2) {
        if (ra.slice(0, 2) === rb.slice(0, 2)) score += 48;
        else if (ra[0] === rb[0]) score += 28;
        if (ra.slice(-1) === rb.slice(-1)) score += 24;
    }
    if (a.front && b.front) {
        if (a.front[0] === b.front[0] && a.front !== b.front) score += 32;
        if (a.front.slice(-1) === b.front.slice(-1)) score += 18;
    }

    // 5. Close word length (+15)
    if (Math.abs((a.front || '').length - (b.front || '').length) <= 1) score += 15;

    // Small random tie-breaker so repeated drills stay fresh
    score += Math.random() * 14;
    return score;
}

function normCompare(s) {
    return String(s || '').toLowerCase().replace(/[\s・,.;:()（）\-＝=]/g, '');
}

function isAmbiguousOption(ansText, ansMeaning, candText, candMeaning) {
    const nA = normCompare(ansText);
    const nC = normCompare(candText);
    if (!nC || nA === nC) return true;
    const mA = normCompare(ansMeaning);
    const mC = normCompare(candMeaning);
    if (mA && mC && mA === mC) return true;
    return false;
}

function pickConfusableDistractors(targetCard, candidatePool, isReversed, count = 3, useConfusable = true) {
    const targetSides = getCardSides(targetCard, isReversed);
    const leadPart = (txt) => normCompare(String(txt || '').split('•')[0]);
    const usedTexts = new Set([normCompare(targetSides.answerText)]);
    const usedLeads = new Set([leadPart(targetSides.answerText)].filter(Boolean));
    const usedFronts = new Set([normCompare(targetCard.front)].filter(Boolean));
    const usedMeanings = new Set([normCompare(targetCard.meaningVi)].filter(Boolean));

    // Filter out self & exact duplicates
    let cands = candidatePool.filter(c => c.uid !== targetCard.uid);
    if (cands.length < count) {
        // Fallback to entire catalog same pool if tiny filtered pool
        const cat = buildReflexCatalog();
        const extra = (cat[targetCard.poolId] || []).filter(c => c.uid !== targetCard.uid);
        const seen = new Set(cands.map(x => x.uid));
        extra.forEach(x => { if (!seen.has(x.uid)) cands.push(x); });
    }

    if (useConfusable) {
        // Score and sort top candidates, picking from top slice with slight variety
        const scored = cands.map(c => ({ c, sc: confusionScore(targetCard, c) }));
        scored.sort((x, y) => y.sc - x.sc);
        cands = scored.map(x => x.c);
    } else {
        cands = fisherYatesShuffle(cands);
    }

    const picked = [];
    for (const cand of cands) {
        if (picked.length >= count) break;
        const cSides = getCardSides(cand, isReversed);
        if (isAmbiguousOption(targetSides.answerText, targetCard.meaningVi, cSides.answerText, cand.meaningVi)) continue;
        const normC = normCompare(cSides.answerText);
        const normLead = leadPart(cSides.answerText);
        const normF = normCompare(cand.front);
        const normM = normCompare(cand.meaningVi);
        if (usedTexts.has(normC) || (normLead && usedLeads.has(normLead)) || (normF && usedFronts.has(normF)) || (normM && usedMeanings.has(normM))) continue;
        usedTexts.add(normC);
        if (normLead) usedLeads.add(normLead);
        if (normF) usedFronts.add(normF);
        if (normM) usedMeanings.add(normM);
        picked.push({
            text: cSides.answerText,
            uid: cand.uid,
            isCorrect: false,
            card: cand
        });
    }

    return picked;
}

function pickConfusableBoard(remainingQueue, fallbackPool, boardSize = 5, useConfusable = true) {
    if (remainingQueue.length === 0) return [];
    const chosen = [];
    const usedFronts = new Set();
    const usedBacks = new Set();

    const tryAdd = (card) => {
        const sides = getCardSides(card, false);
        const nf = normCompare(sides.prompt);
        const nb = normCompare(sides.answerText);
        if (!nf || !nb || usedFronts.has(nf) || usedBacks.has(nb)) return false;
        usedFronts.add(nf);
        usedBacks.add(nb);
        chosen.push(card);
        return true;
    };

    // Always anchor board with first card in queue (prioritized / re-queued!)
    const seed = remainingQueue.shift();
    tryAdd(seed);

    if (useConfusable && remainingQueue.length > 0) {
        // Pull the most confusable companions from remainingQueue!
        const scoredIdx = remainingQueue.map((c, idx) => ({ idx, c, sc: confusionScore(seed, c) }));
        scoredIdx.sort((a, b) => b.sc - a.sc);
        const removeSet = new Set();
        for (const entry of scoredIdx) {
            if (chosen.length >= boardSize) break;
            if (tryAdd(entry.c)) removeSet.add(entry.idx);
        }
        // Remove selected indices from remainingQueue in reverse order
        Array.from(removeSet).sort((a, b) => b - a).forEach(i => remainingQueue.splice(i, 1));
    } else {
        while (chosen.length < boardSize && remainingQueue.length > 0) {
            const next = remainingQueue.shift();
            tryAdd(next);
        }
    }

    // Top up from fallbackPool if final board has < boardSize cards (and >= 2 cards exist)
    if (chosen.length < boardSize && fallbackPool.length >= boardSize) {
        const chosenIds = new Set(chosen.map(c => c.uid));
        const extras = useConfusable
            ? fallbackPool.filter(c => !chosenIds.has(c.uid)).sort((a, b) => confusionScore(seed, b) - confusionScore(seed, a))
            : fisherYatesShuffle(fallbackPool.filter(c => !chosenIds.has(c.uid)));
        for (const c of extras) {
            if (chosen.length >= boardSize) break;
            tryAdd(c);
        }
    }

    return chosen;
}

// ==========================================
// 3. STATS & UNIFIED KHO PHỤC THÙ SYNC
// ==========================================
function loadReflexStats() {
    const def = {
        totalAnswered: 0,
        totalCorrect: 0,
        bestCombo: 0,
        bestTime3m: 0,
        weakUids: {}, // uid -> { misses, slowCount, lastMs }
        recentRuns: []
    };
    try {
        const raw = JSON.parse(localStorage.getItem(LS_REFLEX_STATS_KEY));
        if (raw && typeof raw === 'object') {
            return { ...def, ...raw, weakUids: { ...(raw.weakUids || {}) }, recentRuns: Array.isArray(raw.recentRuns) ? raw.recentRuns : [] };
        }
    } catch (e) {}
    return def;
}

function saveReflexStats(st) {
    try { localStorage.setItem(LS_REFLEX_STATS_KEY, JSON.stringify(st)); } catch (e) {}
}

function getAllBankMistakeIds() {
    const set = new Set();
    if (typeof BANK_CONFIGS === 'undefined') return set;
    Object.values(BANK_CONFIGS).forEach(cfg => {
        try {
            const m = JSON.parse(localStorage.getItem(cfg.keys.mistakes)) || {};
            Object.keys(m).forEach(id => set.add(id));
        } catch (e) {}
    });
    return set;
}

function getAllBankTouchedIds() {
    const set = new Set();
    if (typeof BANK_CONFIGS === 'undefined') return set;
    Object.values(BANK_CONFIGS).forEach(cfg => {
        try {
            const arr = JSON.parse(localStorage.getItem(cfg.keys.touched)) || [];
            if (Array.isArray(arr)) arr.forEach(id => set.add(id));
        } catch (e) {}
    });
    return set;
}

function syncReflexMistakeToBank(card, isSlowOnly = false) {
    if (!card) return;
    // 1. Update reflex weakUids tracker
    const rStats = loadReflexStats();
    const curW = rStats.weakUids[card.uid] || { misses: 0, slowCount: 0, lastMs: 0 };
    if (isSlowOnly) curW.slowCount += 1;
    else curW.misses += 1;
    rStats.weakUids[card.uid] = curW;
    saveReflexStats(rStats);

    // 2. Sync directly into native bank's Kho Phục Thù [0/2] if card has quizId
    if (card.bankId && card.quizId && typeof BANK_CONFIGS !== 'undefined' && BANK_CONFIGS[card.bankId]) {
        const bCfg = BANK_CONFIGS[card.bankId];
        let bMap = {};
        try { bMap = JSON.parse(localStorage.getItem(bCfg.keys.mistakes)) || {}; } catch (e) { bMap = {}; }
        const prev = bMap[card.quizId];
        bMap[card.quizId] = {
            streak: 0,
            wrongCount: (prev ? prev.wrongCount : 0) + (isSlowOnly ? 0 : 1),
            flagged: true,
            lastAt: new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' })
        };
        localStorage.setItem(bCfg.keys.mistakes, JSON.stringify(bMap));

        // Keep live in-memory mistakesMap & badge synchronized when activeBank matches!
        if (typeof activeBank !== 'undefined' && activeBank === card.bankId && typeof mistakesMap !== 'undefined') {
            mistakesMap[card.quizId] = bMap[card.quizId];
            const topCnt = document.getElementById('top-mistake-count');
            if (topCnt) topCnt.textContent = Object.keys(mistakesMap).length;
        }

        // Sync to Chiến Dịch N3 Hub SRS
        if (typeof getBankDataset === 'function' && typeof syncMistakeToHubSrs === 'function') {
            const origQ = getBankDataset(card.bankId).find(q => q.id === card.quizId);
            if (origQ) syncMistakeToHubSrs(origQ, card.bankId, false);
        }
        return;
    }

    // 3. For m2trap cards (no quizId), sync directly to Chiến Dịch N3 Hub SRS!
    if (typeof LS_HUB_SRS_KEY !== 'undefined') {
        let hubSrs = [];
        try { hubSrs = JSON.parse(localStorage.getItem(LS_HUB_SRS_KEY)) || []; } catch (e) { hubSrs = []; }
        const entry = {
            id: card.uid,
            type: `Phản Xạ (${card.poolTag})`,
            title: `${card.front} → ${card.back}`,
            detail: card.tip,
            level: 0,
            nextReview: (typeof getTodayStr === 'function') ? getTodayStr() : '',
            addedAt: new Date().toLocaleDateString('vi-VN')
        };
        const idx = hubSrs.findIndex(x => x.id === card.uid);
        if (idx !== -1) hubSrs[idx] = { ...hubSrs[idx], ...entry };
        else hubSrs.unshift(entry);
        localStorage.setItem(LS_HUB_SRS_KEY, JSON.stringify(hubSrs));
    }
}

// ==========================================
// 4. POOL SELECTION & LOBBY SETUP UI
// ==========================================
function getSelectedReflexPoolCards() {
    const cat = buildReflexCatalog();
    const out = [];
    const seenUid = new Set();
    reflexConfig.pools.forEach(pid => {
        let items = cat[pid] || [];
        if (pid === 'hira') {
            if (reflexConfig.hiraFilter === 'top35') items = items.filter(x => x.isTop35);
            else if (reflexConfig.hiraFilter === 'onoma') items = items.filter(x => x.isOnoma);
        }
        items.forEach(c => {
            if (!seenUid.has(c.uid)) {
                seenUid.add(c.uid);
                out.push(c);
            }
        });
    });
    return out;
}

function preselectReflexPoolForActiveBank() {
    if (typeof activeBank === 'undefined') return;
    const map = {
        syn80: ['syn'],
        kanji240: ['kanji', 'm2trap'],
        hira35: ['hira'],
        kata78: ['kata'],
        m3_191: ['m3'],
        m5_107: ['m5']
    };
    if (map[activeBank]) {
        reflexConfig.pools = [...map[activeBank]];
    }
}

function initReflexLobbyUI(syncFromBank = false) {
    stopReflexSession();
    if (syncFromBank) preselectReflexPoolForActiveBank();
    if (!reflexKeyboardBound) {
        setupReflexKeyboardShortcuts();
        reflexKeyboardBound = true;
    }

    const setupEl = document.getElementById('reflex-setup');
    const stageEl = document.getElementById('reflex-stage');
    const resEl = document.getElementById('reflex-result');
    if (setupEl) setupEl.style.display = 'block';
    if (stageEl) stageEl.style.display = 'none';
    if (resEl) resEl.style.display = 'none';

    renderReflexSetupPanel();
}

function renderReflexSetupPanel() {
    const cat = buildReflexCatalog();
    const stats = loadReflexStats();
    const bankMistakes = getAllBankMistakeIds();

    // Update KPI ribbon
    const kpiRuns = document.getElementById('rx-kpi-total');
    const kpiCombo = document.getElementById('rx-kpi-combo');
    const kpiAcc = document.getElementById('rx-kpi-acc');
    const kpiWeak = document.getElementById('rx-kpi-weak');
    if (kpiRuns) kpiRuns.textContent = `${stats.totalAnswered} thẻ`;
    if (kpiCombo) kpiCombo.textContent = `🔥 x${stats.bestCombo}`;
    if (kpiAcc) kpiAcc.textContent = stats.totalAnswered > 0 ? `${Math.round((stats.totalCorrect / stats.totalAnswered) * 100)}%` : '--%';
    if (kpiWeak) kpiWeak.textContent = `${Object.keys(stats.weakUids || {}).length} từ`;

    // Render 7 selectable pool chips
    const grid = document.getElementById('rx-pools-grid');
    if (grid) {
        grid.innerHTML = '';
        REFLEX_POOL_META.forEach(meta => {
            const items = cat[meta.id] || [];
            const active = reflexConfig.pools.includes(meta.id);
            const mistakeCnt = items.filter(c => (c.quizId && bankMistakes.has(c.quizId)) || (stats.weakUids && stats.weakUids[c.uid])).length;
            const chip = document.createElement('button');
            chip.type = 'button';
            chip.className = `rx-pool-chip ${active ? 'active' : ''}`;
            chip.innerHTML = `
                <div style="display:flex; justify-content:space-between; align-items:center; width:100%; gap:6px;">
                    <strong style="font-size:13.5px; color:var(--hub-text);">${meta.icon} ${meta.label}</strong>
                    <span class="q-tag" style="font-size:11px;">${items.length}</span>
                </div>
                <div style="font-size:11.5px; color:var(--hub-text-sub); text-align:left;">${meta.sub}</div>
                ${mistakeCnt > 0 ? `<div style="font-size:11px; color:var(--hub-danger-text); font-weight:700;">🔥 ${mistakeCnt} từ cần xả gấp</div>` : ''}
            `;
            chip.onclick = () => toggleReflexPool(meta.id);
            grid.appendChild(chip);
        });
    }

    // Mode toggle cards
    document.getElementById('rx-mode-speed-btn')?.classList.toggle('active', reflexConfig.mode === 'speed');
    document.getElementById('rx-mode-match-btn')?.classList.toggle('active', reflexConfig.mode === 'match');

    // Conditional sub-options for Kanji & Hiragana
    const kanjiSub = document.getElementById('rx-kanji-sub-wrap');
    if (kanjiSub) kanjiSub.style.display = reflexConfig.pools.includes('kanji') ? 'flex' : 'none';
    const hiraSub = document.getElementById('rx-hira-sub-wrap');
    if (hiraSub) hiraSub.style.display = reflexConfig.pools.includes('hira') ? 'flex' : 'none';

    // Sync select & toggle controls
    const setVal = (id, val) => { const el = document.getElementById(id); if (el) el.value = val; };
    const setChk = (id, val) => { const el = document.getElementById(id); if (el) el.checked = !!val; };
    setVal('rx-speed-select', reflexConfig.speed);
    setVal('rx-dir-select', reflexConfig.direction);
    setVal('rx-length-select', reflexConfig.length);
    setVal('rx-tts-select', reflexConfig.ttsMode);
    setVal('rx-kanji-target-select', reflexConfig.kanjiTarget);
    setVal('rx-hira-filter-select', reflexConfig.hiraFilter);
    setChk('rx-opt-confusable', reflexConfig.confusable);
    setChk('rx-opt-priority', reflexConfig.prioritizeWeak);
    setChk('rx-opt-revenge-only', reflexConfig.revengeOnly);

    // Direction dropdown disabled/note hint for Pair Match (Pair Match shows both columns simultaneously)
    const dirWrap = document.getElementById('rx-dir-wrap');
    if (dirWrap) dirWrap.style.opacity = reflexConfig.mode === 'match' ? '0.55' : '1';

    // Pool count preview on Start CTA
    const selectedCards = getSelectedReflexPoolCards();
    const weakCount = selectedCards.filter(c => (c.quizId && bankMistakes.has(c.quizId)) || (stats.weakUids && stats.weakUids[c.uid])).length;
    const summaryEl = document.getElementById('rx-selected-summary');
    if (summaryEl) {
        const effCnt = reflexConfig.revengeOnly ? weakCount : selectedCards.length;
        summaryEl.innerHTML = `Đang chọn <strong>${reflexConfig.pools.length} nguồn</strong> • Kho khả dụng: <strong style="color:var(--primary);">${effCnt} thẻ</strong>${weakCount > 0 ? ` (gồm <strong style="color:var(--hub-danger-text);">${weakCount} từ yếu/sai</strong>)` : ''}`;
    }

    // Recent runs log
    const logEl = document.getElementById('rx-recent-runs');
    if (logEl) {
        if (!stats.recentRuns || stats.recentRuns.length === 0) {
            logEl.innerHTML = '<div style="font-size:12.5px; color:var(--hub-text-sub); text-align:center; padding:10px;">Chưa có kỷ lục phản xạ nào — bấm Bắt Đầu ngay để thiết lập kỷ lục đầu tiên!</div>';
        } else {
            logEl.innerHTML = stats.recentRuns.slice(0, 8).map(r => `
                <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:6px; padding:8px 12px; border-radius:9px; background:var(--hub-surface-2); border:1px solid var(--hub-border); font-size:12.5px;">
                    <div>
                        <strong style="color:var(--hub-text);">${r.modeIcon} ${r.poolsLabel}</strong>
                        <span class="q-tag" style="margin-left:5px; font-size:10.5px;">${r.speedLabel}</span>
                        <span style="color:var(--hub-text-sub); margin-left:6px;">🕒 ${r.time}</span>
                    </div>
                    <div style="display:flex; align-items:center; gap:8px;">
                        <span style="color:var(--hub-warn-text); font-weight:700;">🔥 x${r.maxCombo}</span>
                        <span style="color:var(--primary); font-weight:700;">⚡ ${r.avgSec}s/từ</span>
                        <span class="score-badge ${r.pct >= 85 ? 'passed' : ''}">${r.correct}/${r.total} (${r.pct}%)</span>
                    </div>
                </div>
            `).join('');
        }
    }
}

function toggleReflexPool(poolId) {
    const idx = reflexConfig.pools.indexOf(poolId);
    if (idx !== -1) {
        if (reflexConfig.pools.length === 1) return; // Keep at least 1 pool selected
        reflexConfig.pools.splice(idx, 1);
    } else {
        reflexConfig.pools.push(poolId);
    }
    renderReflexSetupPanel();
}

function selectAllReflexPools() {
    reflexConfig.pools = REFLEX_POOL_META.map(m => m.id);
    renderReflexSetupPanel();
}

function selectReflexMode(mode) {
    reflexConfig.mode = mode === 'match' ? 'match' : 'speed';
    renderReflexSetupPanel();
}

function updateReflexConfigFromUI() {
    const gv = (id, fb) => { const el = document.getElementById(id); return el ? el.value : fb; };
    const gc = (id, fb) => { const el = document.getElementById(id); return el ? !!el.checked : fb; };
    reflexConfig.speed = gv('rx-speed-select', reflexConfig.speed);
    reflexConfig.direction = gv('rx-dir-select', reflexConfig.direction);
    reflexConfig.length = gv('rx-length-select', reflexConfig.length);
    reflexConfig.ttsMode = gv('rx-tts-select', reflexConfig.ttsMode);
    reflexConfig.kanjiTarget = gv('rx-kanji-target-select', reflexConfig.kanjiTarget);
    reflexConfig.hiraFilter = gv('rx-hira-filter-select', reflexConfig.hiraFilter);
    reflexConfig.confusable = gc('rx-opt-confusable', true);
    reflexConfig.prioritizeWeak = gc('rx-opt-priority', true);
    reflexConfig.revengeOnly = gc('rx-opt-revenge-only', false);
    renderReflexSetupPanel();
}

// ==========================================
// 5. LAUNCH & SESSION LIFECYCLE
// ==========================================
function buildPrioritizedQueue(cards, targetCount) {
    const bankMistakes = getAllBankMistakeIds();
    const bankTouched = getAllBankTouchedIds();
    const stats = loadReflexStats();
    const weakMap = stats.weakUids || {};

    let working = [...cards];
    if (reflexConfig.revengeOnly) {
        working = working.filter(c => (c.quizId && bankMistakes.has(c.quizId)) || weakMap[c.uid]);
    }
    if (working.length === 0) return [];

    if (reflexConfig.prioritizeWeak) {
        // Tier 1: Mistakes / weak in reflex; Tier 2: Untouched; Tier 3: High freq; Tier 4: Rest
        const t1 = [], t2 = [], t3 = [], t4 = [];
        working.forEach(c => {
            const isMist = (c.quizId && bankMistakes.has(c.quizId)) || !!weakMap[c.uid];
            const isUntouched = c.quizId ? !bankTouched.has(c.quizId) : false;
            if (isMist) t1.push(c);
            else if (isUntouched) t2.push(c);
            else if ((c.freq || 0) >= 2) t3.push(c);
            else t4.push(c);
        });
        working = [
            ...fisherYatesShuffle(t1),
            ...fisherYatesShuffle(t2),
            ...fisherYatesShuffle(t3),
            ...fisherYatesShuffle(t4)
        ];
    } else {
        working = fisherYatesShuffle(working);
    }

    if (targetCount > 0) return working.slice(0, Math.min(targetCount, working.length));
    return working;
}

function stopReflexSession() {
    if (!reflexSession) return;
    if (reflexSession.tickTimer) clearInterval(reflexSession.tickTimer);
    if (reflexSession.advanceTimeout) clearTimeout(reflexSession.advanceTimeout);
    reflexSession.tickTimer = null;
    reflexSession.advanceTimeout = null;
    reflexSession.finished = true;
}

function startReflexArena(customCardsOverride = null) {
    stopReflexSession();
    const allSelected = customCardsOverride || getSelectedReflexPoolCards();
    const isTimeAttack = !customCardsOverride && reflexConfig.length === 'time3m';
    const targetCount = customCardsOverride ? customCardsOverride.length : (isTimeAttack ? 0 : parseInt(reflexConfig.length, 10) || 40);
    const queue = customCardsOverride ? fisherYatesShuffle([...customCardsOverride]) : buildPrioritizedQueue(allSelected, targetCount);

    if (queue.length < 4) {
        alert('Cần tối thiểu 4 thẻ khả dụng để chạy Phòng Phản Xạ! Hãy tắt "Chỉ Phục Thù" hoặc chọn thêm nguồn từ nhé.');
        return;
    }

    const preset = REFLEX_SPEED_PRESETS[reflexConfig.speed] || REFLEX_SPEED_PRESETS.normal;
    const poolsLabel = customCardsOverride
        ? `🔥 Tái Chiến Nhóm Yếu (${queue.length} từ)`
        : (reflexConfig.pools.length === REFLEX_POOL_META.length
            ? '🔥 Tổng Hợp 7 Nguồn'
            : reflexConfig.pools.map(id => REFLEX_POOL_META.find(m => m.id === id)?.label || id).join(' + '));

    reflexSession = {
        mode: reflexConfig.mode,
        preset,
        poolsLabel,
        isTimeAttack,
        globalTimeLeftMs: isTimeAttack ? 180000 : null,
        candidatePool: allSelected.length >= 4 ? allSelected : queue,
        queue: queue.map(c => ({ card: c, isRequeue: false, requeueTimes: 0 })),
        cursor: 0,
        boardNum: 0,
        paused: false,
        locked: false,
        finished: false,
        tickTimer: null,
        advanceTimeout: null,
        lastTickAt: Date.now(),
        stepLimitMs: reflexConfig.mode === 'match' ? preset.boardMs : preset.cardMs,
        stepRemainingMs: reflexConfig.mode === 'match' ? preset.boardMs : preset.cardMs,
        stepStartedAt: Date.now(),
        // Live metrics
        answeredCount: 0,
        correctCount: 0,
        wrongCount: 0,
        combo: 0,
        maxCombo: 0,
        totalResponseMs: 0,
        missedMap: new Map(),  // uid -> { card, reason }
        slowMap: new Map(),    // uid -> { card, ms }
        matchRequeueCounts: {},
        // Current active item state
        currentSpeedItem: null,
        currentBoard: null,
        selectedLeftIdx: null,
        selectedRightIdx: null
    };

    document.getElementById('reflex-setup').style.display = 'none';
    document.getElementById('reflex-result').style.display = 'none';
    document.getElementById('reflex-stage').style.display = 'block';
    document.getElementById('rx-speed-arena').style.display = reflexSession.mode === 'speed' ? 'block' : 'none';
    document.getElementById('rx-match-arena').style.display = reflexSession.mode === 'match' ? 'block' : 'none';
    document.getElementById('rx-stage-title').textContent = `${reflexSession.mode === 'speed' ? '⚡ Bắn Tốc Độ' : '🔗 Nối Cặp Siêu Tốc'} • ${poolsLabel}`;
    document.getElementById('rx-pause-btn').innerHTML = '<i class="fa-solid fa-pause"></i> Tạm dừng (Space)';

    if (reflexSession.mode === 'speed') {
        renderNextSpeedCard();
    } else {
        renderNextMatchBoard();
    }
    startReflexTickLoop();
}

function toggleReflexPause() {
    if (!reflexSession || reflexSession.finished) return;
    reflexSession.paused = !reflexSession.paused;
    reflexSession.lastTickAt = Date.now();
    const btn = document.getElementById('rx-pause-btn');
    const overlay = document.getElementById('rx-pause-banner');
    if (btn) {
        btn.innerHTML = reflexSession.paused
            ? '<i class="fa-solid fa-play"></i> Tiếp tục (Space)'
            : '<i class="fa-solid fa-pause"></i> Tạm dừng (Space)';
        btn.classList.toggle('warn', reflexSession.paused);
    }
    if (overlay) overlay.style.display = reflexSession.paused ? 'flex' : 'none';
}

function startReflexTickLoop() {
    if (!reflexSession) return;
    if (reflexSession.tickTimer) clearInterval(reflexSession.tickTimer);
    reflexSession.lastTickAt = Date.now();

    reflexSession.tickTimer = setInterval(() => {
        if (!reflexSession || reflexSession.finished) return;
        const now = Date.now();
        const dt = now - reflexSession.lastTickAt;
        reflexSession.lastTickAt = now;

        if (reflexSession.paused) return;

        // Global 3-minute countdown
        if (reflexSession.isTimeAttack) {
            reflexSession.globalTimeLeftMs -= dt;
            if (reflexSession.globalTimeLeftMs <= 0) {
                reflexSession.globalTimeLeftMs = 0;
                updateReflexHud();
                finishReflexSession();
                return;
            }
        }

        if (!reflexSession.locked) {
            reflexSession.stepRemainingMs -= dt;
            updateReflexTimerBar();
            if (reflexSession.stepRemainingMs <= 0) {
                reflexSession.stepRemainingMs = 0;
                updateReflexTimerBar();
                if (reflexSession.mode === 'speed') handleSpeedTimeout();
                else handleMatchBoardTimeout();
            }
        }
        updateReflexHud();
    }, 50);
}

function updateReflexTimerBar() {
    if (!reflexSession) return;
    const bar = document.getElementById('rx-timer-bar-fill');
    const txt = document.getElementById('rx-timer-sec-txt');
    const pct = Math.max(0, Math.min(100, (reflexSession.stepRemainingMs / reflexSession.stepLimitMs) * 100));
    if (bar) {
        bar.style.width = `${pct}%`;
        bar.classList.remove('rx-bar-warn', 'rx-bar-danger');
        if (pct <= 28) bar.classList.add('rx-bar-danger');
        else if (pct <= 55) bar.classList.add('rx-bar-warn');
    }
    if (txt) txt.textContent = `${(Math.max(0, reflexSession.stepRemainingMs) / 1000).toFixed(1)}s`;
}

function updateReflexHud() {
    if (!reflexSession) return;
    const progEl = document.getElementById('rx-hud-progress');
    const comboEl = document.getElementById('rx-hud-combo');
    const scoreEl = document.getElementById('rx-hud-score');
    const avgEl = document.getElementById('rx-hud-avg');

    if (progEl) {
        if (reflexSession.isTimeAttack) {
            const s = Math.ceil((reflexSession.globalTimeLeftMs || 0) / 1000);
            const mm = String(Math.floor(s / 60)).padStart(2, '0');
            const ss = String(s % 60).padStart(2, '0');
            progEl.textContent = `⏱️ ${mm}:${ss} • ${reflexSession.answeredCount} từ`;
        } else if (reflexSession.mode === 'speed') {
            progEl.textContent = `Thẻ ${Math.min(reflexSession.cursor + 1, reflexSession.queue.length)} / ${reflexSession.queue.length}`;
        } else {
            progEl.textContent = `Bảng #${reflexSession.boardNum} • Còn ${reflexSession.queue.length} thẻ`;
        }
    }
    if (comboEl) {
        comboEl.textContent = `🔥 x${reflexSession.combo}`;
        comboEl.classList.toggle('hot', reflexSession.combo >= 5);
    }
    if (scoreEl) scoreEl.innerHTML = `<span style="color:var(--hub-ok-text);">✅ ${reflexSession.correctCount}</span> • <span style="color:var(--hub-danger-text);">❌ ${reflexSession.wrongCount}</span>`;
    if (avgEl) {
        const avg = reflexSession.answeredCount > 0 ? (reflexSession.totalResponseMs / reflexSession.answeredCount / 1000).toFixed(1) : '0.0';
        avgEl.textContent = `⚡ ${avg}s/từ`;
    }
}

// ==========================================
// 6. MODE A: ⚡ BẮN TỐC ĐỘ (1-OF-4 AUTO-RUN)
// ==========================================
function renderNextSpeedCard() {
    if (!reflexSession || reflexSession.finished) return;
    if (reflexSession.cursor >= reflexSession.queue.length) {
        if (reflexSession.isTimeAttack) {
            // Refill queue cleanly for continuous 3-minute sprint!
            const fresh = fisherYatesShuffle([...reflexSession.candidatePool]);
            fresh.forEach(c => reflexSession.queue.push({ card: c, isRequeue: false, requeueTimes: 0 }));
        } else {
            finishReflexSession();
            return;
        }
    }

    const entry = reflexSession.queue[reflexSession.cursor];
    const card = entry.card;
    const isReversed = reflexConfig.direction === 'reverse'
        ? true
        : (reflexConfig.direction === 'mixed' ? Math.random() < 0.5 : false);

    const sides = getCardSides(card, isReversed);
    const distractors = pickConfusableDistractors(card, reflexSession.candidatePool, isReversed, 3, reflexConfig.confusable);
    const options = fisherYatesShuffle([
        { text: sides.answerText, uid: card.uid, isCorrect: true, card },
        ...distractors
    ]);
    const correctIdx = options.findIndex(o => o.isCorrect);

    reflexSession.currentSpeedItem = { entry, card, isReversed, sides, options, correctIdx };
    reflexSession.locked = false;
    reflexSession.stepLimitMs = reflexSession.preset.cardMs;
    reflexSession.stepRemainingMs = reflexSession.preset.cardMs;
    reflexSession.stepStartedAt = Date.now();
    reflexSession.lastTickAt = Date.now();

    // Render Card DOM
    document.getElementById('rx-card-pool-badge').textContent = `${card.poolTag} • ${sides.promptKind}`;
    const reqBadge = document.getElementById('rx-card-requeue-badge');
    if (reqBadge) reqBadge.style.display = entry.isRequeue ? 'inline-flex' : 'none';
    const promptEl = document.getElementById('rx-speed-prompt');
    promptEl.textContent = sides.prompt;
    promptEl.classList.toggle('long-prompt', sides.prompt.length > 18);

    const fb = document.getElementById('rx-speed-feedback');
    fb.style.display = 'none';
    fb.className = 'rx-feedback-strip';
    fb.innerHTML = '';

    const flagBtn = document.getElementById('rx-flag-speed-btn');
    if (flagBtn) {
        flagBtn.classList.remove('warn');
        flagBtn.innerHTML = '<i class="fa-regular fa-flag"></i> Cờ (F)';
    }

    const optsBox = document.getElementById('rx-speed-options');
    optsBox.innerHTML = '';
    options.forEach((opt, i) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'rx-opt-btn';
        btn.dataset.idx = String(i);
        btn.innerHTML = `<span class="opt-key">${i + 1}</span><span class="rx-opt-txt">${opt.text}</span>`;
        btn.onclick = () => handleSpeedAnswer(i);
        optsBox.appendChild(btn);
    });

    updateReflexTimerBar();
    updateReflexHud();

    // Optional On-Show Auto-TTS (only when prompt is Japanese so we never spoil Vietnamese->JP reverse!)
    if (reflexConfig.ttsMode === 'on_show' && sides.ttsShow && typeof speakJapanese === 'function') {
        speakJapanese(sides.ttsShow, 1.05);
    }
}

function handleSpeedAnswer(chosenIdx) {
    if (!reflexSession || reflexSession.finished || reflexSession.locked || reflexSession.paused) return;
    const item = reflexSession.currentSpeedItem;
    if (!item) return;

    reflexSession.locked = true;
    const elapsedMs = Math.max(150, reflexSession.stepLimitMs - reflexSession.stepRemainingMs);
    const isCorrect = chosenIdx === item.correctIdx;
    const isSlow = isCorrect && (elapsedMs / reflexSession.stepLimitMs) > 0.75;

    reflexSession.answeredCount += 1;
    reflexSession.totalResponseMs += elapsedMs;

    const btns = document.querySelectorAll('#rx-speed-options .rx-opt-btn');
    btns.forEach((b, i) => {
        b.disabled = true;
        if (i === item.correctIdx) b.classList.add('correct');
        else if (i === chosenIdx) b.classList.add('wrong');
    });

    const fb = document.getElementById('rx-speed-feedback');
    if (isCorrect) {
        reflexSession.correctCount += 1;
        reflexSession.combo += 1;
        if (reflexSession.combo > reflexSession.maxCombo) reflexSession.maxCombo = reflexSession.combo;
        if (isSlow && !reflexSession.missedMap.has(item.card.uid)) {
            reflexSession.slowMap.set(item.card.uid, { card: item.card, ms: elapsedMs });
        }
        fb.className = 'rx-feedback-strip is-ok';
        fb.innerHTML = `<strong>✅ Chuẩn! (${(elapsedMs / 1000).toFixed(1)}s${isSlow ? ' • 🐢 Hơi chậm' : ''})</strong> — ${item.card.tip}`;
    } else {
        reflexSession.wrongCount += 1;
        reflexSession.combo = 0;
        reflexSession.missedMap.set(item.card.uid, { card: item.card, reason: 'Chọn nhầm' });
        syncReflexMistakeToBank(item.card, false);
        requeueCardInSpeedSession(item.entry);
        fb.className = 'rx-feedback-strip is-bad';
        fb.innerHTML = `<strong>❌ Nhầm! Đáp án: ${item.sides.answerText}</strong><div style="margin-top:3px;">${item.card.tip}</div><div style="font-size:11.5px; margin-top:3px; opacity:0.9;">🔁 Tự chèn nhắc lại sau 3–4 thẻ & đã lưu Kho Phục Thù [0/2]</div>`;
    }
    fb.style.display = 'block';
    updateReflexHud();

    if (reflexConfig.ttsMode === 'after' && item.sides.ttsAfter && typeof speakJapanese === 'function') {
        speakJapanese(item.sides.ttsAfter, 1.02);
    }

    scheduleNextSpeedAdvance(isCorrect ? reflexSession.preset.okDelayMs : reflexSession.preset.badDelayMs);
}

function handleSpeedTimeout() {
    if (!reflexSession || reflexSession.finished || reflexSession.locked) return;
    const item = reflexSession.currentSpeedItem;
    if (!item) return;

    reflexSession.locked = true;
    reflexSession.answeredCount += 1;
    reflexSession.wrongCount += 1;
    reflexSession.combo = 0;
    reflexSession.totalResponseMs += reflexSession.stepLimitMs;
    reflexSession.missedMap.set(item.card.uid, { card: item.card, reason: 'Hết giờ' });
    syncReflexMistakeToBank(item.card, false);
    requeueCardInSpeedSession(item.entry);

    const btns = document.querySelectorAll('#rx-speed-options .rx-opt-btn');
    btns.forEach((b, i) => {
        b.disabled = true;
        if (i === item.correctIdx) b.classList.add('correct');
    });

    const fb = document.getElementById('rx-speed-feedback');
    fb.className = 'rx-feedback-strip is-bad';
    fb.innerHTML = `<strong>⏰ Hết giờ! Đáp án: ${item.sides.answerText}</strong><div style="margin-top:3px;">${item.card.tip}</div><div style="font-size:11.5px; margin-top:3px; opacity:0.9;">🔁 Tự chèn nhắc lại sau 3–4 thẻ & đã lưu Kho Phục Thù [0/2]</div>`;
    fb.style.display = 'block';
    updateReflexHud();

    if (reflexConfig.ttsMode !== 'off' && item.sides.ttsAfter && typeof speakJapanese === 'function') {
        speakJapanese(item.sides.ttsAfter, 1.0);
    }

    scheduleNextSpeedAdvance(reflexSession.preset.badDelayMs);
}

function requeueCardInSpeedSession(entry) {
    if (!reflexSession || entry.requeueTimes >= 2) return; // Cap 2 requeues/session to avoid infinite loop
    const insertAt = Math.min(reflexSession.queue.length, reflexSession.cursor + 4);
    reflexSession.queue.splice(insertAt, 0, {
        card: entry.card,
        isRequeue: true,
        requeueTimes: entry.requeueTimes + 1
    });
}

function scheduleNextSpeedAdvance(delayMs) {
    if (!reflexSession) return;
    if (reflexSession.advanceTimeout) clearTimeout(reflexSession.advanceTimeout);
    reflexSession.advanceTimeout = setTimeout(() => {
        if (!reflexSession || reflexSession.finished) return;
        if (reflexSession.paused) {
            // Wait gently while paused
            scheduleNextSpeedAdvance(200);
            return;
        }
        reflexSession.cursor += 1;
        renderNextSpeedCard();
    }, delayMs);
}

function flagCurrentSpeedCard() {
    if (!reflexSession || reflexSession.mode !== 'speed' || !reflexSession.currentSpeedItem) return;
    const card = reflexSession.currentSpeedItem.card;
    reflexSession.missedMap.set(card.uid, { card, reason: 'Gắn cờ 🚩' });
    syncReflexMistakeToBank(card, false);
    const btn = document.getElementById('rx-flag-speed-btn');
    if (btn) {
        btn.classList.add('warn');
        btn.innerHTML = '<i class="fa-solid fa-flag"></i> Đã lưu kho 🚩';
    }
}

function speakCurrentSpeedCard() {
    if (!reflexSession || !reflexSession.currentSpeedItem) return;
    const t = reflexSession.currentSpeedItem.card.tts;
    if (t && typeof speakJapanese === 'function') speakJapanese(t, 0.95);
}

// ==========================================
// 7. MODE B: 🔗 NỐI CẶP SIÊU TỐC (5 PAIRS / BOARD)
// ==========================================
function renderNextMatchBoard() {
    if (!reflexSession || reflexSession.finished) return;
    if (reflexSession.queue.length === 0) {
        if (reflexSession.isTimeAttack) {
            fisherYatesShuffle([...reflexSession.candidatePool]).forEach(c =>
                reflexSession.queue.push({ card: c, isRequeue: false, requeueTimes: 0 })
            );
        } else {
            finishReflexSession();
            return;
        }
    }

    const rawCardsQueue = reflexSession.queue.map(e => e.card);
    const boardCards = pickConfusableBoard(rawCardsQueue, reflexSession.candidatePool, 5, reflexConfig.confusable);
    // Rebuild reflexSession.queue from remaining rawCardsQueue
    const pickedUids = new Set(boardCards.map(c => c.uid));
    let removed = 0;
    const nextQ = [];
    for (const e of reflexSession.queue) {
        if (pickedUids.has(e.card.uid) && removed < boardCards.length) {
            pickedUids.delete(e.card.uid);
            removed++;
        } else {
            nextQ.push(e);
        }
    }
    reflexSession.queue = nextQ;

    if (boardCards.length < 2) {
        finishReflexSession();
        return;
    }

    reflexSession.boardNum += 1;
    const leftItems = fisherYatesShuffle(boardCards.map(card => ({
        uid: card.uid,
        text: getCardSides(card, false).prompt,
        tag: card.poolTag,
        card,
        matched: false
    })));
    const rightItems = fisherYatesShuffle(boardCards.map(card => ({
        uid: card.uid,
        text: getCardSides(card, false).answerText,
        card,
        matched: false
    })));

    reflexSession.currentBoard = {
        leftItems,
        rightItems,
        matchedCount: 0,
        totalPairs: boardCards.length,
        missedUidsOnBoard: new Set(),
        lastMatchAt: Date.now()
    };
    reflexSession.selectedLeftIdx = null;
    reflexSession.selectedRightIdx = null;
    reflexSession.locked = false;
    reflexSession.stepLimitMs = reflexSession.preset.boardMs;
    reflexSession.stepRemainingMs = reflexSession.preset.boardMs;
    reflexSession.lastTickAt = Date.now();

    const fb = document.getElementById('rx-match-feedback');
    if (fb) {
        fb.style.display = 'none';
        fb.innerHTML = '';
    }

    renderMatchBoardDOM();
    updateReflexTimerBar();
    updateReflexHud();
}

function renderMatchBoardDOM() {
    if (!reflexSession || !reflexSession.currentBoard) return;
    const b = reflexSession.currentBoard;
    const leftCol = document.getElementById('rx-match-left-col');
    const rightCol = document.getElementById('rx-match-right-col');
    const rightKeys = ['Q', 'W', 'E', 'R', 'T'];
    if (!leftCol || !rightCol) return;

    leftCol.innerHTML = '';
    b.leftItems.forEach((it, idx) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.id = `rx-ml-${idx}`;
        btn.className = `rx-match-tile ${it.matched ? 'matched' : ''} ${reflexSession.selectedLeftIdx === idx ? 'selected' : ''}`;
        btn.disabled = it.matched;
        btn.innerHTML = `<span class="opt-key">${idx + 1}</span><span class="rx-match-txt">${it.text}</span>`;
        btn.onclick = () => selectMatchSide('left', idx);
        leftCol.appendChild(btn);
    });

    rightCol.innerHTML = '';
    b.rightItems.forEach((it, idx) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.id = `rx-mr-${idx}`;
        btn.className = `rx-match-tile right-tile ${it.matched ? 'matched' : ''} ${reflexSession.selectedRightIdx === idx ? 'selected' : ''}`;
        btn.disabled = it.matched;
        btn.innerHTML = `<span class="opt-key">${rightKeys[idx] || idx + 1}</span><span class="rx-match-txt">${it.text}</span>`;
        btn.onclick = () => selectMatchSide('right', idx);
        rightCol.appendChild(btn);
    });
}

function selectMatchSide(side, idx) {
    if (!reflexSession || reflexSession.finished || reflexSession.locked || reflexSession.paused || !reflexSession.currentBoard) return;
    const b = reflexSession.currentBoard;
    if (side === 'left') {
        if (!b.leftItems[idx] || b.leftItems[idx].matched) return;
        reflexSession.selectedLeftIdx = (reflexSession.selectedLeftIdx === idx) ? null : idx;
    } else {
        if (!b.rightItems[idx] || b.rightItems[idx].matched) return;
        reflexSession.selectedRightIdx = (reflexSession.selectedRightIdx === idx) ? null : idx;
    }

    if (reflexSession.selectedLeftIdx !== null && reflexSession.selectedRightIdx !== null) {
        evaluateMatchPair(reflexSession.selectedLeftIdx, reflexSession.selectedRightIdx);
    } else {
        renderMatchBoardDOM();
    }
}

function evaluateMatchPair(lIdx, rIdx) {
    const b = reflexSession.currentBoard;
    const lItem = b.leftItems[lIdx];
    const rItem = b.rightItems[rIdx];
    const isMatch = lItem.uid === rItem.uid;
    const now = Date.now();
    const pairMs = Math.max(250, now - b.lastMatchAt);

    if (isMatch) {
        lItem.matched = true;
        rItem.matched = true;
        b.matchedCount += 1;
        b.lastMatchAt = now;
        reflexSession.answeredCount += 1;
        reflexSession.correctCount += 1;
        reflexSession.combo += 1;
        if (reflexSession.combo > reflexSession.maxCombo) reflexSession.maxCombo = reflexSession.combo;
        reflexSession.totalResponseMs += pairMs;

        reflexSession.selectedLeftIdx = null;
        reflexSession.selectedRightIdx = null;
        renderMatchBoardDOM();

        const fb = document.getElementById('rx-match-feedback');
        if (fb) {
            fb.className = 'rx-feedback-strip is-ok';
            fb.innerHTML = `<strong>✅ ${lItem.text} ＝ ${rItem.text}</strong> — ${lItem.card.meaningVi}`;
            fb.style.display = 'block';
        }
        if (reflexConfig.ttsMode !== 'off' && lItem.card.tts && typeof speakJapanese === 'function') {
            speakJapanese(lItem.card.tts, 1.08);
        }
        updateReflexHud();

        if (b.matchedCount >= b.totalPairs) {
            reflexSession.locked = true;
            scheduleNextMatchBoard(750);
        }
    } else {
        // Shake red & record mistake
        reflexSession.wrongCount += 1;
        reflexSession.combo = 0;
        if (!b.missedUidsOnBoard.has(lItem.uid)) {
            b.missedUidsOnBoard.add(lItem.uid);
            reflexSession.missedMap.set(lItem.uid, { card: lItem.card, reason: 'Ghép nhầm cặp' });
            syncReflexMistakeToBank(lItem.card, false);
            const curRq = reflexSession.matchRequeueCounts[lItem.uid] || 0;
            if (curRq < 2) {
                reflexSession.matchRequeueCounts[lItem.uid] = curRq + 1;
                reflexSession.queue.unshift({ card: lItem.card, isRequeue: true, requeueTimes: curRq + 1 });
            }
        }
        const lBtn = document.getElementById(`rx-ml-${lIdx}`);
        const rBtn = document.getElementById(`rx-mr-${rIdx}`);
        if (lBtn) lBtn.classList.add('shake-bad');
        if (rBtn) rBtn.classList.add('shake-bad');

        const fb = document.getElementById('rx-match-feedback');
        if (fb) {
            fb.className = 'rx-feedback-strip is-bad';
            fb.innerHTML = `<strong>❌ Chưa khớp!</strong> Thử phân biệt kỹ <strong>${lItem.text}</strong> nhé (đã đưa vào Kho Phục Thù [0/2]).`;
            fb.style.display = 'block';
        }

        reflexSession.selectedLeftIdx = null;
        reflexSession.selectedRightIdx = null;
        updateReflexHud();
        setTimeout(() => {
            if (!reflexSession || reflexSession.finished) return;
            renderMatchBoardDOM();
        }, 360);
    }
}

function handleMatchBoardTimeout() {
    if (!reflexSession || reflexSession.finished || reflexSession.locked || !reflexSession.currentBoard) return;
    reflexSession.locked = true;
    reflexSession.combo = 0;
    const b = reflexSession.currentBoard;
    const missedPairs = b.leftItems.filter(it => !it.matched);
    missedPairs.forEach(it => {
        reflexSession.answeredCount += 1;
        reflexSession.wrongCount += 1;
        reflexSession.totalResponseMs += Math.round(reflexSession.stepLimitMs / b.totalPairs);
        reflexSession.missedMap.set(it.uid, { card: it.card, reason: 'Hết giờ bảng' });
        syncReflexMistakeToBank(it.card, false);
        const curRq = reflexSession.matchRequeueCounts[it.uid] || 0;
        if (curRq < 2) {
            reflexSession.matchRequeueCounts[it.uid] = curRq + 1;
            reflexSession.queue.unshift({ card: it.card, isRequeue: true, requeueTimes: curRq + 1 });
        }
    });

    const fb = document.getElementById('rx-match-feedback');
    if (fb) {
        const recap = missedPairs.map(it => `<strong>${it.text}</strong> → ${getCardSides(it.card, false).answerText}`).join(' &nbsp;|&nbsp; ');
        fb.className = 'rx-feedback-strip is-bad';
        fb.innerHTML = `<strong>⏰ Hết giờ bảng! Các cặp còn lại:</strong><div style="margin-top:4px;">${recap}</div><div style="font-size:11.5px; margin-top:3px;">🔁 Đã đẩy sang bảng sau & Kho Phục Thù [0/2]</div>`;
        fb.style.display = 'block';
    }
    updateReflexHud();
    scheduleNextMatchBoard(2100);
}

function scheduleNextMatchBoard(delayMs) {
    if (!reflexSession) return;
    if (reflexSession.advanceTimeout) clearTimeout(reflexSession.advanceTimeout);
    reflexSession.advanceTimeout = setTimeout(() => {
        if (!reflexSession || reflexSession.finished) return;
        if (reflexSession.paused) {
            scheduleNextMatchBoard(200);
            return;
        }
        renderNextMatchBoard();
    }, delayMs);
}

// ==========================================
// 8. FINISH, SUMMARY & KEYBOARD SHORTCUTS
// ==========================================
function finishReflexSession() {
    if (!reflexSession || reflexSession.finished) return;
    stopReflexSession();

    const s = reflexSession;
    const total = Math.max(1, s.answeredCount);
    const pct = Math.round((s.correctCount / total) * 100);
    const avgSec = (s.totalResponseMs / total / 1000).toFixed(2);

    // Save persistent records
    const stats = loadReflexStats();
    const isNewComboRecord = s.maxCombo > stats.bestCombo && s.maxCombo >= 5;
    stats.totalAnswered += s.answeredCount;
    stats.totalCorrect += s.correctCount;
    stats.bestCombo = Math.max(stats.bestCombo, s.maxCombo);
    if (s.isTimeAttack) stats.bestTime3m = Math.max(stats.bestTime3m || 0, s.correctCount);
    if (s.answeredCount > 0) {
        stats.recentRuns.unshift({
            time: new Date().toLocaleString('vi-VN', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' }),
            modeIcon: s.mode === 'speed' ? '⚡' : '🔗',
            poolsLabel: s.poolsLabel,
            speedLabel: s.preset.label,
            correct: s.correctCount,
            total: s.answeredCount,
            pct,
            avgSec,
            maxCombo: s.maxCombo
        });
        stats.recentRuns = stats.recentRuns.slice(0, 20);
    }
    saveReflexStats(stats);

    if (typeof addHubXP === 'function' && s.correctCount > 0) {
        addHubXP(s.correctCount * 3);
    }

    // Render Result View
    document.getElementById('reflex-stage').style.display = 'none';
    document.getElementById('reflex-setup').style.display = 'none';
    document.getElementById('reflex-result').style.display = 'block';

    document.getElementById('rx-res-headline').textContent = pct >= 90
        ? `🏆 Phản xạ quá bén! (${pct}% • ${avgSec}s/từ)`
        : (pct >= 70 ? `🔥 Tốc độ tốt! Lọc sạch nhóm từ sai/chậm bên dưới nhé.` : `⚡ Đã bắt sống ổ từ dễ nhầm — Bắn lại ngay nhóm yếu để khóa trí nhớ!`);
    document.getElementById('rx-res-sub').textContent = `${s.poolsLabel} • ${s.preset.label}${isNewComboRecord ? ' • 🎉 KỶ LỤC COMBO MỚI!' : ''}`;
    document.getElementById('rx-res-score').textContent = `${s.correctCount} / ${s.answeredCount} (${pct}%)`;
    document.getElementById('rx-res-speed').textContent = `${avgSec} giây / từ`;
    document.getElementById('rx-res-combo').textContent = `🔥 x${s.maxCombo}`;

    const missedArr = Array.from(s.missedMap.values());
    const slowArr = Array.from(s.slowMap.values());
    const retryWeakBtn = document.getElementById('rx-retry-weak-btn');
    const pushSlowBtn = document.getElementById('rx-push-slow-btn');
    if (retryWeakBtn) retryWeakBtn.style.display = (missedArr.length + slowArr.length) >= 4 ? 'inline-flex' : 'none';
    if (pushSlowBtn) pushSlowBtn.style.display = slowArr.length > 0 ? 'inline-flex' : 'none';

    const missedBox = document.getElementById('rx-res-missed-list');
    if (missedBox) {
        if (missedArr.length === 0) {
            missedBox.innerHTML = '<div style="padding:14px; text-align:center; border-radius:10px; background:var(--hub-ok-bg); color:var(--hub-ok-text); font-weight:700;">✨ Sạch bong không sai từ nào trong hiệp này!</div>';
        } else {
            missedBox.innerHTML = missedArr.map(({ card, reason }) => {
                const safeTts = (card.tts || '').replace(/'/g, "\\'");
                return `
                    <div class="rx-res-row is-bad">
                        <div style="flex:1; min-width:0;">
                            <div style="display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
                                <span class="q-tag">${card.poolTag}</span>
                                <span class="freq-pill">${reason}</span>
                                <strong style="font-size:16px; color:var(--hub-text);">${card.front}</strong>
                                <span style="color:var(--primary); font-weight:800;">→ ${getCardSides(card, false).answerText}</span>
                            </div>
                            <div style="font-size:12.5px; color:var(--hub-text-sub); margin-top:4px;">💡 ${card.tip}</div>
                        </div>
                        ${safeTts ? `<button class="btn-pill" style="padding:5px 9px;" onclick="speakJapanese('${safeTts}')"><i class="fa-solid fa-volume-high"></i></button>` : ''}
                    </div>
                `;
            }).join('');
        }
    }

    const slowWrap = document.getElementById('rx-res-slow-wrap');
    const slowBox = document.getElementById('rx-res-slow-list');
    if (slowWrap && slowBox) {
        if (slowArr.length === 0) {
            slowWrap.style.display = 'none';
        } else {
            slowWrap.style.display = 'block';
            slowBox.innerHTML = slowArr.map(({ card, ms }) => {
                const safeTts = (card.tts || '').replace(/'/g, "\\'");
                return `
                    <div class="rx-res-row is-slow">
                        <div style="flex:1; min-width:0;">
                            <div style="display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
                                <span class="tier-pill core">🐢 ${(ms / 1000).toFixed(1)}s</span>
                                <strong style="font-size:15.5px; color:var(--hub-text);">${card.front}</strong>
                                <span style="color:var(--primary); font-weight:700;">→ ${getCardSides(card, false).answerText}</span>
                            </div>
                            <div style="font-size:12.5px; color:var(--hub-text-sub); margin-top:3px;">💡 ${card.tip}</div>
                        </div>
                        ${safeTts ? `<button class="btn-pill" style="padding:5px 9px;" onclick="speakJapanese('${safeTts}')"><i class="fa-solid fa-volume-high"></i></button>` : ''}
                    </div>
                `;
            }).join('');
        }
    }
}

function retryWeakReflexCards() {
    if (!reflexSession) return;
    const weakCards = [
        ...Array.from(reflexSession.missedMap.values()).map(x => x.card),
        ...Array.from(reflexSession.slowMap.values()).map(x => x.card)
    ];
    if (weakCards.length < 4) {
        startReflexArena();
        return;
    }
    startReflexArena(weakCards);
}

function pushAllSlowCardsToRevenge() {
    if (!reflexSession) return;
    const slowArr = Array.from(reflexSession.slowMap.values());
    slowArr.forEach(({ card }) => syncReflexMistakeToBank(card, true));
    const btn = document.getElementById('rx-push-slow-btn');
    if (btn) {
        btn.disabled = true;
        btn.innerHTML = `<i class="fa-solid fa-check"></i> Đã đẩy ${slowArr.length} từ chậm vào Kho Phục Thù!`;
    }
}

function setupReflexKeyboardShortcuts() {
    document.addEventListener('keydown', (e) => {
        const view = document.getElementById('view-reflex');
        const stage = document.getElementById('reflex-stage');
        if (!view || view.style.display !== 'block' || !stage || stage.style.display !== 'block') return;
        if (!reflexSession || reflexSession.finished) return;
        if (e.target.tagName === 'INPUT' || e.target.tagName === 'SELECT') return;

        if (e.code === 'Space') {
            e.preventDefault();
            toggleReflexPause();
            return;
        }
        if (e.key === 'Escape') {
            e.preventDefault();
            finishReflexSession();
            return;
        }
        if (reflexSession.paused) return;

        if (reflexSession.mode === 'speed') {
            if (['1', '2', '3', '4'].includes(e.key)) {
                e.preventDefault();
                handleSpeedAnswer(parseInt(e.key, 10) - 1);
            } else if (e.key.toLowerCase() === 'f') {
                e.preventDefault();
                flagCurrentSpeedCard();
            } else if (e.key.toLowerCase() === 'a') {
                e.preventDefault();
                speakCurrentSpeedCard();
            }
        } else {
            if (['1', '2', '3', '4', '5'].includes(e.key)) {
                e.preventDefault();
                selectMatchSide('left', parseInt(e.key, 10) - 1);
            } else {
                const rMap = { q: 0, w: 1, e: 2, r: 3, t: 4 };
                const k = e.key.toLowerCase();
                if (k in rMap) {
                    e.preventDefault();
                    selectMatchSide('right', rMap[k]);
                }
            }
        }
    });
}
