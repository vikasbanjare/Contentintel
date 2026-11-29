// ContentIntel -- Ads tab (r65). Four modes:
//   Check & improve · Ideas (ranked) · Create from scratch · Image prompts
// Character limits, risky-phrase flags and RSA coverage are computed in the
// browser: exact, free and never guessed by the model. The model does judgement,
// ideas and copy. Everything sits in one IIFE so top-level names can't collide
// with the other babel scripts.
(function () {
const { MOODS: TM, Block: TB, ScoreItem: TSI, Issue: TIs, CopyBlock: TCB, ChipGroup: TCG, WorkHead: TWH, LoadingResults: TLR } = window;

// ── Platform specs ──────────────────────────────────────────────────────────
// Single source for every limit in this tab. Update here after re-checking the
// official pages (see docs/ads-policy-research.md).
// Meta: Ads Guide (Facebook Feed image) gives a 27-char headline and 50-150 char
// primary text; the ~125 cut-off is where "See more" appears on feed.
// Google: RSA limits from support.google.com/google-ads/answer/7684791.
const AD_SPEC = {
  meta:   { primary: 125, primaryMin: 50, primaryMax: 150, headline: 27, description: 25 },
  google: { headline: 30, headlineMin: 3, headlineMax: 15, description: 90, descMin: 2, descMax: 4, keywordsMax: 10 },
};

// ── Placement specs (image & video) ─────────────────────────────────────────
// conf: "official" = read on the platform's own page; "secondary" = consistent
// across several third-party guides but not read on the official page.
// ratio is the exact export ratio; w x h is the recommended export size.
const AD_FORMATS = [
  { id: 'meta-feed-45',   platform: 'Meta', place: 'Facebook & Instagram Feed', kind: 'image', ratio: '4:5',  w: 1440, h: 1800, min: '600×750 (FB)', maxFile: '30 MB', tolerance: '3% (FB) / 1% (IG)', safe: 'No overlay UI. Keep text inside the frame edges.', conf: 'official' },
  { id: 'meta-square',    platform: 'Meta', place: 'Feed square, carousel, Marketplace, Right column', kind: 'image', ratio: '1:1', w: 1080, h: 1080, min: '600×600', maxFile: '30 MB', tolerance: '3%', safe: 'Carousel cards must be 1:1. Meta crops 4:5 cards.', conf: 'secondary' },
  { id: 'meta-story',     platform: 'Meta', place: 'Stories & Reels (FB + IG)', kind: 'image', ratio: '9:16', w: 1440, h: 2560, min: '500 px wide', maxFile: '30 MB', tolerance: '1%', safe: 'Keep text and logos out of the top ~14%, bottom ~35% and sides ~6%.', conf: 'secondary' },
  { id: 'meta-video-916', platform: 'Meta', place: 'Reels / Stories video', kind: 'video', ratio: '9:16', w: 1080, h: 1920, min: '500 px wide', maxFile: '4 GB', tolerance: '1%', safe: 'Same 14/35/6% safe zone as Stories. Length 1 s to 60 min (Stories) / up to 15 min (IG Reels).', conf: 'secondary' },
  { id: 'google-land',    platform: 'Google', place: 'Demand Gen, PMax, Display landscape', kind: 'image', ratio: '1.91:1', w: 1200, h: 628, min: '600×314', maxFile: '5 MB', tolerance: '—', safe: 'Keep key content in the centre 80%. No text overlays unless at least one image per ratio is overlay-free.', conf: 'official' },
  { id: 'google-square',  platform: 'Google', place: 'Demand Gen, PMax, Display square', kind: 'image', ratio: '1:1', w: 1200, h: 1200, min: '300×300', maxFile: '5 MB', tolerance: '—', safe: 'Keep key content in the centre 80%.', conf: 'official' },
  { id: 'google-portrait', platform: 'Google', place: 'Demand Gen, PMax portrait', kind: 'image', ratio: '4:5', w: 960, h: 1200, min: '480×600', maxFile: '5 MB', tolerance: '—', safe: 'Keep key content in the centre 80%.', conf: 'official' },
  { id: 'google-video-916', platform: 'Google', place: 'YouTube Shorts / Demand Gen vertical video', kind: 'video', ratio: '9:16', w: 1080, h: 1920, min: '720×1280', maxFile: 'per YouTube upload', tolerance: '—', safe: 'Keep text in the central area clear of the Shorts UI.', conf: 'secondary' },
  { id: 'google-video-169', platform: 'Google', place: 'YouTube in-stream, Demand Gen horizontal video', kind: 'video', ratio: '16:9', w: 1920, h: 1080, min: '1280×720', maxFile: 'per YouTube upload', tolerance: '—', safe: 'Videos under 10 s cannot serve in YouTube in-stream.', conf: 'secondary' },
];
const formatById = (id) => AD_FORMATS.find(f => f.id === id) || AD_FORMATS[0];

// ── Categories (auto-detected or chosen) ────────────────────────────────────
// regulated = Meta special ad category / Google certification risk. The notes are
// injected into the AI prompt so copy and ideas respect that category.
const AD_CATEGORIES = [
  { id: 'ecom',       label: 'E-commerce / products',   regulated: false, notes: 'Prices, shipping and returns must be accurate. Avoid "lowest price" or "#1" without proof.' },
  { id: 'fashion',    label: 'Fashion & apparel',       regulated: false, notes: 'Never imply a body flaw ("hide your belly"). Before/after imagery is restricted on Meta.' },
  { id: 'beauty',     label: 'Beauty & skincare',       regulated: false, notes: 'No guaranteed results ("erases wrinkles in 7 days"). No medical-condition implication. Before/after is restricted.' },
  { id: 'health',     label: 'Health & fitness',        regulated: true,  notes: 'No cure, treat or guaranteed weight-loss claims. No personal-attribute copy ("Struggling with belly fat?"). Some health products need Google certification.' },
  { id: 'food',       label: 'Food, drink & restaurants', regulated: false, notes: 'Alcohol is restricted on both platforms (age gating and certification). Promotions must be accurate and dated.' },
  { id: 'education',  label: 'Courses & education',     regulated: false, notes: 'No income or outcome guarantees ("earn $5k a month"). Accreditation and job-placement claims need proof.' },
  { id: 'finance',    label: 'Finance, loans & crypto', regulated: true,  notes: 'Loans fall under Meta\'s Credit special category. Google usually needs financial-services certification. No guaranteed returns; crypto and high-yield claims are restricted.' },
  { id: 'realestate', label: 'Real estate & housing',   regulated: true,  notes: 'Meta housing special category: limited targeting (no age, gender or ZIP targeting). No discriminatory or exclusionary language.' },
  { id: 'saas',       label: 'SaaS, apps & software',   regulated: false, notes: 'Free-trial and pricing terms must be visible. "#1" or "best" needs a named source.' },
  { id: 'b2b',        label: 'B2B services & agencies', regulated: false, notes: 'Case-study numbers need a source. Avoid "guaranteed leads" or "guaranteed ROI".' },
  { id: 'local',      label: 'Local business & services', regulated: false, notes: 'Location, hours and availability claims must be accurate and current.' },
  { id: 'travel',     label: 'Travel & hospitality',    regulated: false, notes: 'Price, availability and dates must be accurate and current.' },
  { id: 'creator',    label: 'Creator, coaching & info products', regulated: false, notes: 'Income claims and "secret system" framing get disapproved unless provable. Use real, typical outcomes only.' },
  { id: 'other',      label: 'Other / general',         regulated: false, notes: 'Apply the universal platform rules only.' },
];
const catById = (id) => AD_CATEGORIES.find(c => c.id === id) || AD_CATEGORIES[AD_CATEGORIES.length - 1];

// ── Deterministic copy rules (no AI) ────────────────────────────────────────
// Each rule is a conservative pattern-level flag. It is a pre-check to catch
// obvious problems early; it is not a policy approval.
const AD_RULES = [
  { re: /\b(cures?|cured|treats?|heals?|miracle|instant(ly)? (results|fix))\b/i, level: 'red', rule: 'Medical or miracle claim', fix: 'Remove cure/treat/heal/miracle wording. Most products are disapproved for it.' },
  { re: /\blose\s+\d+\s*(kg|lbs?|pounds?|inches|cm)\b/i, level: 'red', rule: 'Specific weight or size result', fix: 'Replace with the real mechanism or a typical, sourced result.' },
  { re: /\b(earn|make)\s+\$?\d[\d,]*\s*(a|per|\/)\s*(day|week|month)\b/i, level: 'red', rule: 'Income claim', fix: 'Income examples need a typical-result disclosure. Safer to drop the number.' },
  { re: /\b(your (body|weight|skin|debt|bank|health|salary|income|age|finances?|credit score))\b/i, level: 'red', rule: 'Personal attribute (Meta)', fix: 'Do not assert the viewer\'s body, finances or health. Describe the product, not the person.' },
  { re: /\b(are you|do you|have you|struggling with|tired of)\b/i, level: 'yellow', rule: 'Possible personal-attribute copy', fix: 'Meta can disapprove copy that implies a personal trait. Lead with the product benefit instead.' },
  { re: /\b(guaranteed?|guarantee)\b/i, level: 'yellow', rule: 'Guarantee claim', fix: 'Only say "guarantee" if the terms (what, how long, refund rule) are on the landing page.' },
  { re: /\b(best|#1|number one|top[- ]rated|no\.?\s?1)\b/i, level: 'yellow', rule: 'Superlative needs proof', fix: 'Name the source ("rated 4.8 by 2,300 buyers") or drop the superlative.' },
  { re: /before\s*(and|&|\/)\s*after/i, level: 'yellow', rule: 'Before/after framing', fix: 'Meta restricts before/after imagery and claims. Avoid the framing in copy and creative.' },
  { re: /(!{2,}|\?{2,}|!\?|\?!)/, level: 'yellow', rule: 'Repeated punctuation', fix: 'Use one mark. Google disapproves excessive punctuation.' },
  { re: /\b[A-Z]{4,}\b/, level: 'yellow', rule: 'All-caps word', fix: 'Use sentence case. All-caps reads as shouting and can be disapproved on Google.' },
  { re: /\b(click here)\b/i, level: 'yellow', rule: 'Generic call to action', fix: 'Use a specific CTA that says what happens next.' },
  { re: /\b(shocking|sensational|you won'?t believe|doctors hate)\b/i, level: 'yellow', rule: 'Sensational wording (Meta)', fix: 'Meta prohibits shocking or sensational copy. State the benefit plainly.' },
];

function adLintField(text, limit) {
  const t = String(text || '');
  const out = [];
  if (limit && t.length > limit) out.push({ level: 'red', rule: 'Over the character limit', fix: `${t.length - limit} characters over ${limit}. Cut ${t.length - limit} characters.` });
  AD_RULES.forEach(r => { if (r.re.test(t)) out.push({ level: r.level, rule: r.rule, fix: r.fix }); });
  return out;
}

// Coverage for a Google RSA: how many distinct headlines and descriptions exist.
function adRsaCoverage(headlines, descriptions) {
  const hs = headlines.filter(Boolean), ds = descriptions.filter(Boolean);
  const issues = [];
  const uniqH = new Set(hs.map(h => h.trim().toLowerCase())).size;
  if (hs.length < AD_SPEC.google.headlineMin) issues.push({ level: 'red', rule: 'Too few headlines', fix: `Google needs at least ${AD_SPEC.google.headlineMin} headlines. You have ${hs.length}.` });
  else if (uniqH < AD_SPEC.google.headlineMax) issues.push({ level: 'yellow', rule: 'Headline coverage', fix: `${uniqH} of ${AD_SPEC.google.headlineMax} headlines used. More distinct headlines give the system more combinations.` });
  if (uniqH < hs.length) issues.push({ level: 'yellow', rule: 'Duplicate headlines', fix: 'Two headlines are the same. Replace one so each adds a new angle.' });
  if (ds.length < AD_SPEC.google.descMin) issues.push({ level: 'red', rule: 'Too few descriptions', fix: `Google needs at least ${AD_SPEC.google.descMin} descriptions.` });
  return { hs, ds, issues, uniqH };
}

function clamp(n, lo = 0, hi = 100) { n = Number(n); if (!isFinite(n)) return lo; return Math.max(lo, Math.min(hi, Math.round(n))); }
function parseJSONLoose(text) {
  const m = String(text || '').match(/\{[\s\S]*\}/);
  if (!m) return null;
  try { return JSON.parse(m[0]); } catch (e) { return null; }
}
const linesOf = (s) => String(s || '').split('\n').map(x => x.trim()).filter(Boolean);
const LEVEL_TO_TL = { red: 'red', yellow: 'yellow', green: 'green' };

// Platform rules injected into every prompt. Keep the numbers in sync with AD_SPEC.
const AD_POLICY_BRIEF = [
  `META (Feed, Stories, Reels): the feed shows about ${AD_SPEC.meta.primary} characters of primary text before "See More", so the hook goes in the first line. Headlines and descriptions get cut around ${AD_SPEC.meta.headline} characters on mobile. Meta's Advertising Standards prohibit asserting or implying a viewer's personal attributes, misleading or unsubstantiated claims, and restrict before/after framing. Special Ad Categories (credit, employment, housing, social issues, elections, politics) limit copy and targeting.`,
  `GOOGLE (Responsive Search Ads): ${AD_SPEC.google.headlineMin} to ${AD_SPEC.google.headlineMax} headlines of at most ${AD_SPEC.google.headline} characters, and ${AD_SPEC.google.descMin} to ${AD_SPEC.google.descMax} descriptions of at most ${AD_SPEC.google.description} characters. No excessive capitalisation or punctuation, no unsubstantiated superlatives, no misrepresentation. Regulated categories need certification.`,
].join('\n');

const AD_SYS_BASE = [
  'You are ContentIntel\'s paid-ads specialist for Meta (Facebook and Instagram) and Google Ads. You know how copy is truncated and displayed, and what gets disapproved.',
  'Reply with ONLY one JSON object. No prose outside it. The app counts characters, so keep every string within its limit.',
  'LANGUAGE: write the ad copy in the language of the brief. If unclear, use English.',
  'NEVER invent statistics, awards, prices, guarantees, or testimonials. If the brief lacks a proof point, write copy that does not need one.',
  AD_POLICY_BRIEF,
].join('\n\n');

// Private ads research lives in the Worker (research7.js -> worker.js) and is
// merged into getResearch('ads') for signed-in users. Never shipped in index.html.
// The built-in stub guidance is one short line, so anything that short is skipped.
function serverAdsResearch() {
  try {
    const r = window.getResearch ? window.getResearch('ads') : null;
    const g = r && r.systemGuidance;
    return g && g.length > 200 ? `PRIVATE ADS RESEARCH (apply what is relevant):\n"""\n${g}\n"""` : '';
  } catch (e) { return ''; }
}

function catBlock(catId) {
  const c = catById(catId);
  return `CATEGORY: ${c.label}${c.regulated ? ' (REGULATED: follow the category notes strictly)' : ''}. ${c.notes}`;
}

// ── Prompt builders (one per mode) ──────────────────────────────────────────
function checkSystem(catId) {
  return [AD_SYS_BASE, serverAdsResearch(), catBlock(catId),`TASK: Review the ad the user pasted. Judge it the way a buyer scrolling the feed (Meta) or a searcher (Google) would see it. Return JSON:
{"scores":[{"name":"Scroll-stop","score":0-100,"why":"<=20 words"},{"name":"Clarity","score":0-100,"why":"..."},{"name":"Proof","score":0-100,"why":"..."},{"name":"CTA fit","score":0-100,"why":"..."},{"name":"Policy safety","score":0-100,"why":"..."}],
"issues":[{"level":"red|yellow|green","text":"what is wrong, <=25 words","fix":"exact fix, <=25 words"}],
"policyFlags":[{"rule":"name of the rule","why":"<=25 words","severity":"high|medium|low"}],
"rewrites":{"primary":["3 stronger Meta primary texts, hook in first 125 characters"],"headline":["3 Meta headlines <=27 chars"],"headlines":["up to 15 Google headlines <=30 chars"],"descriptions":["up to 4 Google descriptions <=90 chars"]},
"bottomLine":"one sentence"}
Include only the rewrite keys for the platform being reviewed. Do not praise weak copy.`].join('\n\n');
}
function ideasSystem(catId, platform) {
  return [AD_SYS_BASE, serverAdsResearch(), catBlock(catId),`TASK: Generate 6 distinct ad concepts for ${platform === 'Both' ? 'Meta AND Google' : platform}. Vary the angle (pain, proof, offer, curiosity, social proof, demo, comparison). Score each concept for how well it fits each platform's intent:
- Meta is interruption: the visual and the first line must stop the scroll, so favour pain, curiosity and demo.
- Google is intent: the searcher already wants the solution, so favour keyword-led, benefit-led and comparison concepts.
Return JSON:
{"ideas":[{"name":"short label","angle":"pain|proof|offer|curiosity|social-proof|demo|comparison|founder|ugc","hook":"the opening line","formats":["list 2 to 4 options from: 1:1 image, 4:5 image, 1.91:1 image, 9:16 image, 9:16 video (Reel/Story/Short), 1:1 video, 4:5 video, 16:9 video, carousel, Search RSA, PMax asset group"],"metaFit":0-100,"googleFit":0-100,"policyRisk":"low|medium|high","whyItWorks":"<=25 words","watchOut":"<=20 words"}],
"note":"one sentence on what the set is testing"}`].join('\n\n');
}
function createSystem(catId, platform) {
  const wantMeta = platform !== 'Google', wantGoogle = platform !== 'Meta';
  const shape = [
    wantMeta ? `"meta":{"primaryTexts":["3 variants, each hook in first 125 chars, total <=400 chars"],"headlines":["3, each <=27 chars"],"descriptions":["2, each <=27 chars"],"cta":"one of: Learn More | Sign Up | Shop Now | Download | Apply Now | Get Offer | Book Now | Contact Us"}` : '',
    wantGoogle ? `"google":{"headlines":["exactly ${AD_SPEC.google.headlineMax} distinct, each <=30 chars, at least 3 carry keywords"],"descriptions":["exactly ${AD_SPEC.google.descMax}, each <=90 chars"],"keywords":["up to ${AD_SPEC.google.keywordsMax} search phrases"]}` : '',
  ].filter(Boolean).join(',');
  return [AD_SYS_BASE, serverAdsResearch(), catBlock(catId),`TASK: Write the ad set from the brief, from scratch, for ${platform === 'Both' ? 'Meta AND Google' : platform}. Lead with the strongest real benefit. Put proof only where the brief supplies it. Return JSON: {${shape},"notes":"one sentence on the key message"}`].join('\n\n');
}
function imageSystem() {
  return [`You are an ad creative director writing image-generation prompts for three tools. Reply with ONLY one JSON object.
Rules that matter:
- Image models are strong at photoreal scenes and weak at exact text. Ask for NO text in the image, then the real headline is overlaid as live text, so spelling stays exact and the copy stays editable.
- Describe the scene concretely: subject, setting, lighting, camera angle, colour palette, mood. Name the aspect ratio.
- Leave clear empty space where the headline and CTA will sit.
- The placement, exact ratio and export size are given in the user message. Compose for that ratio, not a guessed one. Keep key subjects inside the centre 80% (and for 9:16 inside the safe zone: free of key detail in the top 14%, bottom 35% and sides 6%).
- Never include real people's names, logos you do not own, or claims about the product in the image.
Return JSON:
{"concept":"one sentence","google":{"prompt":"for Gemini/Imagen: a natural-language scene description, aspect ratio, no text","aspect":"1:1 or 4:5 or 1.91:1"},"chatgpt":{"prompt":"for ChatGPT image generation: same rules, a clear first sentence naming the format, no text","aspect":"..."},"claude":{"prompt":"a prompt to paste into Claude asking for ONE self-contained HTML file (inline CSS, no external assets, exact size) that lays out the ad with the exact copy as live text, a labelled <div> placeholder for the background photo with a CSS gradient fallback, and clear spacing so the user can ask for edits in chat"},"tips":["3 short tips for this ad"]}`].join('\n\n');
}

// ── Shared UI pieces ────────────────────────────────────────────────────────
function CharLine({ text, limit, label }) {
  const n = String(text || '').length;
  const over = limit && n > limit;
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 8, justifyContent: 'space-between' }}>
      <div style={{ fontSize: 13.5, lineHeight: 1.5, color: over ? '#F06A7E' : 'var(--text-1)', wordBreak: 'break-word', flex: 1 }}>
        {label ? <span style={{ color: 'var(--text-4)', fontFamily: 'var(--font-mono)', fontSize: 10.5, marginRight: 8 }}>{label}</span> : null}
        {text}
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexShrink: 0 }}>
        {limit ? <span className={'ci-counter ' + (over ? 'over' : 'ok')} style={{ fontSize: 10.5 }}>{n}/{limit}</span> : null}
        <TCB text={text} label="Copy" />
      </div>
    </div>
  );
}

function LintList({ items }) {
  if (!items || !items.length) return null;
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
      {items.map((it, i) => <TIs key={i} level={LEVEL_TO_TL[it.level] || 'yellow'}>{it.rule}: {it.fix}</TIs>)}
    </div>
  );
}

