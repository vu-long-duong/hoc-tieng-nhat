// ==========================================
// LOOKUP EXAM-POPUP MODAL ENGINE (v2 — Inverted Index + Precision Grammar Rules)
// Click any card in all 10 Quick-Study Lookup Tables (#view-pairs)
// to view & practice every matching question across all 2,693 Qs (10 banks).
// ==========================================

const LOOKUP_ALL_BANK_IDS = [
    'kanji240', 'm3_191', 'syn80', 'kata78', 'hira35', 'm5_107',
    'gp_m1', 'gp_star', 'gp_m3', 'pastN3'
];

let lookupIndexBundle = null; // { records, grammarRecords, kanjiPostings, bigramPostings, byBankQid }
let lookupMatchCache = new Map();

const lookupModalState = {
    isOpen: false,
    bankId: null,
    title: '',
    subtitle: '',
    fallbackExampleHtml: '',
    detailCardHtml: '',
    detailCollapsed: false,
    allMatches: [],
    filterGroup: 'all',
    filteredMatches: [],
    currentIndex: 0,
    autoReveal: false, // Default OFF: hide answer for active recall; user can toggle ON anytime
    attempts: {},      // match.key -> chosen option index
    preparedCache: {}, // match.key -> buildPreparedQuestion(...)
    passageExpanded: false,
    touchStartX: 0,
    touchStartY: 0
};

// ==========================================
// 1. TEXT & JAPANESE VARIANT HELPERS
// ==========================================
function lkStripHtml(html) {
    if (!html) return '';
    return String(html).replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
}

function lkEscapeHtml(str) {
    return String(str || '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
}

function lkIsHiraganaChar(ch) {
    if (!ch) return false;
    const code = ch.charCodeAt(0);
    return (code >= 0x3041 && code <= 0x3096) || code === 0x30FC;
}

function lkIsJpCharCode(code) {
    return (code >= 0x3041 && code <= 0x3096) || // Hiragana
        (code >= 0x30A1 && code <= 0x30FA) ||    // Katakana
        code === 0x30FC ||                        // Prolonged mark ー
        (code >= 0x4E00 && code <= 0x9FFF);       // CJK Kanji
}

function lkHasKanjiOrKata(str) {
    return /[\u4E00-\u9FFF\u30A0-\u30FF]/.test(str || '');
}

function lkCleanTerm(raw) {
    if (!raw) return '';
    return String(raw)
        .replace(/[（(][^）)]*[）)]/g, '')
        .replace(/[［\[][^］\]]*[］\]]/g, '')
        .replace(/^[～〜・\s]+|[～〜・\s。！？!?]+$/g, '')
        .trim();
}

function lkSplitTerms(raw) {
    if (!raw) return [];
    const pieces = String(raw).split(/[／/・、,]+/);
    const out = [];
    pieces.forEach(p => {
        const cleaned = lkCleanTerm(p);
        if (cleaned && !out.includes(cleaned)) out.push(cleaned);
    });
    return out;
}

// Generate safe conjugated forms for Japanese verbs / i-adjectives
function lkBuildTermVariants(term) {
    const t = lkCleanTerm(term);
    if (!t) return [];
    const vars = new Set([t]);

    if (t.endsWith('する') && t.length >= 4) {
        vars.add(t.slice(0, -2));
    }
    if ((t.endsWith('な') || t.endsWith('だ')) && t.length >= 3 && lkHasKanjiOrKata(t)) {
        vars.add(t.slice(0, -1));
    }

    const canInflect = (t.length >= 2 && /[\u4E00-\u9FFF]/.test(t)) || t.length >= 3;
    if (canInflect && /[\u3040-\u309F]$/.test(t)) {
        const stem = t.slice(0, -1);
        const last = t.slice(-1);
        const stemSafeForBare = stem.length >= 2 && /[\u3040-\u309F]$/.test(stem);

        if (last === 'る') {
            if (stemSafeForBare) {
                vars.add(stem);
            } else if (stem.length >= 1 && /[\u4E00-\u9FFF]/.test(stem)) {
                ['り', 'っ', 'ら', 'れ', 'て', 'た', 'ます', 'ない'].forEach(suf => vars.add(stem + suf));
            }
            if (stem.length >= 2) {
                ['り', 'っ', 'ら', 'れ', 'て', 'た'].forEach(suf => vars.add(stem + suf));
            }
        } else if (last === 'く') {
            ['き', 'い', 'か', 'け'].forEach(suf => vars.add(stem + suf));
        } else if (last === 'ぐ') {
            ['ぎ', 'い', 'が', 'げ'].forEach(suf => vars.add(stem + suf));
        } else if (last === 'す') {
            ['し', 'さ', 'せ'].forEach(suf => vars.add(stem + suf));
        } else if (last === 'つ') {
            ['ち', 'っ', 'た', 'て'].forEach(suf => vars.add(stem + suf));
        } else if (last === 'ぬ') {
            ['に', 'ん', 'な', 'ね'].forEach(suf => vars.add(stem + suf));
        } else if (last === 'ぶ') {
            ['び', 'ん', 'ば', 'べ'].forEach(suf => vars.add(stem + suf));
        } else if (last === 'む') {
            ['み', 'ん', 'ま', 'め'].forEach(suf => vars.add(stem + suf));
        } else if (last === 'う') {
            ['い', 'っ', 'わ', 'え'].forEach(suf => vars.add(stem + suf));
        } else if (last === 'い' && t.length >= 3) {
            ['く', 'かっ', 'さ'].forEach(suf => vars.add(stem + suf));
        }
    }

    return Array.from(vars).filter(v => v.length >= 2 || /[\u4E00-\u9FFF]/.test(v));
}

// Boundary-safe match for short pure-hiragana terms (avoids つい matching について)
function lkContainsSafeTerm(haystack, term) {
    if (!haystack || !term) return false;
    if (lkHasKanjiOrKata(term) || term.length >= 4) {
        return haystack.includes(term);
    }
    if (term.length < 2) return false;
    let startIdx = 0;
    while (true) {
        const pos = haystack.indexOf(term, startIdx);
        if (pos === -1) return false;
        const prev = pos > 0 ? haystack[pos - 1] : '';
        const next = pos + term.length < haystack.length ? haystack[pos + term.length] : '';
        if (!lkIsHiraganaChar(prev) && !lkIsHiraganaChar(next)) {
            return true;
        }
        startIdx = pos + 1;
    }
}

function lkExtractUnderlinedTerms(html) {
    if (!html) return [];
    const out = [];
    const re = /<u[^>]*>(.*?)<\/u>/gi;
    let m;
    while ((m = re.exec(html)) !== null) {
        const txt = lkStripHtml(m[1]).replace(/[（(）)\s　★＿_]/g, '').trim();
        if (txt && txt.length >= 1 && !/^\d+$/.test(txt)) {
            out.push(txt);
        }
    }
    return out;
}

// ==========================================
// 2. FAST INVERTED INDEX OVER ALL 2,693 QUESTIONS
// ==========================================
function lkBuildSourceLabel(bankId, q) {
    if (bankId === 'pastN3') {
        const exLbl = typeof getPastExamShortLabel === 'function' ? getPastExamShortLabel(q.exam_id) : q.exam_id;
        const icon = String(q.exam_id || '').startsWith('taisaku_') ? '🧪' : '📜';
        const shortM = q.mondai_label
            ? q.mondai_label.replace(/文字・語彙\s*/, '').replace(/文法\s*/, 'NP ').replace(/読解\s*/, 'ĐH ')
            : `M${q.mondai || ''}`;
        return `${icon} ${exLbl} • ${shortM} #${q.num}`;
    }
    if (bankId === 'kanji240') return `🈴 Kanji B${q.session} • M${q.mondai} #${q.num}`;
    if (bankId === 'm3_191') return `🧩 Mondai 3 • B${q.part} #${q.num}`;
    if (bankId === 'syn80') return `🔁 Đồng Nghĩa M4 • B${q.part} #${q.num}`;
    if (bankId === 'kata78') return `🅰️ Katakana • B${q.part} #${q.num}`;
    if (bankId === 'hira35') return `✨ Hiragana • B${q.part} #${q.num}`;
    if (bankId === 'm5_107') return `🎯 Mondai 5 • B${q.part} #${q.num}`;
    if (bankId === 'gp_m1') {
        const tag = q.exam_tag ? ` • ${q.exam_tag}` : (q.source_tier === 'pred' ? ' • Dự đoán' : '');
        return `📘 NP M1 • Ca ${q.part} #${q.num}${tag}`;
    }
    if (bankId === 'gp_star') {
        const tag = q.exam_tag ? ` • ${q.exam_tag}` : (q.source_tier === 'pred' ? ' • Dự đoán' : '');
        return `⭐ Dấu Sao ★ • Ca ${q.part} #${q.num}${tag}`;
    }
    if (bankId === 'gp_m3') {
        const tag = q.exam_tag ? ` • ${q.exam_tag}` : (q.source_tier === 'pred' ? ' • Dự đoán' : '');
        return `📄 Đoạn Văn M3 • Ca ${q.part} #${q.num}${tag}`;
    }
    return `${bankId} #${q.num || q.id}`;
}

function lkAddPosting(map, key, idx) {
    let arr = map.get(key);
    if (!arr) {
        arr = [idx];
        map.set(key, arr);
    } else if (arr[arr.length - 1] !== idx) {
        arr.push(idx);
    }
}