function CategoryPicker({ value, onChange, detected, detecting, onDetect, mood }) {
  const resolved = value === 'auto' ? (detected ? detected.id : null) : value;
  const cat = resolved ? catById(resolved) : null;
  return (
    <div>
      <label className="ci-label">Category</label>
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
        <select className="ci-input" style={{ flex: '1 1 240px' }} value={value} onChange={e => onChange(e.target.value)}>
          <option value="auto">Auto-detect from my brief</option>
          {AD_CATEGORIES.map(c => <option key={c.id} value={c.id}>{c.label}{c.regulated ? '  (regulated)' : ''}</option>)}
        </select>
        <button className="ci-copybtn" style={{ height: 36 }} onClick={onDetect} disabled={detecting}>{detecting ? 'Detecting…' : 'Detect now'}</button>
      </div>
      {value === 'auto' && detected && (
        <div style={{ fontSize: 12, color: 'var(--text-3)', marginTop: 7, lineHeight: 1.5 }}>
          Detected: <b style={{ color: 'var(--text-1)' }}>{catById(detected.id).label}</b> ({Math.round(detected.confidence * 100)}% sure). {detected.reason}
        </div>
      )}
      {cat && cat.regulated && (
        <div style={{ marginTop: 8, padding: '9px 12px', borderRadius: 10, fontSize: 12.5, lineHeight: 1.5, background: 'rgba(240,190,80,0.10)', border: '1px solid rgba(240,190,80,0.35)' }}>
          <b>Regulated category.</b> {cat.notes}
        </div>
      )}
    </div>
  );
}

// Runs a one-off classification without touching the main analysis state.
async function detectCategory(brief) {
  const list = AD_CATEGORIES.map(c => `${c.id} = ${c.label}`).join('\n');
  const { text } = await window.callClaude({
    system: `Classify an advertising brief into exactly one category id from this list:\n${list}\nReply with ONLY JSON: {"id":"<id from the list>","confidence":0-1,"reason":"<=15 words"}`,
    userText: `BRIEF:\n${brief}`, maxTokens: 160, temperature: 0,
  });
  const j = parseJSONLoose(text) || {};
  const id = AD_CATEGORIES.some(c => c.id === j.id) ? j.id : 'other';
  const confidence = Math.max(0, Math.min(1, Number(j.confidence) || 0.5));
  return { id, confidence, reason: String(j.reason || '') };
}

function ErrCard({ err, onOpenKey }) {
  if (!err) return null;
  return <window.ErrorCard msg={err} onOpenKey={onOpenKey} />;
}

// ── Mode: Check & improve ───────────────────────────────────────────────────
function CheckMode({ mood, plat, catId, onOpenKey, brief, prefill }) {
  const [primary, setPrimary] = React.useState(prefill?.primary ?? 'Tired of trainers that fall apart in 3 months? The Atlas Mach lasts 800km, guaranteed, or your money back.');
  const [headline, setHeadline] = React.useState(prefill?.headline ?? 'Built to Outlast Your PR');
  const [desc, setDesc] = React.useState('');
  const [cta, setCta] = React.useState('Shop Now');
  const [gHeads, setGHeads] = React.useState('Atlas Mach Running Shoe\nLasts 800km Guaranteed\nFree Returns, 30 Days');
  const [gDescs, setGDescs] = React.useState('The $90 trainer that beat the $200 ones in a real half-marathon. Try risk-free.');
  const [gKeys, setGKeys] = React.useState('running shoes, marathon trainer, cushioned running shoe');
  const { state, report, usage, err, run } = window.useAnalysis('ads', { persistKey: 'ci_ads_check' });

  const metaLint = [...adLintField(primary, null), ...adLintField(headline, AD_SPEC.meta.headline), ...(desc.trim() ? adLintField(desc, AD_SPEC.meta.headline) : [])];
  const pLen = primary.length;
  const hs = linesOf(gHeads), ds = linesOf(gDescs);
  const cov = adRsaCoverage(hs, ds);
  const gLint = [
    ...cov.issues,
    ...hs.flatMap((h, i) => adLintField(h, AD_SPEC.google.headline).map(x => ({ ...x, rule: `Headline ${i + 1}: ${x.rule}` }))),
    ...ds.flatMap((d, i) => adLintField(d, AD_SPEC.google.description).map(x => ({ ...x, rule: `Description ${i + 1}: ${x.rule}` }))),
  ];
  const ready = plat === 'Meta' ? primary.trim().length >= 12 : hs.length >= 1 && ds.length >= 1;
  const userText = plat === 'Meta'
    ? `Platform: Meta\nCategory: ${catById(catId).label}\nBrief/objective: ${brief || '(not given)'}\nCTA button: ${cta}\n\nPrimary text (${pLen} chars):\n${primary}\n\nHeadline (${headline.length} chars): ${headline}${desc.trim() ? `\nDescription: ${desc.trim()}` : ''}\n\nReview it. Give the scores, the issues with exact fixes, the policy flags, and rewrites that respect the limits.`
    : `Platform: Google Ads (Responsive Search Ad)\nCategory: ${catById(catId).label}\nBrief/objective: ${brief || '(not given)'}\n\nHeadlines:\n${hs.map(h => `- ${h}`).join('\n')}\n\nDescriptions:\n${ds.map(d => `- ${d}`).join('\n')}\n\nKeywords: ${gKeys}\n\nReview the RSA. Give scores, issues with exact fixes, policy flags, and rewrites that respect the limits.`;
  const sysRef = React.useRef(null);
  sysRef.current = checkSystem(catId);
  const estIn = window.estTokens(sysRef.current, userText);

  function check() { if (!ready) return; run({ userText, maxTokens: 2200, system: sysRef.current }); }

  const r = state === 'done' ? report : null;
  const rw = r && r.rewrites ? r.rewrites : {};

  return (
    <div>
      {plat === 'Meta' ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 8 }}>
              <label className="ci-label">Primary text (shown above the image)</label>
              <span className={'ci-counter ' + (pLen > AD_SPEC.meta.primary ? 'over' : 'ok')}>{Math.min(pLen, AD_SPEC.meta.primary)}/{AD_SPEC.meta.primary} before "See More"</span>
            </div>
            <textarea className="ci-textarea" style={{ minHeight: 96 }} value={primary} onChange={e => setPrimary(e.target.value)} />
          </div>
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 8 }}>
              <label className="ci-label">Headline (bold, under the image)</label>
              <span className={'ci-counter ' + (headline.length > AD_SPEC.meta.headline ? 'over' : 'ok')}>{headline.length}/{AD_SPEC.meta.headline}</span>
            </div>
            <input className="ci-input" value={headline} onChange={e => setHeadline(e.target.value)} />
          </div>
          <div>
            <label className="ci-label">Description (optional, often hidden)</label>
            <input className="ci-input" value={desc} onChange={e => setDesc(e.target.value)} placeholder="Supporting line..." />
          </div>
          <TCG label="CTA button" options={['Learn More', 'Sign Up', 'Shop Now', 'Download', 'Apply Now']} value={cta} onChange={setCta} />
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 8 }}>
              <label className="ci-label">Headlines (one per line, max {AD_SPEC.google.headline} chars)</label>
              <span className="ci-counter ok">{cov.uniqH}/{AD_SPEC.google.headlineMax} distinct</span>
            </div>
            <textarea className="ci-textarea" style={{ minHeight: 96 }} value={gHeads} onChange={e => setGHeads(e.target.value)} />
          </div>
          <div>
            <label className="ci-label">Descriptions (one per line, max {AD_SPEC.google.description} chars)</label>
            <textarea className="ci-textarea" style={{ minHeight: 72 }} value={gDescs} onChange={e => setGDescs(e.target.value)} />
          </div>
          <div><label className="ci-label">Keywords you're targeting</label><input className="ci-input" value={gKeys} onChange={e => setGKeys(e.target.value)} /></div>
        </div>
      )}

      <div style={{ marginTop: 14, display: 'flex', flexDirection: 'column', gap: 8 }}>
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10.5, color: 'var(--text-4)', letterSpacing: '0.06em' }}>INSTANT CHECK · NO AI · RUNS AS YOU TYPE</div>
        {(plat === 'Meta' ? metaLint : gLint).length
          ? <LintList items={plat === 'Meta' ? metaLint : gLint} />
          : <TIs level="green">No limit or risky-phrase flags from the instant check. The AI review below looks deeper.</TIs>}
      </div>

      <div style={{ marginTop: 16 }}>
        <window.AnalyzeButton mood={mood} onClick={check} loading={state === 'loading'} estIn={estIn} estOut={2200} label="Review with AI"
          disabled={!ready} disabledHint={plat === 'Meta' ? 'Write your primary text first.' : 'Add at least one headline and one description.'} />
      </div>

      {state === 'loading' && <div style={{ marginTop: 14 }}><TLR rows={3} /></div>}
      {state === 'error' && <ErrCard err={err} onOpenKey={onOpenKey} />}

      {r && (
        <div style={{ marginTop: 16, display: 'flex', flexDirection: 'column', gap: 14 }}>
          <window.UsageBadge usage={usage} />
          {r.bottomLine && <TB mood={mood}><div style={{ fontSize: 15.5, lineHeight: 1.55 }}>{r.bottomLine}</div></TB>}

          {Array.isArray(r.scores) && r.scores.length > 0 && (
            <TB title="Scores" mood={mood}>
              {r.scores.map((s, i) => <TSI key={i} mood={mood} name={s.name} score={clamp(s.score)} why={s.why} />)}
            </TB>
          )}

          {Array.isArray(r.issues) && r.issues.length > 0 && (
            <TB title="What to fix" mood={mood}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {r.issues.map((it, i) => <TIs key={i} level={LEVEL_TO_TL[it.level] || 'yellow'}>{it.text} <b>Fix:</b> {it.fix}</TIs>)}
              </div>
            </TB>
          )}

          {Array.isArray(r.policyFlags) && r.policyFlags.length > 0 && (
            <TB title="Policy flags" mood={mood}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {r.policyFlags.map((f, i) => <TIs key={i} level={f.severity === 'high' ? 'red' : f.severity === 'low' ? 'green' : 'yellow'}><b>{f.rule}.</b> {f.why}</TIs>)}
              </div>
              <div style={{ fontSize: 11.5, color: 'var(--text-4)', marginTop: 10 }}>Flags are a pre-check, not an approval. Confirm against the live policy pages before you spend.</div>
            </TB>
          )}

          {(rw.primary || rw.headline || rw.headlines || rw.descriptions) && (
            <TB title="Stronger versions (checked against the limits)" mood={mood}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {(rw.primary || []).map((t, i) => <CharLine key={'p' + i} text={t} label="Primary" />)}
                {(rw.headline || []).map((t, i) => <CharLine key={'h' + i} text={t} limit={AD_SPEC.meta.headline} label="Headline" />)}
                {(rw.headlines || []).map((t, i) => <CharLine key={'gh' + i} text={t} limit={AD_SPEC.google.headline} label="Headline" />)}
                {(rw.descriptions || []).map((t, i) => <CharLine key={'gd' + i} text={t} limit={AD_SPEC.google.description} label="Description" />)}
              </div>
            </TB>
          )}
        </div>
      )}
      {state === 'done' && !r && (
        <div style={{ marginTop: 14 }}>
          <TIs level="yellow">The AI review did not come back. Run it again, or check your key under Settings.</TIs>
        </div>
      )}
    </div>
  );
}