function getLookupIndexBundle() {
    if (lookupIndexBundle) return lookupIndexBundle;

    const records = [];
    const grammarRecords = [];
    const kanjiPostings = new Map();  // single Kanji char -> int[] record indices
    const bigramPostings = new Map(); // 2-char JP bigram -> int[] record indices
    const byBankQid = new Map();      // `${bankId}:${q.id}` -> record

    if (typeof getBankDataset !== 'function') {
        return { records, grammarRecords, kanjiPostings, bigramPostings, byBankQid };
    }

    LOOKUP_ALL_BANK_IDS.forEach(bankId => {
        const ds = getBankDataset(bankId) || [];
        ds.forEach(q => {
            if (!q || !q.id) return;
            const opts = Array.isArray(q.options) ? q.options.map(lkStripHtml) : [];
            const ansText = (typeof q.answer === 'number' && opts[q.answer]) ? opts[q.answer] : '';
            const underlined = lkExtractUnderlinedTerms(q.sentence_html);
            const targetTerms = [];

            if (bankId === 'kanji240') {
                if (q.kanji_form) targetTerms.push(lkCleanTerm(q.kanji_form));
                if (q.reading) targetTerms.push(lkCleanTerm(q.reading));
            } else if (bankId === 'syn80') {
                if (q.target_word) targetTerms.push(...lkSplitTerms(q.target_word));
                if (q.synonym_word) targetTerms.push(...lkSplitTerms(q.synonym_word));
                if (q.target_reading) targetTerms.push(lkCleanTerm(q.target_reading));
            } else if (bankId === 'm3_191' || bankId === 'm5_107') {
                if (q.word) targetTerms.push(...lkSplitTerms(q.word));
                if (q.reading) targetTerms.push(lkCleanTerm(q.reading));
            } else if (bankId === 'kata78') {
                if (q.word) targetTerms.push(...lkSplitTerms(q.word));
            } else if (bankId === 'hira35') {
                if (q.word) targetTerms.push(...lkSplitTerms(q.word));
                if (q.display_word) targetTerms.push(...lkSplitTerms(q.display_word));
            } else if (bankId === 'pastN3') {
                underlined.forEach(u => targetTerms.push(u));
                if (ansText && q.section !== 'dokkai' && !(q.section === 'moji_goi' && q.mondai === 5)) {
                    targetTerms.push(lkCleanTerm(ansText));
                }
            } else {
                if (ansText) targetTerms.push(lkCleanTerm(ansText));
                if (q.pattern_key) targetTerms.push(q.pattern_key);
                if (q.rule_tag) targetTerms.push(q.rule_tag);
            }

            const sentPlain = `${q.sentence_tts || ''} ${lkStripHtml(q.sentence_html || '')}`;
            const optsPlain = opts.join(' | ');
            const patternText = [q.pattern_key, q.rule_tag, q.star_order].filter(Boolean).join(' | ');
            const topicText = [q.topic, q.subtopic].filter(Boolean).join(' | ');
            const explainPlain = q.explain_vi || q.trap_note || q.nuance_note || q.note_vi || q.trap_rule || q.wasei_note || '';
            const isPast = bankId === 'pastN3';
            const isPastReal = isPast && !String(q.exam_id || '').startsWith('taisaku_');
            const isGrammar = (bankId === 'gp_m1' || bankId === 'gp_star' || bankId === 'gp_m3' || (isPast && q.section === 'bunpou'));

            let passagePlain = '';
            if (q.passage_id && typeof getPassageForQuestion === 'function') {
                const pObj = getPassageForQuestion(q);
                if (pObj && pObj.html) passagePlain = lkStripHtml(pObj.html);
            }

            const recIdx = records.length;
            const rec = {
                recIdx,
                key: `${bankId}:${q.id}`,
                bankId,
                q,
                targetTerms: Array.from(new Set(targetTerms.filter(Boolean))),
                ansText,
                opts,
                optsPlain,
                sentPlain,
                passagePlain,
                patternText,
                topicText,
                explainPlain,
                isPast,
                isPastReal,
                isGrammar,
                sourceLabel: lkBuildSourceLabel(bankId, q)
            };

            records.push(rec);
            byBankQid.set(rec.key, rec);
            if (isGrammar) grammarRecords.push(rec);

            // Populate Inverted Index (Kanji + 2-char JP bigrams) across searchable fields
            const indexText = `${rec.targetTerms.join(' ')} ${optsPlain} ${sentPlain}`;
            for (let i = 0; i < indexText.length; i++) {
                const c1 = indexText.charCodeAt(i);
                if (c1 >= 0x4E00 && c1 <= 0x9FFF) {
                    lkAddPosting(kanjiPostings, indexText[i], recIdx);
                }
                if (i + 1 < indexText.length && lkIsJpCharCode(c1)) {
                    const c2 = indexText.charCodeAt(i + 1);
                    if (lkIsJpCharCode(c2)) {
                        lkAddPosting(bigramPostings, indexText[i] + indexText[i + 1], recIdx);
                    }
                }
            }
            // Also index Kanji in passages for rare M2 trap hits
            if (passagePlain) {
                for (let i = 0; i < passagePlain.length; i++) {
                    const c1 = passagePlain.charCodeAt(i);
                    if (c1 >= 0x4E00 && c1 <= 0x9FFF) {
                        lkAddPosting(kanjiPostings, passagePlain[i], recIdx);
                    }
                }
            }
        });
    });

    lookupIndexBundle = { records, grammarRecords, kanjiPostings, bigramPostings, byBankQid };
    return lookupIndexBundle;
}

function getLookupUnifiedIndex() {
    return getLookupIndexBundle().records;
}