// ── Mode: Ideas (ranked) ────────────────────────────────────────────────────
// Ranking is transparent and computed here: platform fit minus a policy-risk
// penalty. The model supplies the fit scores; the app does the sorting.
const RISK_PENALTY = { low: 0, medium: 8, high: 20 };
function rankIdeas(ideas, platform) {
  return (ideas || []).filter(i => i && i.name).map(i => {
    const metaFit = clamp(i.metaFit), googleFit = clamp(i.googleFit);
    const fit = platform === 'Meta' ? metaFit : platform === 'Google' ? googleFit : Math.round((metaFit + googleFit) / 2);
    const risk = String(i.policyRisk || 'medium').toLowerCase();
    const pen = RISK_PENALTY[risk] ?? RISK_PENALTY.medium;
    const bestOn = metaFit === googleFit ? 'Either' : metaFit > googleFit ? 'Meta' : 'Google';
    return { ...i, metaFit, googleFit, risk, pen, fit, score: clamp(fit - pen), bestOn };
  }).sort((a, b) => b.score - a.score);
}

function IdeasMode({ mood, platform, catId, onOpenKey, brief, audience, goal, onUseIdea }) {
  const m = TM[mood];
  const { state, report, usage, err, run } = window.useAnalysis('ads', { persistKey: 'ci_ads_ideas' });
  const userText = `Platform: ${platform === 'Both' ? 'Meta and Google' : platform}\nCategory: ${catById(catId).label}\nGoal: ${goal}\nBrief (product, offer, proof you have):\n${brief || '(not given)'}\nAudience: ${audience || '(not given)'}\n\nGenerate the 6 concepts.`;
  const sys = ideasSystem(catId, platform);
  const estIn = window.estTokens(sys, userText);
  const ready = brief.trim().length >= 12;
  const ranked = report ? rankIdeas(report.ideas, platform) : [];

  return (
    <div>
      <window.AnalyzeButton mood={mood} onClick={() => ready && run({ userText, maxTokens: 2000, system: sys })} loading={state === 'loading'} estIn={estIn} estOut={2000}
        label="Generate ranked ideas" disabled={!ready} disabledHint="Describe the product and offer first (a sentence or two)." />

      {state === 'loading' && <div style={{ marginTop: 14 }}><TLR rows={4} /></div>}
      {state === 'error' && <ErrCard err={err} onOpenKey={onOpenKey} />}

      {report && ranked.length > 0 && (
        <div style={{ marginTop: 16, display: 'flex', flexDirection: 'column', gap: 12 }}>
          <window.UsageBadge usage={usage} />
          {report.note && <div style={{ fontSize: 13, color: 'var(--text-3)', lineHeight: 1.5 }}>{report.note}</div>}
          <div style={{ fontSize: 12, color: 'var(--text-4)', lineHeight: 1.5 }}>
            Ranked by {platform === 'Both' ? 'the average of Meta and Google fit' : platform + ' fit'}, minus a penalty for policy risk (medium −{RISK_PENALTY.medium}, high −{RISK_PENALTY.high}). Fit scores are the model's estimate, so test the top two.
          </div>
          {ranked.map((idea, i) => (
            <div key={i} style={{ padding: 16, borderRadius: 14, background: 'var(--surface-1)', border: i === 0 ? `1px solid ${m.accentGlow}` : '1px solid var(--stroke-1)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', gap: 10, alignItems: 'flex-start' }}>
                <div>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10.5, color: 'var(--text-4)' }}>#{i + 1} · {[].concat(idea.formats || idea.format || []).join(' + ') || 'Format not set'} · {idea.angle || 'angle'}</div>
                  <div style={{ fontSize: 16, fontWeight: 650, marginTop: 4 }}>{idea.name}</div>
                </div>
                <div style={{ textAlign: 'right', flexShrink: 0 }}>
                  <div style={{ fontSize: 22, fontWeight: 700, color: m.accentFrom }}>{idea.score}</div>
                  <div style={{ fontSize: 10.5, color: 'var(--text-4)' }}>score</div>
                </div>
              </div>
              <div style={{ marginTop: 10, fontSize: 14, lineHeight: 1.5, fontStyle: 'italic' }}>"{idea.hook}"</div>
              <div style={{ marginTop: 10, display: 'flex', gap: 6, flexWrap: 'wrap', fontSize: 11.5 }}>
                {platform !== 'Google' && <span className="ci-counter ok">Meta fit {idea.metaFit}</span>}
                {platform !== 'Meta' && <span className="ci-counter ok">Google fit {idea.googleFit}</span>}
                <span className={'ci-counter ' + (idea.risk === 'high' ? 'over' : 'ok')}>Policy risk: {idea.risk}</span>
                {platform === 'Both' && <span className="ci-counter ok">Best on {idea.bestOn}</span>}
              </div>
              <div style={{ marginTop: 10, fontSize: 13, lineHeight: 1.55, color: 'var(--text-2)' }}><b>Why it works:</b> {idea.whyItWorks}</div>
              {idea.watchOut && <div style={{ marginTop: 6, fontSize: 13, lineHeight: 1.55, color: 'var(--text-3)' }}><b>Watch out:</b> {idea.watchOut}</div>}
              <div style={{ display: 'flex', gap: 8, marginTop: 12, flexWrap: 'wrap' }}>
                <button className="ci-copybtn" style={{ height: 32, fontSize: 12 }} onClick={() => onUseIdea(idea, 'create')}>Build the ad from this →</button>
                <button className="ci-copybtn" style={{ height: 32, fontSize: 12 }} onClick={() => onUseIdea(idea, 'image')}>Make the image prompts →</button>
                <button className="ci-copybtn" style={{ height: 32, fontSize: 12 }} onClick={() => window.copyText(`${idea.name}\n${idea.hook}`)}>⧉ Copy</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ── Mode: Create from scratch ───────────────────────────────────────────────
// Over-limit items are shortened by a targeted second call (only the failing
// strings), so a good line never gets rewritten just because one line was long.
function CreateMode({ mood, platform, catId, onOpenKey, brief, audience, goal, idea, onUseCopy }) {
  const { state, report, usage, err, run } = window.useAnalysis('ads', { persistKey: 'ci_ads_create' });
  const [over, setOver] = React.useState({});          // key -> replacement text
  const [shortening, setShortening] = React.useState(false);
  const [shortErr, setShortErr] = React.useState('');
  const [tone, setTone] = React.useState('Direct');
  const extra = idea ? `\n\nBUILD AROUND THIS CONCEPT:\nName: ${idea.name}\nAngle: ${idea.angle}\nHook: ${idea.hook}` : '';
  const userText = `Platform: ${platform === 'Both' ? 'Meta and Google' : platform}\nCategory: ${catById(catId).label}\nGoal: ${goal}\nTone: ${tone}\nBrief (product, offer, proof you have):\n${brief || '(not given)'}\nAudience: ${audience || '(not given)'}${extra}\n\nWrite the full ad set.`;
  const sys = createSystem(catId, platform);
  const estIn = window.estTokens(sys, userText);
  const ready = brief.trim().length >= 12;
  const meta = report?.meta, gg = report?.google;

  // Items: { key, text, limit, label } with overrides applied.
  const items = [];
  if (meta) {
    (meta.primaryTexts || []).forEach((t, i) => items.push({ key: 'mp' + i, text: t, limit: null, label: 'Meta primary ' + (i + 1) }));
    (meta.headlines || []).forEach((t, i) => items.push({ key: 'mh' + i, text: t, limit: AD_SPEC.meta.headline, label: 'Meta headline ' + (i + 1) }));
    (meta.descriptions || []).forEach((t, i) => items.push({ key: 'md' + i, text: t, limit: AD_SPEC.meta.description, label: 'Meta description ' + (i + 1) }));
  }
  if (gg) {
    (gg.headlines || []).forEach((t, i) => items.push({ key: 'gh' + i, text: t, limit: AD_SPEC.google.headline, label: 'Google headline ' + (i + 1) }));
    (gg.descriptions || []).forEach((t, i) => items.push({ key: 'gd' + i, text: t, limit: AD_SPEC.google.description, label: 'Google description ' + (i + 1) }));
  }
  const shown = items.map(it => ({ ...it, text: over[it.key] ?? it.text }));
  const overItems = shown.filter(it => it.limit && it.text.length > it.limit);
  const cov = gg ? adRsaCoverage(shown.filter(i => i.key.startsWith('gh')).map(i => i.text), shown.filter(i => i.key.startsWith('gd')).map(i => i.text)) : null;

  async function shortenOver() {
    if (!overItems.length || shortening) return;
    setShortening(true); setShortErr('');
    try {
      const payload = overItems.map(it => ({ key: it.key, max: it.limit, text: it.text }));
      const { text } = await window.callClaude({
        system: 'Shorten each ad string so it fits its "max" character limit (count every character). Keep the meaning, the language, and the proof. Return ONLY JSON: {"items":[{"key":"...","text":"..."}]} with the same keys.',
        userText: JSON.stringify(payload), maxTokens: 900, temperature: 0.3,
      });
      const j = parseJSONLoose(text) || {};
      const next = { ...over };
      (j.items || []).forEach(x => {
        const src = overItems.find(o => o.key === x.key);
        if (src && typeof x.text === 'string' && x.text.length <= src.limit) next[x.key] = x.text;
      });
      setOver(next);
      if (Object.keys(next).length === Object.keys(over).length) setShortErr('Could not shorten those automatically. Edit them by hand or regenerate.');
    } catch (e) {
      setShortErr(String(e?.message) === 'NO_KEY' ? 'Add your API key to shorten automatically.' : 'Shortening failed. Try again.');
    } finally { setShortening(false); }
  }

  return (
    <div>
      <div style={{ marginBottom: 12 }}><TCG label="Tone" options={['Direct', 'Premium', 'Playful', 'Urgent', 'Educational']} value={tone} onChange={setTone} /></div>
      <window.AnalyzeButton mood={mood} onClick={() => ready && run({ userText, maxTokens: 2600, system: sys })} loading={state === 'loading'} estIn={estIn} estOut={2600}
        label="Create the ad set" disabled={!ready} disabledHint="Describe the product and offer first (a sentence or two)." />
      {idea && <div style={{ marginTop: 8, fontSize: 12, color: 'var(--text-3)' }}>Building from concept: <b>{idea.name}</b></div>}

      {state === 'loading' && <div style={{ marginTop: 14 }}><TLR rows={4} /></div>}
      {state === 'error' && <ErrCard err={err} onOpenKey={onOpenKey} />}

      {report && (
        <div style={{ marginTop: 16, display: 'flex', flexDirection: 'column', gap: 14 }}>
          <window.UsageBadge usage={usage} />
          {report.notes && <div style={{ fontSize: 13, color: 'var(--text-3)', lineHeight: 1.5 }}>{report.notes}</div>}

          {overItems.length > 0 && (
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
              <TIs level="red">{overItems.length} item{overItems.length > 1 ? 's are' : ' is'} over the character limit.</TIs>
              <button className="ci-copybtn" style={{ height: 32, fontSize: 12 }} onClick={shortenOver} disabled={shortening}>{shortening ? 'Shortening…' : 'Shorten the over-limit items'}</button>
            </div>
          )}
          {shortErr && <div style={{ fontSize: 12, color: '#F06A7E' }}>{shortErr}</div>}
          {cov && cov.issues.length > 0 && <LintList items={cov.issues} />}

          {meta && (
            <TB title="Meta" mood={mood}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {shown.filter(i => i.key.startsWith('mp')).map(it => <CharLine key={it.key} text={it.text} label={it.label} />)}
                {shown.filter(i => i.key.startsWith('mh')).map(it => <CharLine key={it.key} text={it.text} limit={it.limit} label={it.label} />)}
                {shown.filter(i => i.key.startsWith('md')).map(it => <CharLine key={it.key} text={it.text} limit={it.limit} label={it.label} />)}
                {meta.cta && <div style={{ fontSize: 12.5, color: 'var(--text-3)' }}>CTA button: <b style={{ color: 'var(--text-1)' }}>{meta.cta}</b></div>}
              </div>
            </TB>
          )}
          {gg && (
            <TB title={`Google RSA · ${cov.uniqH} headlines · ${cov.ds.length} descriptions`} mood={mood}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {shown.filter(i => i.key.startsWith('gh')).map(it => <CharLine key={it.key} text={it.text} limit={it.limit} label={it.label} />)}
                {shown.filter(i => i.key.startsWith('gd')).map(it => <CharLine key={it.key} text={it.text} limit={it.limit} label={it.label} />)}
                {Array.isArray(gg.keywords) && gg.keywords.length > 0 && (
                  <div style={{ fontSize: 12.5, color: 'var(--text-3)', lineHeight: 1.6 }}><b style={{ color: 'var(--text-1)' }}>Keywords:</b> {gg.keywords.join(', ')}</div>
                )}
              </div>
            </TB>
          )}
          <button className="ci-copybtn" style={{ height: 34, alignSelf: 'flex-start' }} onClick={() => onUseCopy(shown.find(i => i.key.startsWith('mp')) || shown.find(i => i.key.startsWith('gh')))}>Check this copy in Check & improve →</button>
        </div>
      )}
    </div>
  );
}

// ── Mode: Image prompts ─────────────────────────────────────────────────────
function ImageCard({ title, sub, prompt, aspect, canGen, onGenerate, genState, genUrl, genErr, extra }) {
  return (
    <div style={{ padding: 14, borderRadius: 14, background: 'var(--surface-1)', border: '1px solid var(--stroke-1)', display: 'flex', flexDirection: 'column', gap: 10 }}>
      <div>
        <div style={{ fontSize: 14.5, fontWeight: 650 }}>{title}</div>
        <div style={{ fontSize: 12, color: 'var(--text-3)', marginTop: 3, lineHeight: 1.5 }}>{sub}</div>
      </div>
      {aspect && <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10.5, color: 'var(--text-4)' }}>ASPECT · {aspect}</div>}
      <div style={{ fontSize: 12.5, lineHeight: 1.55, color: 'var(--text-2)', whiteSpace: 'pre-wrap', maxHeight: 170, overflow: 'auto', padding: 10, borderRadius: 10, background: 'var(--inset)' }}>{prompt}</div>
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
        <button className="ci-copybtn" style={{ height: 32, fontSize: 12 }} onClick={() => window.copyText(prompt)}>⧉ Copy prompt</button>
        {extra}
        {canGen && <button className="ci-copybtn" style={{ height: 32, fontSize: 12 }} onClick={onGenerate} disabled={genState === 'loading'}>{genState === 'loading' ? '⏳ Generating…' : '⚡ Generate here'}</button>}
      </div>
      {genState === 'error' && <div style={{ fontSize: 12, color: '#F06A7E', lineHeight: 1.5 }}>{genErr}</div>}
      {genState === 'done' && genUrl && (
        <div>
          <img src={genUrl} alt={title} style={{ width: '100%', borderRadius: 10, display: 'block', objectFit: 'contain', background: '#000' }} />
          <a href={genUrl} download="ad-background.png" className="ci-copybtn" style={{ height: 30, padding: '0 12px', fontSize: 12, textDecoration: 'none', display: 'inline-flex', alignItems: 'center', marginTop: 8 }}>⬇ Download</a>
        </div>
      )}
    </div>
  );
}

// Crop-to-fill a generated image to the exact export size. Image models return
// fixed sizes or ignore the aspect entirely, so the app does the final step.
function resizeToSpec(src, w, h) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
      try {
        const s = Math.max(w / img.width, h / img.height);
        const sw = w / s, sh = h / s;
        const c = document.createElement('canvas');
        c.width = w; c.height = h;
        c.getContext('2d').drawImage(img, (img.width - sw) / 2, (img.height - sh) / 2, sw, sh, 0, 0, w, h);
        resolve(c.toDataURL('image/png'));
      } catch (e) { reject(e); }
    };
    img.onerror = () => reject(new Error('Could not read the generated image.'));
    img.src = src;
  });
}

function FormatSpecCard({ f }) {
  const rows = [
    ['Placement', `${f.platform} · ${f.place}`],
    ['Ratio', f.ratio],
    ['Export size', `${f.w} × ${f.h} px`],
    ['Minimum', f.min],
    ['Max file', f.maxFile],
    ['Ratio tolerance', f.tolerance],
    ['Safe zone', f.safe],
  ];
  return (
    <div style={{ padding: 12, borderRadius: 12, background: 'var(--inset)', border: '1px solid var(--stroke-1)' }}>
      {rows.map(([k, v]) => (
        <div key={k} style={{ display: 'grid', gridTemplateColumns: '110px 1fr', gap: 10, fontSize: 12.5, lineHeight: 1.55, padding: '3px 0' }}>
          <span style={{ color: 'var(--text-4)' }}>{k}</span><span style={{ color: 'var(--text-1)' }}>{v}</span>
        </div>
      ))}
      <div style={{ fontSize: 11, color: f.conf === 'official' ? 'var(--text-3)' : '#E8B34A', marginTop: 6 }}>
        {f.conf === 'official' ? 'Source: platform ads guide (read directly).' : 'Source: consistent across third-party guides; confirm on the platform page before a big spend.'}
      </div>
    </div>
  );
}

function ImageMode({ mood, platform, catId, onOpenKey, seed, setSeed }) {
  const m = TM[mood];
  const [fmtId, setFmtId] = React.useState('meta-feed-45');
  const fmt = formatById(fmtId);
  const specLabel = `${fmt.ratio} · ${fmt.w} × ${fmt.h} px`;
  const { state, report, usage, err, run } = window.useAnalysis('ads', { persistKey: 'ci_ads_image' });
  const [gen, setGen] = React.useState({});   // key -> { state, url, err }
  const canGenGoogle = !!(window.getGoogleKey?.() || window.getProxyUrl?.());
  const canGenOpenAI = !!window.getOpenAIKey?.();
  const userText = `Platform: ${platform === 'Both' ? 'Meta and Google' : platform}\nCategory: ${catById(catId).label}\nPlacement: ${fmt.platform} · ${fmt.place} (${fmt.kind})\nExact ratio: ${fmt.ratio}. Export size: ${fmt.w} x ${fmt.h} px.\nSafe zone: ${fmt.safe}\nAd concept / copy to design around:\n${seed}\n\nWrite the prompts for this exact ratio. Leave clean space for the headline.`;
  const sys = imageSystem();
  const estIn = window.estTokens(sys, userText);
  const ready = seed.trim().length >= 12;

  async function generateOne(key, prompt) {
    setGen(g => ({ ...g, [key]: { state: 'loading' } }));
    try {
      const raw = await window.generateImageInApp(prompt, fmt.ratio);
      // Crop to the exact export size; if the canvas refuses (cross-origin), keep the raw image.
      const url = await resizeToSpec(raw, fmt.w, fmt.h).catch(() => raw);
      setGen(g => ({ ...g, [key]: { state: 'done', url } }));
    } catch (e) {
      const msg = String(e?.message || '');
      setGen(g => ({ ...g, [key]: { state: 'error', err: /NO_IMAGE_KEY|NO_GOOGLE_KEY|NO_NV_KEY|NO_OPENAI/.test(msg)
        ? 'Add a Google (Gemini) or OpenAI image key in Settings → Image Generation to generate here. Or copy the prompt into the tool.'
        : (msg || 'Generation failed. Try again.') } }));
    }
  }

  const r = state === 'done' ? report : null;
  const g = gen;
  return (
    <div>
      <div style={{ fontSize: 12.5, color: 'var(--text-3)', lineHeight: 1.6, marginBottom: 12 }}>
        <b style={{ color: 'var(--text-1)' }}>Which tool for what.</b> Use an image model (Gemini or ChatGPT) for the photo-real background, with no text in it. Put the exact headline on top as live text. Use Claude for the layout: it writes one HTML file you can edit by chat ("make the headline bigger", "switch to 4:5"). Claude does not render raster images, so it is the editing tool, not the image maker.
      </div>
      <div style={{ marginBottom: 12 }}>
        <label className="ci-label">Placement (sets the exact ratio and export size)</label>
        <select className="ci-input" value={fmtId} onChange={e => setFmtId(e.target.value)}>
          {['Meta', 'Google'].map(p => (
            <optgroup key={p} label={p}>
              {AD_FORMATS.filter(f => f.platform === p).map(f => <option key={f.id} value={f.id}>{f.place} · {f.ratio} · {f.w}×{f.h}</option>)}
            </optgroup>
          ))}
        </select>
        <div style={{ marginTop: 8 }}><FormatSpecCard f={fmt} /></div>
      </div>
      <div style={{ marginBottom: 12 }}>
        <label className="ci-label">Ad concept or copy to design around</label>
        <textarea className="ci-textarea" style={{ minHeight: 80 }} value={seed} onChange={e => setSeed(e.target.value)} placeholder="Paste the hook, headline and offer. Or send an idea here from Ideas." />
      </div>
      <window.AnalyzeButton mood={mood} onClick={() => ready && run({ userText, maxTokens: 1800, system: sys })} loading={state === 'loading'} estIn={estIn} estOut={1800}
        label="Write the image prompts" disabled={!ready} disabledHint="Paste the ad concept or hook first." />

      {state === 'loading' && <div style={{ marginTop: 14 }}><TLR rows={3} /></div>}
      {state === 'error' && <ErrCard err={err} onOpenKey={onOpenKey} />}

      {r && (
        <div style={{ marginTop: 16, display: 'flex', flexDirection: 'column', gap: 12 }}>
          <window.UsageBadge usage={usage} />
          {r.concept && <div style={{ fontSize: 14, lineHeight: 1.5 }}><b>Concept:</b> {r.concept}</div>}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 12 }}>
            {r.google && r.google.prompt && (
              <ImageCard title="Google (Gemini / Imagen)" sub="Scene prompt for Google's image model. Generate the background, then overlay the headline." prompt={r.google.prompt} aspect={specLabel}
                canGen={canGenGoogle} genState={g.google?.state} genUrl={g.google?.url} genErr={g.google?.err}
                onGenerate={() => generateOne('google', r.google.prompt)}
                extra={<button className="ci-copybtn" style={{ height: 32, fontSize: 12 }} onClick={() => window.openInGemini(r.google.prompt)}>✨ Open Gemini</button>} />
            )}
            {r.chatgpt && r.chatgpt.prompt && (
              <ImageCard title="ChatGPT (image generation)" sub="Scene prompt for ChatGPT's image model. Ask for no text, then add the headline in your editor." prompt={r.chatgpt.prompt} aspect={specLabel}
                canGen={canGenOpenAI} genState={g.chatgpt?.state} genUrl={g.chatgpt?.url} genErr={g.chatgpt?.err}
                onGenerate={() => generateOne('chatgpt', r.chatgpt.prompt)}
                extra={<button className="ci-copybtn" style={{ height: 32, fontSize: 12 }} onClick={() => window.openInChatGPT(r.chatgpt.prompt)}>🎨 Open ChatGPT</button>} />
            )}
            {r.claude && r.claude.prompt && (
              <ImageCard title="Claude (layout you can edit)" sub={`Paste into Claude. It returns one HTML file at ${fmt.w} × ${fmt.h} with the exact copy as live text. Ask for changes in chat, then export.`} prompt={r.claude.prompt} aspect={specLabel}
                canGen={false}
                extra={<span style={{ fontSize: 11.5, color: 'var(--text-4)', alignSelf: 'center' }}>Paste into Claude, then iterate.</span>} />
            )}
          </div>
          {Array.isArray(r.tips) && r.tips.length > 0 && (
            <TB title="Tips for this ad" mood={mood}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {r.tips.map((t, i) => <TIs key={i} level="green">{t}</TIs>)}
              </div>
            </TB>
          )}
        </div>
      )}
    </div>
  );
}