// ==========================================
// 3. PRECISION GRAMMAR CHEAT-SHEET RULES (ALL 85 CARDS)
// ==========================================
const GP_M1_CHEAT_RULES = {
    1:  { keyRe: /いらっしゃ|おいでにな/, topicRe: /Kính ngữ/ },
    2:  { keyRe: /おっしゃ|ご存じ|ごぞんじ/, topicRe: /Kính ngữ/ },
    3:  { keyRe: /ご覧にな|ごらんにな|召し上が|めしあが|なさ[るいっ]/, topicRe: /Kính ngữ/ },
    4:  { keyRe: /お.{1,5}にな|ご.{1,5}なさ|おVますにな|お～にな|られる.*尊敬|尊敬.*られる/, topicRe: /Kính ngữ/ },
    5:  { keyRe: /伺[ういっ]|うかが[ういっ]|拝見|はいけん|お目にかか/, topicRe: /Kính ngữ/ },
    6:  { keyRe: /参[るりっ]|まい[るりっ]|お[るり]ます|おります|申[すし]|もう[すし]|いた[すし]|存じ/, topicRe: /Kính ngữ/ },
    7:  { keyRe: /お.{1,5}(し|いた)|ご.{1,5}(し|いた)|おVますする|ごNする/, topicRe: /Kính ngữ/ },
    8:  { keyRe: /tiền tố|お名前|お荷物|ご家族|ご連絡|ご旅行|お電話|お\/ご/, topicRe: /Kính ngữ/ },
    9:  { keyRe: /(?<!使役)受身|(?<!使役)(?<!bị động sai khiến.{0,10})bị động/i, excludeRe: /使役受身|させられ|さされ|bị động sai khiến|sai khiến bị động/i, topicRe: /Sai khiến|Bị động/ },
    10: { keyRe: /使役(?!受身)|sai khiến/i, excludeRe: /使役受身|させられ|さされ|bị động sai khiến|sai khiến bị động/i, topicRe: /Sai khiến|Bị động/ },
    11: { keyRe: /使役受身|bị động sai khiến|sai khiến bị động|させられ|さされ|わされ/i, topicRe: /Sai khiến|Bị động/ },
    12: { keyRe: /あげ[るた]|もら[うっい]|くれ[るた]/, excludeRe: /さしあげ|くださ|いただ/, topicRe: /Cho nhận/ },
    13: { keyRe: /てあげ|てくれ|てもら/, topicRe: /Cho nhận/ },
    14: { keyRe: /さしあげ|くださ(?!い)|いただ[くきい]|お.{1,4}くださ|ご.{1,4}くださ/, topicRe: /Cho nhận|Kính ngữ/ },
    15: { keyRe: /(?:^|[\s・/＋+(N])で(?:[\s・/＋+()（）]|$)|[N\s]で\s*\(/, ansRe: /^で$/, noExplain: true, topicRe: /Trợ từ/ },
    16: { keyRe: /(?:^|[\s・/＋+(N])に(?:[\s・/＋+()（）]|$)|に\s*vs\s*で/, ansRe: /^[にで]$/, noExplain: true, topicRe: /Trợ từ/ },
    17: { keyRe: /まで(?!も)|までに/, ansRe: /^までに?$/, noExplain: true, topicRe: /Trợ từ/ },
    18: { keyRe: /Nも|もVない|も\s*\(|(?:^|[\s＋+])も(?:[\s＋+(]|$)/, ansRe: /^も$/, noExplain: true, topicRe: /Trợ từ/ },
    19: { keyRe: /のを|のが|のは/, ansRe: /^の[をがは]$/, noExplain: true, topicRe: /Trợ từ/ },
    20: { keyRe: /(?<!に)より/, ansRe: /^より$/, noExplain: true, topicRe: /Trợ từ/ },
    21: { keyRe: /しか|だけ|ばかり/, ansRe: /^(しか|だけ|ばかり)/, noExplain: true, topicRe: /Trợ từ|Group ばかり/ },
    22: { keyRe: /でも|とか|など|なんか|ずつ/, ansRe: /^(でも|とか|など|なんか|ずつ)$/, noExplain: true, topicRe: /Trợ từ/ },
    23: { keyRe: /くらい|ぐらい|ほど/, ansRe: /^(くらい|ぐらい|ほど)/, noExplain: true, topicRe: /Trợ từ/ },
    24: { keyRe: /において|における/, noExplain: true, topicRe: /Trợ từ \+ X/ },
    25: { keyRe: /について|に関して|に関し|に対して|に対し|にとって/, noExplain: true, topicRe: /Trợ từ \+ X/ },
    26: { keyRe: /によって|により|による|によっては/, noExplain: true, topicRe: /Trợ từ \+ X/ },
    27: { keyRe: /として|としても|にしても|としたら/, noExplain: true, topicRe: /Trợ từ \+ X/ },
    28: { keyRe: /にしたがって|に従って|につれて|にともなって|に伴って/, noExplain: true, topicRe: /Trợ từ \+ X/ },
    29: { keyRe: /にちがいない|に違いない|に決まっている|にきまっている/, noExplain: true, topicRe: /Trợ từ \+ X|Đơn lẻ/ },
    30: { keyRe: /にかわって|に代わって|に代わり|に加えて|にくわえて|にもとづいて|に基づいて|にわたって|に渡って/, noExplain: true, topicRe: /Trợ từ \+ X/ },
    31: { keyRe: /をはじめ|を始め|を中心に|を中心|を通じて|を通して|をきっかけ|はもちろん|はもとより/, noExplain: true, topicRe: /Trợ từ \+ X/ },
    32: { keyRe: /ようだ|ような|ようになる|ようになっ|ようになっている/, noExplain: true, topicRe: /Group よう|4 Group/ },
    33: { keyRe: /ようにする|ようにして|ようにした|ように[（(]|ように言|ように頼|ように注意|ように＋|ように\s*\+/, noExplain: true, topicRe: /Group よう|4 Group/ },
    34: { keyRe: /ことがある|ことがあ|ことにする|ことにし|ことになる|ことになっ/, noExplain: true, topicRe: /Group こと|4 Group/ },
    35: { keyRe: /ことはない|ないことはない|ということだ|ことは.{0,5}が/, noExplain: true, topicRe: /Group こと|4 Group/ },
    36: { keyRe: /ばかり|ばっかり/, noExplain: true, topicRe: /Group ばかり|4 Group/ },
    37: { keyRe: /ところ(?!が)|どころ/, noExplain: true, topicRe: /Group ところ|4 Group/ },
    38: { keyRe: /そうにな|そうにない|そうもない|Vます.*はじめ|Vます.*だす|降りだす|つづけ|続け|おわ|終わ|直す|なおす/, noExplain: true, topicRe: /Đơn lẻ|Hậu tố/ },
    39: { keyRe: /Vます.*かけ|かけの|(?<!で)きれる|(?<!で)きれない|(?<!に)しだい|次第(?!に)|がち|ぎみ|気味/, noExplain: true, topicRe: /Đơn lẻ|Hậu tố/ },
    40: { keyRe: /らしい|(?<!て)みたい|はずがない|はずだ|のではないだろうか|んじゃないか/, noExplain: true, topicRe: /Đơn lẻ|Phỏng đoán/ },
    41: { keyRe: /たびに|度に|うちに|あいだに|間に|せいで|せいか|おかげで|だけに/, noExplain: true, topicRe: /Đơn lẻ/ },
    42: { keyRe: /たがる|たがっ|ほしがる|ほしがっ|てほしい|てほしく|～って|って言う|って聞/, noExplain: true, topicRe: /Đơn lẻ/ },
    43: { keyRe: /決して|けっして|少しも|すこしも|ちっとも|まったく|全く|めったに|たいして|必ずしも/, noExplain: true, topicRe: /Phó từ/ },
    44: { keyRe: /今にも|いまにも|もしかしたら|もしかすると|おそらく|恐らく|まるで|確か|たしか/, noExplain: true, topicRe: /Phó từ/ },
    45: { keyRe: /次第に|しだいに|やっと|ようやく|ついに|遂に|いつの間にか|とうとう/, noExplain: true, topicRe: /Phó từ/ },
    46: { keyRe: /わざわざ|わざと|たまに|たまたま|つい(?!て|た)|うっかり|どうか|どうしても/, noExplain: true, topicRe: /Phó từ/ },
    47: { keyRe: /こんなに|そんなに|あんなに|どんなに|せっかく/, noExplain: true, topicRe: /Phó từ/ }
};

const GP_STAR_CHEAT_RULES = {
    1:  { keyRe: /副詞|Vても|Vたら|Khóa cặp/, topicRe: /Tổng hợp|Kết hợp/ },
    2:  { keyRe: /普通形\s*\+\s*N|Định ngữ|định ngữ|Vた\s*\+\s*N|Vている\s*\+\s*N/, topicRe: /Kết hợp Danh/ },
    3:  { keyRe: /にとっての|についての|としての|における|に関しての|に対しての|の\s*\+\s*N/, topicRe: /Kết hợp Danh/ },
    4:  { keyRe: /に対する|による|に関する|にわたる|に基づく|に伴う|Trợ từ phức hợp/, topicRe: /Kết hợp Danh/ },
    5:  { keyRe: /ばかりの|ままの|ような|ための|ほどの|くらいの|だけの/, topicRe: /Kết hợp Danh/ },
    6:  { keyRe: /という|というのは|といった/, topicRe: /Kết hợp Danh/ },
    7:  { keyRe: /であり|Aくて|Nで\s*\+|で\s*\+\s*N|な\s*\+\s*N/, topicRe: /Kết hợp Danh/ },
    8:  { keyRe: /ながら|てから|ずに|ないで|てしまう|てくる|ていく|Vて\s*\+\s*V|Vます\s*\+/, topicRe: /Kết hợp Danh/ },
    9:  { keyRe: /への|での|からの|までの|との|数量詞の/, topicRe: /Kết hợp với Trợ từ/ },
    10: { keyRe: /のは|のが|のを|(?<!な)のに|ので/, noExplain: true, topicRe: /Kết hợp với Trợ từ/ },
    11: { keyRe: /には|では|とは|からは|までは|にも|でも|とも|Ghép 2 trợ từ/, excludeRe: /^Nなのに/, noExplain: true, topicRe: /Kết hợp với Trợ từ/ },
    12: { keyRe: /こそ|さえ|まで|ばかり|には|では/, noExplain: true, topicRe: /Kết hợp với Trợ từ/ },
    13: { keyRe: /そんなに|あまり|ちっとも|少しも|めったに|決して|どうしても|なかなか|もし|まるで|どんなに|いくら/, noExplain: true, topicRe: /Tổng hợp|Kết hợp/ },
    14: { keyRe: /疑問詞|かどうか|何.{0,6}か|いつ.{0,6}か|どこ.{0,6}か|どう.{0,6}か|だれ.{0,6}か|誰.{0,6}か/, noExplain: true, topicRe: /Tổng hợp|Kết hợp/ },
    15: { keyRe: /のは.{0,14}(からだ|おかげだ|せいだ|ことだ)/, noExplain: true, topicRe: /Tổng hợp|Kết hợp/ },
    16: { keyRe: /と思う|と思っ|と言われ|と言っ|かどうか/, noExplain: true, topicRe: /Tổng hợp|Kết hợp/ }
};

const GP_M3_CHEAT_RULES = {
    1:  { keyRe: /ところが/, ansRe: /^ところが$/, noExplain: true },
    2:  { keyRe: /けれども|しかし|だが|(?<!それ)でも|けれど/, ansRe: /^(けれども|しかし|だが|でも|けれど)$/, noExplain: true },
    3:  { keyRe: /それでも|それなのに/, ansRe: /^(それでも|それなのに)$/, noExplain: true },
    4:  { keyRe: /一方/, ansRe: /^一方で?$/, noExplain: true },
    5:  { keyRe: /ただ(?!し)|ただし|もっとも/, ansRe: /^(ただ|ただし|もっとも)$/, noExplain: true },
    6:  { keyRe: /そこで/, ansRe: /^そこで$/, noExplain: true },
    7:  { keyRe: /だから|ですから|それで(?!も)|そのため|したがって/, ansRe: /^(だから|ですから|それで|そのため|したがって|それで？)$/, noExplain: true },
    8:  { keyRe: /すると/, ansRe: /^すると$/, noExplain: true },
    9:  { keyRe: /なぜなら|というのは|だって/, ansRe: /^(なぜなら|というのは|だって)/, noExplain: true },
    10: { keyRe: /それに|そのうえ|その上|さらに|また(?!は)|なお|そのほか|その他/, ansRe: /^(それに|そのうえ|その上|さらに|また|なお|そのほか|その他)$/, noExplain: true },
    11: { keyRe: /それから|そして|あと(?!で)|まず/, ansRe: /^(それから|そして|あと|まず)$/, noExplain: true },
    12: { keyRe: /たとえば|例えば|特に|とくに|つまり|結局|けっきょく/, ansRe: /^(たとえば|例えば|特に|とくに|つまり|結局|けっきょく)$/, noExplain: true },
    13: { keyRe: /または|あるいは|それとも/, ansRe: /^(または|あるいは|それとも)$/, noExplain: true },
    14: { keyRe: /ところで|さて|そういえば|では|それでは|そのころ|その頃/, ansRe: /^(ところで|さて|そういえば|では|それでは|そのころ|その頃)$/, noExplain: true },
    15: { keyRe: /これ(?!で|か)|それ(?!で|に|な|か|と|ほ)/, ansRe: /^(これ|それ)(?!で|に|な|か|と|ほ)/, noExplain: true, isKoSoA: true },
    16: { keyRe: /ここ|そこ(?!で)/, ansRe: /^(ここ|そこ(?!で))/, noExplain: true, isKoSoA: true },
    17: { keyRe: /これ|この|こんな|こう(?!して)|それ(?!で|に|な|か|と|ほ)|その(?!うえ|上|ため|ほか|他|ころ|頃)|そんな|そう(?!いえ)/, ansRe: /^(これ|この|こんな|こう|それ(?!で|に|な|か|と|ほ)|その(?!うえ|上|ため|ほか|他|ころ|頃)|そんな|そう(?!いえ))/, noExplain: true, isKoSoA: true },
    18: { keyRe: /これ|この/, ansRe: /^(これ|この)/, noExplain: true, isKoSoA: true },
    19: { keyRe: /こんな|この|これ|SẮP|sắp nói|sắp kể/, ansRe: /^(こんな|この|これ)/, noExplain: true, isKoSoA: true },
    20: { keyRe: /あの|あれ|あんな|ああ/, ansRe: /^(あの|あれ|あんな|ああ)/, noExplain: true, isKoSoA: true },
    21: { keyRe: /このように|こうして|こういう/, ansRe: /^(このように|こうして|こういう)/, noExplain: true, isKoSoA: true },
    22: { keyRe: /その|そんな|そういう|そうする|そうした/, ansRe: /^(その|そんな|そういう|そうする|そうした)/, noExplain: true, isKoSoA: true }
};

// ==========================================
// 4. SMART CROSS-BANK QUESTION FINDER (FAST!)
// ==========================================
function lkDetermineGroup(sourceBankId, rec, isOrigin) {
    if (isOrigin) return 'origin';
    if (rec.bankId === sourceBankId) return 'same';
    if (rec.bankId === 'pastN3') return 'past';
    return 'other';
}

function lkSortMatches(matches) {
    const groupRank = { origin: 0, same: 1, past: 2, other: 3 };
    return matches.sort((a, b) => {
        if (!!a.isFocusHit !== !!b.isFocusHit) return a.isFocusHit ? -1 : 1;
        if (groupRank[a.sourceGroup] !== groupRank[b.sourceGroup]) {
            return groupRank[a.sourceGroup] - groupRank[b.sourceGroup];
        }
        if (b.score !== a.score) return b.score - a.score;
        if (a.isPastReal !== b.isPastReal) return a.isPastReal ? -1 : 1;
        return a.key.localeCompare(b.key);
    });
}

function lkCollectCandidateIndices(bundle, terms, kanjiChars = []) {
    const set = new Set();
    for (const t of terms) {
        if (t.length >= 2) {
            const bg = t[0] + t[1];
            const list = bundle.bigramPostings.get(bg);
            if (list) {
                for (let i = 0; i < list.length; i++) set.add(list[i]);
            }
        } else if (t.length === 1 && /[\u4E00-\u9FFF]/.test(t)) {
            const list = bundle.kanjiPostings.get(t);
            if (list) {
                for (let i = 0; i < list.length; i++) set.add(list[i]);
            }
        }
    }
    for (const kChar of kanjiChars) {
        const list = bundle.kanjiPostings.get(kChar);
        if (list) {
            for (let i = 0; i < list.length; i++) set.add(list[i]);
        }
    }
    return set;
}

function findMatchingQuestionsForGrammarCard(bankId, entry) {
    const bundle = getLookupIndexBundle();
    const ruleMap = bankId === 'gp_m1' ? GP_M1_CHEAT_RULES : (bankId === 'gp_star' ? GP_STAR_CHEAT_RULES : GP_M3_CHEAT_RULES);
    const rule = ruleMap[entry.stt] || {};

    const results = [];
    const explainHits = [];
    const topicFallback = [];

    for (let i = 0; i < bundle.grammarRecords.length; i++) {
        const rec = bundle.grammarRecords[i];

        // Exclude mismatched subcategories (e.g. 使役受身 excluded from pure 受身 or pure 使役)
        if (rule.excludeRe && (rule.excludeRe.test(rec.patternText) || rule.excludeRe.test(rec.ansText))) {
            continue;
        }
        // For GP_M3 Chỉ thị từ cards (#15–#22), strictly focus on Chỉ thị từ questions & pastN3 bunpou M3
        if (rule.isKoSoA) {
            const isKoSoRec = (rec.bankId === 'gp_m3' && (/Chỉ thị từ/.test(rec.topicText) || /これ|それ|あれ|ここ|そこ|この|その|あの|こんな|そんな|こう|そう/.test(rec.ansText)))
                || (rec.bankId === 'gp_m1' && /Chỉ thị từ/.test(rec.topicText))
                || (rec.bankId === 'pastN3' && rec.q.section === 'bunpou' && rec.q.mondai === 3);
            if (!isKoSoRec) continue;
        }

        let score = 0;
        let reason = '';

        // 1. Direct answer regex match (highest precision!)
        if (rule.ansRe && rec.ansText && rule.ansRe.test(rec.ansText)) {
            score = Math.max(score, 950);
            reason = '🎯 Đáp án đúng khớp trực tiếp công thức';
        }

        // 2. Pattern key / rule_tag / star_order match (NEVER diluted by broad topic names!)
        if (rule.keyRe && rec.patternText && rule.keyRe.test(rec.patternText)) {
            score = Math.max(score, 900);
            if (!reason) reason = '🎯 Trực tiếp kiểm tra công thức này';
        }

        // 3. PastN3 Bunpou questions don't have pattern_key — check ansText + FIRST sentence of explain_vi ONLY (exclude distractor explanations!)
        if (score === 0 && rec.bankId === 'pastN3' && rule.keyRe) {
            const coreExplain = (rec.explainPlain || '').split(/Bẫy:|Loại|Không dùng|không dùng|còn 「|\.\s/i)[0] || '';
            if (rec.ansText && rule.keyRe.test(rec.ansText)) {
                score = 860;
                reason = '📜 Đề thi thật kiểm tra trực tiếp mẫu này';
            } else if (!rule.ansRe && coreExplain && rule.keyRe.test(coreExplain)) {
                score = 680;
                reason = '📜 Đề thi thật kiểm tra trực tiếp mẫu này';
            }
        }

        if (score > 0) {
            if (rule.topicRe && rule.topicRe.test(rec.topicText)) score += 40;
            results.push({
                key: rec.key,
                bankId: rec.bankId,
                q: rec.q,
                sourceGroup: lkDetermineGroup(bankId, rec, false),
                sourceLabel: rec.sourceLabel,
                matchReason: reason,
                score,
                isPastReal: rec.isPastReal
            });
            continue;
        }

        // Secondary pool: explanation mention (only used when direct matches < 5)
        if (!rule.noExplain && rule.keyRe && rec.explainPlain && rule.keyRe.test(rec.explainPlain)) {
            if (!rule.excludeRe || !rule.excludeRe.test(rec.explainPlain)) {
                explainHits.push({
                    key: rec.key,
                    bankId: rec.bankId,
                    q: rec.q,
                    sourceGroup: lkDetermineGroup(bankId, rec, false),
                    sourceLabel: rec.sourceLabel,
                    matchReason: '💡 Đề cập / so sánh bẫy trong lời giải',
                    score: 480 + (rule.topicRe && rule.topicRe.test(rec.topicText) ? 50 : 0),
                    isPastReal: rec.isPastReal
                });
                continue;
            }
        }

        // Topic fallback (only used if 0 direct matches!)
        if (rec.bankId === bankId && ((rule.topicRe && rule.topicRe.test(rec.topicText)) || (rule.isKoSoA && /Chỉ thị từ/.test(rec.topicText)))) {
            topicFallback.push({
                key: rec.key,
                bankId: rec.bankId,
                q: rec.q,
                sourceGroup: 'same',
                sourceLabel: rec.sourceLabel,
                matchReason: `📘 Câu thực chiến chuyên đề ${rec.q.topic || ''}`,
                score: 300,
                isPastReal: false
            });
        }
    }

    let finalPool = results;
    if (finalPool.length < 4 && explainHits.length > 0) {
        finalPool = finalPool.concat(explainHits.slice(0, 12));
    }
    if (finalPool.length === 0) {
        finalPool = topicFallback.slice(0, 12);
    }

    return lkSortMatches(finalPool).slice(0, 40);
}

function findMatchingQuestionsForM2Trap(trapGroup, focusKanji = null) {
    const bundle = getLookupIndexBundle();
    const items = Array.isArray(trapGroup.items) ? trapGroup.items : [];
    const focusItem = focusKanji ? items.find(it => it.kanji === focusKanji) : null;

    const allKanji = items.map(it => it.kanji).filter(Boolean);
    const compoundsByKanji = new Map();
    const allCompounds = [];
    items.forEach(it => {
        const words = lkSplitTerms(it.word_jp).filter(w => w.length >= 2);
        compoundsByKanji.set(it.kanji, words);
        words.forEach(w => allCompounds.push(w));
    });

    // Inverted index lookup — checks ONLY candidate records containing any trap Kanji or compound!
    const candIndices = lkCollectCandidateIndices(bundle, allCompounds, allKanji);
    const results = [];
    const sentFallback = [];

    candIndices.forEach(recIdx => {
        const rec = bundle.records[recIdx];
        let bestScore = 0;
        let reason = '';
        let isFocusHit = false;

        // 1. Compound words in target/answer/options
        for (let i = 0; i < items.length; i++) {
            const it = items[i];
            const words = compoundsByKanji.get(it.kanji) || [];
            for (let j = 0; j < words.length; j++) {
                const w = words[j];
                const inTarget = rec.targetTerms.some(t => t.includes(w) || (w.includes(t) && t.length >= 2));
                if (inTarget || (rec.ansText && rec.ansText.includes(w))) {
                    const sc = (focusItem && it.kanji === focusItem.kanji) ? 960 : 880;
                    if (sc > bestScore) {
                        bestScore = sc;
                        isFocusHit = !!(focusItem && it.kanji === focusItem.kanji);
                        reason = `🎯 Trực tiếp hỏi từ bẫy「${w}」(chữ ${it.kanji})`;
                    }
                } else if (rec.optsPlain.includes(w)) {
                    const sc = (focusItem && it.kanji === focusItem.kanji) ? 740 : 680;
                    if (sc > bestScore) {
                        bestScore = sc;
                        isFocusHit = !!(focusItem && it.kanji === focusItem.kanji);
                        reason = `⚠️ Xuất hiện ở phương án nhiễu「${w}」(chữ ${it.kanji})`;
                    }
                }
            }
        }

        // 2. Single Kanji in target/answer/options
        if (bestScore === 0) {
            for (let i = 0; i < allKanji.length; i++) {
                const kChar = allKanji[i];
                const hitTarget = rec.targetTerms.some(t => t.includes(kChar));
                const hitAns = rec.ansText && rec.ansText.includes(kChar);
                const hitOpt = !rec.isGrammar && rec.optsPlain.includes(kChar);
                if (hitTarget || hitAns) {
                    const sc = (focusItem && kChar === focusItem.kanji) ? 780 : 710;
                    if (sc > bestScore) {
                        bestScore = sc;
                        isFocusHit = !!(focusItem && kChar === focusItem.kanji);
                        reason = `🈴 Kiểm tra chữ Kanji「${kChar}」trong nhóm bẫy`;
                    }
                } else if (hitOpt && (rec.bankId === 'kanji240' || rec.bankId === 'pastN3' || rec.bankId === 'm3_191' || rec.bankId === 'm5_107')) {
                    const sc = (focusItem && kChar === focusItem.kanji) ? 580 : 520;
                    if (sc > bestScore) {
                        bestScore = sc;
                        isFocusHit = !!(focusItem && kChar === focusItem.kanji);
                        reason = `🔀 Chữ bẫy「${kChar}」xuất hiện trong 4 đáp án`;
                    }
                }
            }
        }

        if (bestScore > 0) {
            results.push({
                key: rec.key,
                bankId: rec.bankId,
                q: rec.q,
                sourceGroup: lkDetermineGroup('kanji240', rec, false),
                sourceLabel: rec.sourceLabel,
                matchReason: reason,
                score: bestScore,
                isFocusHit,
                isPastReal: rec.isPastReal
            });
        } else {
            // 3. Sentence / passage fallback
            for (let i = 0; i < allKanji.length; i++) {
                const kChar = allKanji[i];
                const words = compoundsByKanji.get(kChar) || [];
                const hitComp = words.find(w => rec.sentPlain.includes(w) || rec.passagePlain.includes(w));
                if (hitComp) {
                    sentFallback.push({
                        key: rec.key,
                        bankId: rec.bankId,
                        q: rec.q,
                        sourceGroup: lkDetermineGroup('kanji240', rec, false),
                        sourceLabel: rec.sourceLabel,
                        matchReason: `📝 Từ「${hitComp}」xuất hiện trong câu đề`,
                        score: (focusItem && kChar === focusItem.kanji) ? 440 : 400,
                        isFocusHit: !!(focusItem && kChar === focusItem.kanji),
                        isPastReal: rec.isPastReal
                    });
                    break;
                }
                if (rec.sentPlain.includes(kChar)) {
                    sentFallback.push({
                        key: rec.key,
                        bankId: rec.bankId,
                        q: rec.q,
                        sourceGroup: lkDetermineGroup('kanji240', rec, false),
                        sourceLabel: rec.sourceLabel,
                        matchReason: `📝 Chữ「${kChar}」xuất hiện trong câu đề`,
                        score: (focusItem && kChar === focusItem.kanji) ? 340 : 300,
                        isFocusHit: !!(focusItem && kChar === focusItem.kanji),
                        isPastReal: rec.isPastReal
                    });
                    break;
                }
            }
        }
    });

    const merged = results.length >= 4
        ? results.concat(sentFallback.slice(0, 8))
        : results.concat(sentFallback.slice(0, 18));

    const seen = new Set();
    const deduped = [];
    lkSortMatches(merged).forEach(m => {
        if (!seen.has(m.key)) {
            seen.add(m.key);
            deduped.push(m);
        }
    });
    return deduped.slice(0, 35);
}

function findMatchingQuestionsForVocabCard(bankId, entry) {
    const bundle = getLookupIndexBundle();

    // 1. Identify Origin Quiz ID (Tier 0)
    let originQuizId = entry.quiz_id || null;
    if (!originQuizId && bankId === 'syn80' && typeof findQuizForPair === 'function') {
        const origPairQ = findQuizForPair(entry);
        if (origPairQ) originQuizId = origPairQ.id;
    }

    const primaryTerms = [];
    const secondaryTerms = [];

    if (bankId === 'syn80') {
        lkSplitTerms(entry.word_a).forEach(t => primaryTerms.push(t));
        lkSplitTerms(entry.word_b).forEach(t => secondaryTerms.push(t));
    } else if (bankId === 'kanji240' || bankId === 'm3_191' || bankId === 'm5_107') {
        lkSplitTerms(entry.word).forEach(t => primaryTerms.push(t));
        if (entry.reading) {
            const cleanR = lkCleanTerm(entry.reading);
            if (cleanR.length >= 2) secondaryTerms.push(cleanR);
        }
    } else {
        lkSplitTerms(entry.word).forEach(t => primaryTerms.push(t));
    }

    const STOP_WORDS = new Set(['する', 'なる', 'いる', 'ある', 'こと', 'もの', 'ひと', 'とき', 'ため', 'よう', 'から', 'まで', 'これ', 'それ', 'あれ', 'ここ', 'そこ']);
    const primaryVars = Array.from(new Set(
        primaryTerms.flatMap(lkBuildTermVariants).filter(v => !STOP_WORDS.has(v))
    ));
    const secondaryVars = Array.from(new Set(
        secondaryTerms.flatMap(lkBuildTermVariants).filter(v => !STOP_WORDS.has(v) && !primaryVars.includes(v))
    ));

    // Inverted index lookup — shrinks 2,693 checks down to ~10–60 candidates!
    const candIndices = lkCollectCandidateIndices(bundle, primaryVars.concat(secondaryVars));
    const originRec = originQuizId ? bundle.byBankQid.get(`${bankId}:${originQuizId}`) : null;
    if (originRec) candIndices.add(originRec.recIdx);

    const strongHits = [];
    const sentenceHits = [];

    candIndices.forEach(recIdx => {
        const rec = bundle.records[recIdx];
        const isOrigin = !!(originRec && rec === originRec);
        if (isOrigin) {
            strongHits.push({
                key: rec.key,
                bankId: rec.bankId,
                q: rec.q,
                sourceGroup: 'origin',
                sourceLabel: rec.sourceLabel,
                matchReason: '⭐ Câu hỏi gốc trực tiếp của thẻ này',
                score: 1000,
                isPastReal: rec.isPastReal
            });
            return;
        }

        let score = 0;
        let reason = '';

        for (let i = 0; i < primaryVars.length; i++) {
            const pv = primaryVars[i];
            const targetHit = rec.targetTerms.some(t => t === pv || (pv.length >= 2 && lkContainsSafeTerm(t, pv)));
            if (targetHit) {
                score = Math.max(score, 850);
                reason = `🎯 Trực tiếp kiểm tra từ「${primaryTerms[0]}」`;
                break;
            }
            if (rec.ansText && lkContainsSafeTerm(rec.ansText, pv)) {
                score = Math.max(score, 800);
                reason = `🎯 Là đáp án đúng「${primaryTerms[0]}」`;
                break;
            }
        }

        if (score === 0 && secondaryVars.length > 0) {
            for (let i = 0; i < secondaryVars.length; i++) {
                const sv = secondaryVars[i];
                if (bankId === 'syn80') {
                    const tHit = rec.targetTerms.some(t => t === sv || (sv.length >= 2 && lkContainsSafeTerm(t, sv)));
                    if (tHit || (rec.ansText && lkContainsSafeTerm(rec.ansText, sv))) {
                        score = Math.max(score, 740);
                        reason = `🔁 Khớp vế đồng nghĩa「${secondaryTerms[0]}」`;
                        break;
                    }
                } else if (bankId === 'kanji240') {
                    if ((rec.bankId === 'pastN3' && rec.q.section === 'moji_goi' && (rec.q.mondai === 1 || rec.q.mondai === 2)) || rec.bankId === 'kanji240') {
                        if (rec.targetTerms.includes(sv) && rec.targetTerms.some(t => primaryTerms.some(p => t.includes(p)))) {
                            score = Math.max(score, 820);
                            reason = `🈴 Trực tiếp kiểm tra Kanji「${primaryTerms[0]}」`;
                            break;
                        }
                    }
                }
            }
        }

        if (score === 0) {
            for (let i = 0; i < primaryVars.length; i++) {
                const pv = primaryVars[i];
                if (pv.length >= 2 && rec.opts.some(o => lkContainsSafeTerm(o, pv))) {
                    score = Math.max(score, 560);
                    reason = `🔀 Xuất hiện trong 4 phương án lựa chọn`;
                    break;
                }
            }
        }

        if (score > 0) {
            strongHits.push({
                key: rec.key,
                bankId: rec.bankId,
                q: rec.q,
                sourceGroup: lkDetermineGroup(bankId, rec, false),
                sourceLabel: rec.sourceLabel,
                matchReason: reason,
                score,
                isPastReal: rec.isPastReal
            });
            return;
        }

        for (let i = 0; i < primaryVars.length; i++) {
            const pv = primaryVars[i];
            if (pv.length >= 2 && lkContainsSafeTerm(rec.sentPlain, pv)) {
                sentenceHits.push({
                    key: rec.key,
                    bankId: rec.bankId,
                    q: rec.q,
                    sourceGroup: lkDetermineGroup(bankId, rec, false),
                    sourceLabel: rec.sourceLabel,
                    matchReason: `📝 Xuất hiện tự nhiên trong câu đề`,
                    score: rec.isPast ? 380 : 320,
                    isPastReal: rec.isPastReal
                });
                break;
            }
        }
    });

    const sortedStrong = lkSortMatches(strongHits);
    const sortedSent = lkSortMatches(sentenceHits).slice(0, 20);
    return lkSortMatches(sortedStrong.concat(sortedSent)).slice(0, 40);
}

function findLookupMatches(bankId, entry, options = {}) {
    if (!entry) return [];
    const isM2Trap = !!options.isM2Trap;
    const focusKanji = options.focusKanji || '';
    const cacheKey = `${bankId}|${isM2Trap ? 'trap' : 'std'}|${entry.stt}|${focusKanji}`;
    if (lookupMatchCache.has(cacheKey)) {
        return lookupMatchCache.get(cacheKey);
    }

    let matches = [];
    if (isM2Trap) {
        matches = findMatchingQuestionsForM2Trap(entry, focusKanji || null);
    } else if (bankId === 'gp_m1' || bankId === 'gp_star' || bankId === 'gp_m3') {
        matches = findMatchingQuestionsForGrammarCard(bankId, entry);
    } else {
        matches = findMatchingQuestionsForVocabCard(bankId, entry);
    }

    lookupMatchCache.set(cacheKey, matches);
    return matches;
}

function getLookupMatchCount(bankId, entry, isM2Trap = false) {
    return findLookupMatches(bankId, entry, { isM2Trap }).length;
}

// ==========================================
// 5. ENTRY RESOLVER & CARD CLICK HOOKS
// ==========================================
function lkResolveEntryByStt(bankId, stt, isM2Trap = false) {
    if (isM2Trap) {
        return typeof KANJI_M2_TRAPS_LIST !== 'undefined'
            ? KANJI_M2_TRAPS_LIST.find(x => x.stt === stt) || null
            : null;
    }
    if (bankId === 'gp_m1') return typeof GP_M1_CHEATSHEET !== 'undefined' ? GP_M1_CHEATSHEET.find(x => x.stt === stt) : null;
    if (bankId === 'gp_star') return typeof GP_STAR_CHEATSHEET !== 'undefined' ? GP_STAR_CHEATSHEET.find(x => x.stt === stt) : null;
    if (bankId === 'gp_m3') return typeof GP_M3_CHEATSHEET !== 'undefined' ? GP_M3_CHEATSHEET.find(x => x.stt === stt) : null;
    if (bankId === 'kanji240') return typeof KANJI_MASTER_LIST !== 'undefined' ? KANJI_MASTER_LIST.find(x => x.stt === stt) : null;
    if (bankId === 'm3_191') return typeof MONDAI3_191_LIST !== 'undefined' ? MONDAI3_191_LIST.find(x => x.stt === stt) : null;
    if (bankId === 'm5_107') return typeof MONDAI5_107_LIST !== 'undefined' ? MONDAI5_107_LIST.find(x => x.stt === stt) : null;
    if (bankId === 'kata78') return typeof KATAKANA_78_LIST !== 'undefined' ? KATAKANA_78_LIST.find(x => x.stt === stt) : null;
    if (bankId === 'hira35') return typeof HIRAGANA_35_LIST !== 'undefined' ? HIRAGANA_35_LIST.find(x => x.stt === stt) : null;
    if (bankId === 'syn80') return typeof SYNONYM_80_PAIRS !== 'undefined' ? SYNONYM_80_PAIRS.find(x => x.stt === stt) : null;
    return null;
}

function lkBuildModalHeaderMeta(bankId, entry, options = {}) {
    if (options.isM2Trap) {
        const focusTxt = options.focusKanji ? ` • Ưu tiên chữ 「${options.focusKanji}」` : '';
        return {
            title: `${entry.group_title}${focusTxt}`,
            subtitle: `${entry.trap_label} — ${entry.diff_tip || ''}`,
            fallbackHtml: `<div style="font-size:14px; color:var(--hub-text-body); line-height:1.6;"><strong>💡 Mẹo phân biệt:</strong> ${lkEscapeHtml(entry.diff_tip)}</div>`
        };
    }
    if (bankId === 'gp_m1' || bankId === 'gp_star' || bankId === 'gp_m3') {
        return {
            title: entry.left_main,
            subtitle: `${entry.category} • ${entry.left_sub || entry.right_main || ''}`,
            fallbackHtml: `<div style="font-size:14.5px; color:var(--hub-text); line-height:1.6;"><strong>📖 Ví dụ:</strong> ${lkEscapeHtml(entry.example_jp)} (${lkEscapeHtml(entry.example_vi)})<div style="margin-top:6px; color:var(--hub-warn-text);">${lkEscapeHtml(entry.trap_note)}</div></div>`
        };
    }
    if (bankId === 'syn80') {
        return {
            title: `${entry.word_a}（${entry.read_a}）＝ ${entry.word_b}`,
            subtitle: `Đồng nghĩa M4 • ${entry.meaning_vi}`,
            fallbackHtml: `<div style="font-size:14.5px;"><strong>${lkEscapeHtml(entry.word_a)} ＝ ${lkEscapeHtml(entry.word_b)}</strong>: ${lkEscapeHtml(entry.meaning_vi)}</div>`
        };
    }
    if (bankId === 'kanji240') {
        return {
            title: `${entry.word}（${entry.reading}）• ${entry.han_viet}`,
            subtitle: `${entry.meaning_vi} • ${entry.exams_str || ''}`,
            fallbackHtml: `<div style="font-size:14.5px;"><strong>${lkEscapeHtml(entry.word)}（${lkEscapeHtml(entry.reading)}）</strong> — ${lkEscapeHtml(entry.meaning_vi)}<div style="margin-top:6px; color:var(--hub-text-sub);">${lkEscapeHtml(entry.trap_note)}</div></div>`
        };
    }
    if (bankId === 'm3_191' || bankId === 'm5_107') {
        return {
            title: `${entry.word}（${entry.reading}）`,
            subtitle: `${entry.meaning_vi} • 🔑 ${entry.collocation || ''}`,
            fallbackHtml: `<div style="font-size:14.5px;"><strong>📖 Câu mẫu:</strong> ${lkEscapeHtml(entry.sample_jp)} (${lkEscapeHtml(entry.sample_vi)})</div>`
        };
    }
    if (bankId === 'kata78') {
        return {
            title: `${entry.word} (${entry.origin})`,
            subtitle: `${entry.meaning_vi} • Thuần Nhật: ${entry.native_jp}`,
            fallbackHtml: `<div style="font-size:14.5px;"><strong>${lkEscapeHtml(entry.word)}</strong> — ${lkEscapeHtml(entry.meaning_vi)}</div>`
        };
    }
    return {
        title: `${entry.word}（＝ ${entry.syn_jp || ''}）`,
        subtitle: `${entry.meaning_vi} • ${entry.freq_badge || ''}`,
        fallbackHtml: `<div style="font-size:14.5px;"><strong>${lkEscapeHtml(entry.word)}</strong> — ${lkEscapeHtml(entry.meaning_vi)}</div>`
    };
}

// Decision 3/4: Smart card click handler that NEVER fights Mask Mode or Action Buttons
function handleLookupCardClick(event, bankId, stt, isM2Trap = false) {
    if (event && event.target && event.target.closest('button, a, input, select')) return;
    if (typeof pairsMaskMode !== 'undefined' && pairsMaskMode !== 'none') return;
    openLookupModalByStt(bankId, stt, { isM2Trap });
}

function handleM2TrapSubClick(event, subEl, trapStt, kanjiChar) {
    if (event && event.target && event.target.closest('button, a')) return;
    if (typeof pairsMaskMode !== 'undefined' && pairsMaskMode !== 'none') {
        if (typeof toggleM2TrapSubMask === 'function') toggleM2TrapSubMask(subEl);
        return;
    }
    if (event) event.stopPropagation();
    openLookupModalByStt('kanji240', trapStt, { isM2Trap: true, focusKanji: kanjiChar });
}

// ==========================================
// 6. MODAL CONTROLLER & RENDERING
// ==========================================
function isLookupModalOpen() {
    return !!lookupModalState.isOpen;
}

function openLookupModalByStt(bankId, stt, options = {}) {
    const entry = lkResolveEntryByStt(bankId, stt, !!options.isM2Trap);
    if (!entry) return;

    const matches = findLookupMatches(bankId, entry, options);
    const meta = lkBuildModalHeaderMeta(bankId, entry, options);

    lookupModalState.isOpen = true;
    lookupModalState.bankId = bankId;
    lookupModalState.title = meta.title;
    lookupModalState.subtitle = meta.subtitle;
    lookupModalState.fallbackExampleHtml = meta.fallbackHtml;
    lookupModalState.detailCardHtml = '';
    lookupModalState.detailCollapsed = false;
    lookupModalState.allMatches = matches;
    lookupModalState.filterGroup = 'all';
    lookupModalState.filteredMatches = matches;
    lookupModalState.currentIndex = 0;
    lookupModalState.attempts = {};
    lookupModalState.preparedCache = {};
    lookupModalState.passageExpanded = false;

    const modal = document.getElementById('lookup-exam-modal');
    if (modal) {
        modal.style.display = 'flex';
        modal.setAttribute('aria-hidden', 'false');
    }
    if (typeof document !== 'undefined' && document.body) {
        document.body.style.overflow = 'hidden';
    }

    const revealChk = document.getElementById('lk-autoreveal-toggle');
    if (revealChk) revealChk.checked = lookupModalState.autoReveal;

    renderLookupModal();
}

function closeLookupModal() {
    lookupModalState.isOpen = false;
    const modal = document.getElementById('lookup-exam-modal');
    if (modal) {
        modal.style.display = 'none';
        modal.setAttribute('aria-hidden', 'true');
    }
    if (typeof document !== 'undefined' && document.body) {
        document.body.style.overflow = '';
    }
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        try { window.speechSynthesis.cancel(); } catch (e) {}
    }
}

function setLookupModalFilter(group) {
    lookupModalState.filterGroup = group;
    lookupModalState.filteredMatches = group === 'all'
        ? lookupModalState.allMatches
        : lookupModalState.allMatches.filter(m => m.sourceGroup === group);
    lookupModalState.currentIndex = 0;
    lookupModalState.passageExpanded = false;
    renderLookupModal();
}

function navLookupModal(delta) {
    const total = lookupModalState.filteredMatches.length;
    if (total <= 1) return;
    const next = lookupModalState.currentIndex + delta;
    if (next < 0 || next >= total) return;
    lookupModalState.currentIndex = next;
    lookupModalState.passageExpanded = false;
    renderLookupModal();
}

function toggleLookupAutoReveal(checked) {
    lookupModalState.autoReveal = !!checked;
    renderLookupModal();
}

function lkGetPreparedItem(match) {
    if (lookupModalState.preparedCache[match.key]) {
        return lookupModalState.preparedCache[match.key];
    }
    const prepared = buildPreparedQuestion(
        match.q,
        { shuffleQ: false, shuffleOpt: false, hideCtx: false, reverseMode: false },
        match.bankId
    );
    lookupModalState.preparedCache[match.key] = prepared;
    return prepared;
}

function selectLookupModalOption(optIdx) {
    const match = lookupModalState.filteredMatches[lookupModalState.currentIndex];
    if (!match) return;
    if (lookupModalState.attempts[match.key] !== undefined) return;
    lookupModalState.attempts[match.key] = optIdx;
    renderLookupModal();
}

function retryCurrentLookupQuestion() {
    const match = lookupModalState.filteredMatches[lookupModalState.currentIndex];
    if (!match) return;
    delete lookupModalState.attempts[match.key];
    renderLookupModal();
}

function lkGetMistakeEntry(bankId, qid) {
    if (typeof BANK_CONFIGS === 'undefined' || !BANK_CONFIGS[bankId]) return null;
    if (typeof activeBank !== 'undefined' && activeBank === bankId && typeof mistakesMap !== 'undefined') {
        return mistakesMap[qid] || null;
    }
    try {
        const raw = JSON.parse(localStorage.getItem(BANK_CONFIGS[bankId].keys.mistakes)) || {};
        return raw[qid] || null;
    } catch (e) {
        return null;
    }
}

function toggleLookupCurrentMistake() {
    const match = lookupModalState.filteredMatches[lookupModalState.currentIndex];
    if (!match || typeof BANK_CONFIGS === 'undefined' || !BANK_CONFIGS[match.bankId]) return;

    const cfg = BANK_CONFIGS[match.bankId];
    let bMap = {};
    try { bMap = JSON.parse(localStorage.getItem(cfg.keys.mistakes)) || {}; } catch (e) { bMap = {}; }

    const alreadyIn = !!bMap[match.q.id];
    if (alreadyIn) {
        delete bMap[match.q.id];
        localStorage.setItem(cfg.keys.mistakes, JSON.stringify(bMap));
        if (typeof syncMistakeToHubSrs === 'function') syncMistakeToHubSrs(match.q, match.bankId, true);
    } else {
        bMap[match.q.id] = {
            streak: 0,
            wrongCount: 0,
            flagged: true,
            lastAt: new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' })
        };
        localStorage.setItem(cfg.keys.mistakes, JSON.stringify(bMap));
        if (typeof syncMistakeToHubSrs === 'function') syncMistakeToHubSrs(match.q, match.bankId, false);
    }

    if (typeof activeBank !== 'undefined' && activeBank === match.bankId && typeof mistakesMap !== 'undefined') {
        if (alreadyIn) delete mistakesMap[match.q.id];
        else mistakesMap[match.q.id] = bMap[match.q.id];
        const topCnt = document.getElementById('top-mistake-count');
        if (topCnt) topCnt.textContent = Object.keys(mistakesMap).length;
        if (typeof renderPairsTable === 'function' && document.getElementById('view-pairs')?.style.display === 'block') {
            renderPairsTable();
        }
    }

    renderLookupModal();
}

function lkCanPlayAudioNow(match, isRevealed) {
    if (!match || !match.q || !match.q.sentence_tts) return false;
    return !!isRevealed;
}

function speakCurrentLookupModal() {
    const match = lookupModalState.filteredMatches[lookupModalState.currentIndex];
    if (!match) return;
    const chosen = lookupModalState.attempts[match.key];
    const isRevealed = chosen !== undefined || lookupModalState.autoReveal;
    if (!lkCanPlayAudioNow(match, isRevealed)) return;
    if (typeof speakJapanese === 'function') {
        speakJapanese(match.q.sentence_tts);
    }
}

function toggleLookupDetailCard() {
    lookupModalState.detailCollapsed = !lookupModalState.detailCollapsed;
    renderLookupModal();
}

function toggleLookupPassageExpand() {
    lookupModalState.passageExpanded = !lookupModalState.passageExpanded;
    const box = document.getElementById('lk-passage-body');
    const btn = document.getElementById('lk-passage-expand-btn');
    if (box) box.classList.toggle('expanded', lookupModalState.passageExpanded);
    if (btn) {
        btn.innerHTML = lookupModalState.passageExpanded
            ? '<i class="fa-solid fa-compress"></i> Thu gọn'
            : '<i class="fa-solid fa-expand"></i> Mở rộng đoạn văn';
    }
}

function lkBuildInstructionText(item) {
    const orig = item.orig;
    if (item.bankId === 'gp_m1') return '文法 問題1：Chọn ngữ pháp / trợ từ / kính ngữ phù hợp nhất điền vào chỗ trống （　　　）.';
    if (item.bankId === 'gp_star') return '文法 問題2 (★)：Sắp xếp 4 mảnh thành câu đúng và chọn mảnh rơi đúng vị trí dấu sao ★.';
    if (item.bankId === 'gp_m3') return '文法 問題3：Đọc đoạn văn tô sáng phía trên và chọn đáp án phù hợp cho chỗ trống.';
    if (item.bankId === 'pastN3') {
        if (orig.section === 'moji_goi') {
            if (orig.mondai === 1) return '問題1：Chọn cách đọc Hiragana đúng nhất cho phần gạch chân.';
            if (orig.mondai === 2) return '問題2：Chọn chữ Kanji đúng nhất tương ứng với phần gạch chân.';
            if (orig.mondai === 3) return '問題3：Chọn từ thích hợp nhất điền vào chỗ trống （　　　）.';
            if (orig.mondai === 4) return '問題4：Chọn từ / cụm từ có nghĩa gần nhất với phần gạch chân.';
            if (orig.mondai === 5) return '問題5：Chọn câu sử dụng từ gạch chân đúng ngữ cảnh nhất.';
        } else if (orig.section === 'bunpou') {
            if (orig.mondai === 1) return '文法 問題1：Chọn ngữ pháp đúng nhất điền vào chỗ trống （　　　）.';
            if (orig.mondai === 2) return '文法 問題2 (★)：Sắp xếp 4 mảnh và chọn mảnh rơi vào vị trí ★.';
            if (orig.mondai === 3) return '文法 問題3：Đọc đoạn văn phía trên và chọn đáp án cho chỗ trống tô sáng.';
        } else if (orig.section === 'dokkai') {
            return `読解 問題${orig.mondai || ''}：Đọc đoạn văn phía trên và chọn câu trả lời đúng nhất.`;
        }
    }
    if (item.bankId === 'm3_191') return '問題3 (文脈規定)：Chọn từ thích hợp nhất điền vào chỗ trống （　　　）.';
    if (item.bankId === 'm5_107') return '問題5 (用法)：Chọn 1 câu sử dụng từ gạch chân ĐÚNG NGỮ CẢNH & CỤM KẾT HỢP nhất.';
    if (item.bankId === 'hira35') return '問題3：Chọn từ Hiragana / từ láy thích hợp nhất điền vào chỗ trống （　　　）.';
    if (item.bankId === 'kata78') return '問題3：Chọn từ Katakana thích hợp nhất điền vào chỗ trống （　　　）.';
    if (item.bankId === 'syn80') return '問題4：Chọn từ hoặc cụm từ có ý nghĩa gần nhất với phần gạch chân.';
    return item.effectiveMondai === 1
        ? '問題1：Chọn cách đọc Hiragana chính xác nhất cho phần gạch chân.'
        : '問題2：Chọn chữ Kanji chính xác nhất tương ứng với phần gạch chân.';
}

function renderLookupModal() {
    const titleEl = document.getElementById('lk-modal-title');
    const subEl = document.getElementById('lk-modal-sub');
    const counterEl = document.getElementById('lk-modal-counter');
    const filterBar = document.getElementById('lk-filter-bar');
    const stageEl = document.getElementById('lk-stage-content');
    const prevBtn = document.getElementById('lk-prev-btn');
    const nextBtn = document.getElementById('lk-next-btn');
    const footerCounter = document.getElementById('lk-footer-counter');
    if (!stageEl) return;

    if (titleEl) titleEl.textContent = lookupModalState.title;
    if (subEl) subEl.textContent = lookupModalState.subtitle;

    const all = lookupModalState.allMatches;
    const list = lookupModalState.filteredMatches;
    const total = list.length;

    if (filterBar) {
        const counts = { origin: 0, same: 0, past: 0, other: 0 };
        all.forEach(m => { if (counts[m.sourceGroup] !== undefined) counts[m.sourceGroup]++; });
        const activeGroups = Object.values(counts).filter(c => c > 0).length;
        if (activeGroups > 1) {
            filterBar.style.display = 'flex';
            const pills = [
                { id: 'all', lbl: `Tất cả (${all.length})` },
                counts.origin ? { id: 'origin', lbl: `⭐ Câu gốc (${counts.origin})` } : null,
                counts.same ? { id: 'same', lbl: `Cùng kho (${counts.same})` } : null,
                counts.past ? { id: 'past', lbl: `📜 Đề Thật (${counts.past})` } : null,
                counts.other ? { id: 'other', lbl: `Kho khác (${counts.other})` } : null
            ].filter(Boolean);
            filterBar.innerHTML = pills.map(p => `
                <button type="button" class="lk-filter-pill ${lookupModalState.filterGroup === p.id ? 'active' : ''}" onclick="setLookupModalFilter('${p.id}')">${p.lbl}</button>
            `).join('');
        } else {
            filterBar.style.display = 'none';
            filterBar.innerHTML = '';
        }
    }

    const detailHtml = lookupModalState.detailCardHtml ? `
        <div class="lk-detail-card ${lookupModalState.detailCollapsed ? 'collapsed' : ''}">
            <div class="lk-detail-head">
                <span><i class="fa-solid fa-book-open" style="color: var(--primary);"></i> Giải Phẫu Chi Tiết & Ví Dụ Thực Tế</span>
                <button type="button" class="btn-pill" style="padding: 3px 9px; font-size: 11.5px;" onclick="toggleLookupDetailCard()">
                    <i class="fa-solid fa-chevron-${lookupModalState.detailCollapsed ? 'down' : 'up'}"></i> ${lookupModalState.detailCollapsed ? 'Mở chi tiết' : 'Thu gọn'}
                </button>
            </div>
            ${lookupModalState.detailCollapsed ? '' : `<div class="lk-detail-body">${lookupModalState.detailCardHtml}</div>`}
        </div>
    ` : '';

    if (total === 0) {
        if (counterEl) counterEl.textContent = lookupModalState.detailCardHtml ? 'Chi tiết' : '0 câu đề';
        if (footerCounter) footerCounter.textContent = '0 / 0';
        if (prevBtn) prevBtn.disabled = true;
        if (nextBtn) nextBtn.disabled = true;
        if (lookupModalState.detailCardHtml) {
            stageEl.innerHTML = `
                ${detailHtml}
                <div style="text-align: center; padding: 12px 14px; border-radius: 10px; background: var(--hub-surface-2); border: 1px dashed var(--hub-border-strong); font-size: 12.5px; color: var(--hub-text-sub); margin-top: 10px;">
                    <i class="fa-solid fa-circle-info" style="color: var(--primary);"></i> Chưa có câu trắc nghiệm trùng khớp trực tiếp trong kho đề hiện tại — hãy ôn kỹ ví dụ & bẫy ở khung trên nhé.
                </div>
            `;
        } else {
            stageEl.innerHTML = `
                <div class="lk-empty-box">
                    <i class="fa-solid fa-book-open" style="font-size: 32px; color: var(--primary); margin-bottom: 10px;"></i>
                    <h4 style="margin: 0 0 6px 0; color: var(--hub-text);">Thẻ này chưa có câu hỏi trực tiếp trong kho đề hiện tại</h4>
                    <p style="font-size: 13px; color: var(--hub-text-sub); margin-bottom: 14px;">Bạn có thể ôn nhanh ví dụ & mẹo cốt lõi ngay dưới đây:</p>
                    <div style="text-align: left; padding: 14px; border-radius: 12px; background: var(--hub-surface); border: 1px solid var(--hub-border);">
                        ${lookupModalState.fallbackExampleHtml}
                    </div>
                </div>
            `;
        }
        return;
    }

    const idx = Math.min(lookupModalState.currentIndex, total - 1);
    lookupModalState.currentIndex = idx;
    const match = list[idx];
    const prepared = lkGetPreparedItem(match);
    const orig = prepared.orig;
    const chosen = lookupModalState.attempts[match.key];
    const isAnswered = chosen !== undefined;
    const isRevealed = isAnswered || lookupModalState.autoReveal;
    const canAudio = lkCanPlayAudioNow(match, isRevealed);
    const mistakeEntry = lkGetMistakeEntry(match.bankId, orig.id);
    const inMistakes = !!mistakeEntry;

    if (counterEl) counterEl.textContent = `Câu ${idx + 1} / ${total}`;
    if (footerCounter) footerCounter.textContent = `Câu ${idx + 1} / ${total}`;
    if (prevBtn) prevBtn.disabled = idx === 0;
    if (nextBtn) nextBtn.disabled = idx === total - 1;

    const passage = (match.bankId === 'gp_m3' || match.bankId === 'pastN3') && typeof getPassageForQuestion === 'function'
        ? getPassageForQuestion(orig)
        : null;
    let passageHtml = '';
    if (passage) {
        const sumBlock = (isRevealed && passage.summary_vi)
            ? `<div class="passage-summary-box" style="margin-top: 10px;"><strong>📖 Tóm tắt mạch bài:</strong> ${passage.summary_vi}</div>`
            : '';
        passageHtml = `
            <div class="lk-passage-wrap">
                <div class="lk-passage-head">
                    <span style="font-weight: 700; font-size: 13px; color: var(--hub-text);"><i class="fa-solid fa-file-lines" style="color: var(--primary);"></i> ${lkEscapeHtml(passage.title || 'Đoạn văn ngữ cảnh')}</span>
                    <button type="button" class="btn-pill" id="lk-passage-expand-btn" style="padding: 3px 9px; font-size: 11.5px;" onclick="toggleLookupPassageExpand()">
                        <i class="fa-solid fa-${lookupModalState.passageExpanded ? 'compress' : 'expand'}"></i> ${lookupModalState.passageExpanded ? 'Thu gọn' : 'Mở rộng đoạn văn'}
                    </button>
                </div>
                <div class="passage-body lk-passage-body ${lookupModalState.passageExpanded ? 'expanded' : ''}" id="lk-passage-body">${passage.html}</div>
                ${sumBlock}
            </div>
        `;
    }

    const isLongSentence = ((match.bankId === 'pastN3' || match.bankId === 'gp_m1' || match.bankId === 'gp_star' || match.bankId === 'gp_m3') && (orig.passage_id || (orig.sentence_html || '').length > 65));
    const footnoteHtml = (orig.hint && orig.hint.trim().startsWith('＊'))
        ? `<div class="q-hint" style="margin-bottom: 12px;">${lkEscapeHtml(orig.hint)}</div>`
        : '';

    const hasLongOpt = match.bankId === 'm5_107' || ((match.bankId === 'pastN3' || match.bankId === 'gp_m1' || match.bankId === 'gp_star' || match.bankId === 'gp_m3') && prepared.options.some(o => o.length > 14));
    const optsHtml = prepared.options.map((optTxt, oi) => {
        let cls = 'exam-opt-btn' + (hasLongOpt ? ' opt-vi-mode' : '');
        if (isRevealed) {
            cls += ' locked-opt';
            if (oi === prepared.correctIdx) cls += ' correct';
            else if (isAnswered && oi === chosen) cls += ' wrong';
        }
        return `
            <button type="button" class="${cls}" onclick="selectLookupModalOption(${oi})">
                <span class="opt-key">${oi + 1}</span>
                <span>${optTxt}</span>
            </button>
        `;
    }).join('');

    let expHtml = '';
    if (isRevealed && typeof renderExplanationHTML === 'function') {
        const effectiveChosen = isAnswered ? chosen : prepared.correctIdx;
        let rendered = renderExplanationHTML(prepared, effectiveChosen);
        if (!isAnswered && lookupModalState.autoReveal) {
            rendered = rendered.replace(
                '<span style="color: var(--hub-ok-text);"><i class="fa-solid fa-circle-check"></i> Chính xác!</span>',
                `<span style="color: var(--primary);"><i class="fa-solid fa-eye"></i> Xem nhanh đáp án — Đáp án đúng là số ${prepared.correctIdx + 1}: <strong>${prepared.options[prepared.correctIdx]}</strong></span>`
            );
        }
        const retryBtnHtml = isAnswered
            ? `<div style="display:flex; justify-content:flex-end; margin-top:8px;"><button type="button" class="btn-pill" style="padding: 4px 11px; font-size: 12px;" onclick="retryCurrentLookupQuestion()"><i class="fa-solid fa-rotate-left"></i> Ẩn lại để bấm thử câu này</button></div>`
            : '';
        expHtml = rendered + retryBtnHtml;
    }

    const bankTargetName = (typeof BANK_CONFIGS !== 'undefined' && BANK_CONFIGS[match.bankId]) ? BANK_CONFIGS[match.bankId].name : match.bankId;
    const originPillCls = match.sourceGroup === 'origin' ? 'core' : (match.sourceGroup === 'past' ? 'pred' : 'full');

    const detailExamDivider = lookupModalState.detailCardHtml ? `
        <div class="lk-detail-divider">
            <span><i class="fa-solid fa-scroll" style="color: var(--primary);"></i> Câu hỏi đề thi thật minh họa (${total} câu — bấm thử hoặc lướt ← →)</span>
        </div>
    ` : '';

    stageEl.innerHTML = `
        ${detailHtml}
        ${detailExamDivider}
        <div class="lk-q-meta-bar">
            <div style="display: flex; align-items: center; gap: 6px; flex-wrap: wrap;">
                <span class="tier-pill ${originPillCls}">${lkEscapeHtml(match.sourceLabel)}</span>
                <span class="q-tag" style="background: var(--hub-surface-2); color: var(--hub-text-body);">${lkEscapeHtml(match.matchReason)}</span>
            </div>
            <div style="display: flex; align-items: center; gap: 6px; flex-wrap: wrap;">
                <button type="button" class="btn-pill" style="padding: 5px 10px; font-size: 12px; ${canAudio ? '' : 'opacity: 0.45; cursor: not-allowed;'}"
                    onclick="speakCurrentLookupModal()" ${canAudio ? '' : 'disabled'}
                    title="${canAudio ? 'Nghe phát âm câu tiếng Nhật (Phím Space)' : 'Chọn đáp án hoặc bật Hiện sẵn đáp án để nghe câu (tránh lộ đáp án)'}">
                    <i class="fa-solid fa-volume-high"></i> Nghe (Space)
                </button>
                <button type="button" class="btn-pill ${inMistakes ? 'warn' : 'danger'}" style="padding: 5px 11px; font-size: 12px;"
                    onclick="toggleLookupCurrentMistake()"
                    title="Lưu / Bỏ câu này trong Kho Phục Thù [0/2] của ${lkEscapeHtml(bankTargetName)} (Phím F)">
                    <i class="fa-solid fa-${inMistakes ? 'fire' : 'flag'}"></i> ${inMistakes ? `Trong Kho Phục Thù [${mistakeEntry.streak || 0}/2]` : 'Lưu Phục Thù (F)'}
                </button>
            </div>
        </div>

        ${passageHtml}

        <div class="q-instruction" style="margin-bottom: 12px; font-size: 13px; padding: 8px 12px;">
            ${lkBuildInstructionText(prepared)}
        </div>

        <div class="q-sentence" style="margin-bottom: 14px; ${isLongSentence ? 'font-size: 18px; text-align: left; padding: 14px 16px;' : 'font-size: 20px; padding: 18px 16px;'}">
            ${prepared.displayHtml}
        </div>
        ${footnoteHtml}

        <div class="exam-options-grid" style="grid-template-columns: ${hasLongOpt ? '1fr' : ''}; gap: 10px;">
            ${optsHtml}
        </div>

        ${expHtml}
    `;

    if (passage) {
        const bodyEl = document.getElementById('lk-passage-body');
        if (bodyEl) {
            bodyEl.querySelectorAll('.p-anchor').forEach(el => el.classList.remove('active-anchor'));
            const activeAnchors = bodyEl.querySelectorAll(`.p-anchor[data-qid="${orig.id}"]`);
            if (activeAnchors.length > 0) {
                activeAnchors.forEach(el => el.classList.add('active-anchor'));
                try {
                    activeAnchors[0].scrollIntoView({ behavior: 'auto', block: 'center' });
                } catch (e) {}
            }
        }
    }

    const scrollBox = document.getElementById('lk-modal-body');
    if (scrollBox && !isAnswered) {
        scrollBox.scrollTop = 0;
    }
}

// ==========================================
// 7. KEYBOARD SHORTCUTS & TOUCH SWIPE
// ==========================================
function setupLookupModalEvents() {
    if (typeof document === 'undefined') return;

    document.addEventListener('keydown', (e) => {
        if (!lookupModalState.isOpen) return;

        if (e.key === 'Escape') {
            e.preventDefault();
            e.stopImmediatePropagation();
            closeLookupModal();
            return;
        }
        if (e.key === 'ArrowRight') {
            e.preventDefault();
            e.stopImmediatePropagation();
            navLookupModal(1);
            return;
        }
        if (e.key === 'ArrowLeft') {
            e.preventDefault();
            e.stopImmediatePropagation();
            navLookupModal(-1);
            return;
        }
        if (['1', '2', '3', '4'].includes(e.key)) {
            e.preventDefault();
            e.stopImmediatePropagation();
            selectLookupModalOption(parseInt(e.key, 10) - 1);
            return;
        }
        if (e.key === 'f' || e.key === 'F') {
            e.preventDefault();
            e.stopImmediatePropagation();
            toggleLookupCurrentMistake();
            return;
        }
        if (e.code === 'Space') {
            e.preventDefault();
            e.stopImmediatePropagation();
            speakCurrentLookupModal();
            return;
        }
    }, true);

    const modal = document.getElementById('lookup-exam-modal');
    if (modal) {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) closeLookupModal();
        });
        modal.addEventListener('touchstart', (e) => {
            if (e.touches && e.touches.length === 1) {
                lookupModalState.touchStartX = e.touches[0].clientX;
                lookupModalState.touchStartY = e.touches[0].clientY;
            }
        }, { passive: true });
        modal.addEventListener('touchend', (e) => {
            if (!e.changedTouches || e.changedTouches.length !== 1) return;
            const dx = e.changedTouches[0].clientX - lookupModalState.touchStartX;
            const dy = e.changedTouches[0].clientY - lookupModalState.touchStartY;
            if (Math.abs(dx) > 65 && Math.abs(dx) > Math.abs(dy) * 1.6) {
                if (dx < 0) navLookupModal(1);
                else navLookupModal(-1);
            }
        }, { passive: true });
    }
}

if (typeof document !== 'undefined') {
    document.addEventListener('DOMContentLoaded', setupLookupModalEvents);
}