// ── Every ratio & size (image and video) ────────────────────────────────────
// Reference panel so the user sees all options, not a single pick. Filterable
// by platform and by image/video.
function FormatReference({ mood }) {
  const [plat, setPlat] = React.useState('All');
  const [kind, setKind] = React.useState('All');
  const rows = AD_FORMATS.filter(f => (plat === 'All' || f.platform === plat) && (kind === 'All' || f.kind === kind.toLowerCase()));
  return (
    <TB title="Every ratio and size we support" mood={mood}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        <TCG label="Platform" options={['All', 'Meta', 'Google']} value={plat} onChange={setPlat} />
        <TCG label="Type" options={['All', 'Image', 'Video']} value={kind} onChange={setKind} />
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 12, lineHeight: 1.45 }}>
            <thead>
              <tr style={{ textAlign: 'left', color: 'var(--text-4)', fontFamily: 'var(--font-mono)', fontSize: 10.5 }}>
                <th style={{ padding: '6px 6px 6px 0' }}>Placement</th><th>Type</th><th>Ratio</th><th>Export px</th><th>Min</th><th>Max file</th><th>Source</th>
              </tr>
            </thead>
            <tbody>
              {rows.map(f => (
                <tr key={f.id} style={{ borderTop: '1px solid var(--stroke-1)', verticalAlign: 'top' }}>
                  <td style={{ padding: '7px 6px 7px 0' }}><b>{f.platform}</b> · {f.place}<div style={{ color: 'var(--text-3)', marginTop: 2 }}>{f.safe}</div></td>
                  <td>{f.kind}</td><td>{f.ratio}</td><td>{f.w}×{f.h}</td><td>{f.min}</td><td>{f.maxFile}</td>
                  <td style={{ color: f.conf === 'official' ? 'var(--text-3)' : '#E8B34A' }}>{f.conf === 'official' ? 'official' : 'third-party'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div style={{ fontSize: 11.5, color: 'var(--text-4)', lineHeight: 1.5 }}>
          Recommendation rule of thumb: start with the full set, not one ratio. Meta: 4:5 and 9:16 cover Feed and Stories/Reels. Google: 1.91:1, 1:1 and 4:5 image assets plus 9:16 and 16:9 video. "Official" rows were read on the platform page; "third-party" rows must be confirmed before big spend.
        </div>
      </div>
    </TB>
  );
}

// ── Tab shell ───────────────────────────────────────────────────────────────
const MODES = ['Check & improve', 'Ideas (ranked)', 'Create from scratch', 'Image prompts'];

function AdsTab({ onOpenKey }) {
  const mood = 'violet';
  const m = TM[mood];
  const [mode, setMode] = React.useState('Check & improve');
  const [platform, setPlatform] = React.useState('Meta');
  const [brief, setBrief] = React.useState('Atlas Mach running shoe: 800km lifespan, $90, free returns for 30 days.');
  const [audience, setAudience] = React.useState('Runners training for a half-marathon, 25 to 45');
  const [goal, setGoal] = React.useState('Conversions');
  const [catPick, setCatPick] = React.useState('auto');
  const [detected, setDetected] = React.useState(null);
  const [detecting, setDetecting] = React.useState(false);
  const [detectErr, setDetectErr] = React.useState('');
  const [idea, setIdea] = React.useState(null);
  const [imageSeed, setImageSeed] = React.useState('');
  const [checkPrefill, setCheckPrefill] = React.useState(null);

  // Resolved category: a manual pick wins; otherwise the detection result.
  const catId = catPick === 'auto' ? (detected ? detected.id : 'other') : catPick;

  // silent: automatic runs (on mount / blur) never show an error; only the
  // "Detect now" button reports a missing key or a failure.
  async function runDetect(silent) {
    if (brief.trim().length < 12) return;
    if (silent && window.canRunAnalysis && !window.canRunAnalysis()) return;
    setDetecting(true); setDetectErr('');
    try { setDetected(await detectCategory(brief)); }
    catch (e) {
      if (!silent) setDetectErr(String(e?.message) === 'NO_KEY' ? 'Add your API key to auto-detect the category.' : 'Could not detect the category. Pick it manually.');
    }
    finally { setDetecting(false); }
  }

  // Auto-detect once when the brief first becomes usable and the user has not
  // picked a category, so the category is never silently 'other'.
  React.useEffect(() => {
    if (catPick === 'auto' && !detected && brief.trim().length >= 12) runDetect(true);
  }, [catPick]); // eslint-disable-line react-hooks/exhaustive-deps

  function useIdea(i, next) {
    setIdea(i);
    if (next === 'create') setMode('Create from scratch');
    if (next === 'image') { setImageSeed(`${i.name}\nHook: ${i.hook}\n${i.whyItWorks || ''}`); setMode('Image prompts'); }
  }
  function useCopy(item) {
    if (!item) return;
    setCheckPrefill(item.key.startsWith('mp') ? { primary: item.text } : null);
    setMode('Check & improve');
  }

  const platOptions = mode === 'Check & improve' ? ['Meta', 'Google'] : ['Meta', 'Google', 'Both'];
  const platValue = platOptions.includes(platform) ? platform : 'Meta';
  const needsBrief = mode !== 'Check & improve';

  return (
    <div className="ci-work" style={{ '--ci-accent': m.accentFrom, '--ci-glow': m.accentGlow }}>
      <TWH mood={mood} eyebrow="Ads" title="Write, rank & design ads"
        sub="Meta and Google. Limits and risky-phrase flags are checked in your browser. The AI judges, ranks and writes." />

      <div style={{ marginBottom: 14 }}>
        <TCG label="Mode" options={MODES} value={mode} onChange={setMode} />
      </div>

      <TB mood={mood}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div>
            <TCG label="Platform" options={platOptions} value={platValue} onChange={setPlatform} />
          </div>

          {needsBrief && (
            <>
              <div>
                <label className="ci-label">Brief: product, offer and any proof you have</label>
                <textarea className="ci-textarea" style={{ minHeight: 76 }} value={brief}
                  onChange={e => setBrief(e.target.value)} onBlur={() => { if (catPick === 'auto' && brief.trim().length >= 12) runDetect(true); }}
                  placeholder="e.g. Cold-brew coffee subscription, £18 a month, first box free, roasted weekly." />
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 14 }}>
                <div>
                  <label className="ci-label">Audience</label>
                  <input className="ci-input" value={audience} onChange={e => setAudience(e.target.value)} />
                </div>
                <div><TCG label="Goal" options={['Traffic', 'Leads', 'Conversions', 'Awareness']} value={goal} onChange={setGoal} /></div>
              </div>
            </>
          )}

          <CategoryPicker value={catPick} onChange={setCatPick} detected={detected} detecting={detecting}
            onDetect={() => runDetect(false)} mood={mood} />
          {detectErr && <div style={{ fontSize: 12, color: '#F06A7E' }}>{detectErr}</div>}
        </div>
      </TB>

      <div style={{ marginTop: 16 }}>
        {mode === 'Check & improve' && <CheckMode key={'check-' + platValue} mood={mood} plat={platValue} catId={catId} onOpenKey={onOpenKey} brief={brief} prefill={checkPrefill} />}
        {mode === 'Ideas (ranked)' && <IdeasMode mood={mood} platform={platValue} catId={catId} onOpenKey={onOpenKey} brief={brief} audience={audience} goal={goal} onUseIdea={useIdea} />}
        {mode === 'Create from scratch' && <CreateMode mood={mood} platform={platValue} catId={catId} onOpenKey={onOpenKey} brief={brief} audience={audience} goal={goal} idea={idea} onUseCopy={useCopy} />}
        {mode === 'Image prompts' && <ImageMode mood={mood} platform={platValue} catId={catId} onOpenKey={onOpenKey} seed={imageSeed} setSeed={setImageSeed} />}
      </div>
      <div style={{ marginTop: 16 }}><FormatReference mood={mood} /></div>
    </div>
  );
}
window.AdsTab = AdsTab;
})();
