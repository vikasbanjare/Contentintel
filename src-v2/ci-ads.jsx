// ContentIntel -- Ads tab (r66). A growth-team workflow in five steps:
//   1 Ideas (ranked) · 2 Write ads · 3 Visuals & video · 4 Check & fix · 5 Launch plan
// Everything that can be exact is computed in the browser and never guessed by
// the model: character limits, RSA coverage, risky phrases, previews, CSV export,
// learning-phase budget maths, UTM templates. The model does judgement and copy,
// and every model reply is validated and cleaned before it is shown.
// Wrapped in an IIFE so top-level names can't collide with the other babel scripts.
(function () {
const { MOODS: TM, Block: TB, ScoreItem: TSI, Issue: TIs, CopyBlock: TCB, ChipGroup: TCG, WorkHead: TWH, LoadingResults: TLR } = window;

// ── Platform limits ─────────────────────────────────────────────────────────
// Sources: docs/ads-research.md. Meta: Ads Guide (Feed image) 27-char headline,
// 50-150 char primary text; ~125 visible before "See more". Google: RSA limits
// (answer/7684791), paths 15 (Ads Editor CSV doc), sitelink text 25 (answer/2375416).
const AD_SPEC = {
  meta:   { primary: 125, primaryMin: 50, primaryMax: 150, headline: 27, description: 25 },
  google: { headline: 30, headlineMin: 3, headlineMax: 15, description: 90, descMin: 2, descMax: 4,
            path: 15, sitelinkText: 25, sitelinkDesc: 35, callout: 25, keywordsMax: 15 },
};
const META_CTAS = ['Learn more', 'Shop now', 'Sign up', 'Book now', 'Get offer', 'Get quote', 'Contact us', 'Download', 'Apply now', 'Subscribe', 'Order now', 'Send message', 'Call now', 'Watch more'];

// ── Placement specs (image & video) ─────────────────────────────────────────
const AD_FORMATS = [
  { id: 'meta-feed-45',   platform: 'Meta', place: 'Facebook & Instagram Feed', kind: 'image', ratio: '4:5',  w: 1440, h: 1800, min: '600×750 (FB)', maxFile: '30 MB', tolerance: '3% (FB) / 1% (IG)', safe: 'No overlay UI. Keep text inside the frame edges.', conf: 'official' },
  { id: 'meta-square',    platform: 'Meta', place: 'Feed square, carousel, Marketplace, Right column', kind: 'image', ratio: '1:1', w: 1080, h: 1080, min: '600×600', maxFile: '30 MB', tolerance: '3%', safe: 'Carousel cards must be 1:1. Meta crops 4:5 cards.', conf: 'secondary' },
  { id: 'meta-story',     platform: 'Meta', place: 'Stories & Reels image (FB + IG)', kind: 'image', ratio: '9:16', w: 1440, h: 2560, min: '500 px wide', maxFile: '30 MB', tolerance: '1%', safe: 'Keep text and logos out of the top ~14%, bottom ~35% and sides ~6%. Meta says to keep the bottom 40% free when the ad carries disclaimers.', conf: 'secondary' },
  { id: 'meta-video-916', platform: 'Meta', place: 'Reels / Stories video', kind: 'video', ratio: '9:16', w: 1080, h: 1920, min: '500 px wide', maxFile: '4 GB', tolerance: '1%', safe: 'Same 14/35/6% safe zone as Stories (bottom 40% if there are disclaimers). Hook in the first 3 seconds; captions on, since most watch muted.', conf: 'secondary' },
  { id: 'meta-video-45',  platform: 'Meta', place: 'Facebook Feed video', kind: 'video', ratio: '4:5', w: 1440, h: 1800, min: '600 px wide', maxFile: '4 GB', tolerance: '3%', safe: 'Keep text inside the frame edges. Burned-in captions.', conf: 'secondary' },
  { id: 'google-land',    platform: 'Google', place: 'Demand Gen, PMax, Display landscape', kind: 'image', ratio: '1.91:1', w: 1200, h: 628, min: '600×314', maxFile: '5 MB', tolerance: '—', safe: 'Keep key content in the centre 80%. No text overlays unless at least one image per ratio is overlay-free.', conf: 'official' },
  { id: 'google-square',  platform: 'Google', place: 'Demand Gen, PMax, Display square', kind: 'image', ratio: '1:1', w: 1200, h: 1200, min: '300×300', maxFile: '5 MB', tolerance: '—', safe: 'Keep key content in the centre 80%.', conf: 'official' },
  { id: 'google-portrait', platform: 'Google', place: 'Demand Gen, PMax portrait', kind: 'image', ratio: '4:5', w: 960, h: 1200, min: '480×600', maxFile: '5 MB', tolerance: '—', safe: 'Keep key content in the centre 80%.', conf: 'official' },
  { id: 'google-video-916', platform: 'Google', place: 'YouTube Shorts / Demand Gen vertical video', kind: 'video', ratio: '9:16', w: 1080, h: 1920, min: '720×1280', maxFile: 'per YouTube upload', tolerance: '—', safe: 'Keep text in the central area clear of the Shorts UI.', conf: 'secondary' },
  { id: 'google-video-169', platform: 'Google', place: 'YouTube in-stream, Demand Gen horizontal video', kind: 'video', ratio: '16:9', w: 1920, h: 1080, min: '1280×720', maxFile: 'per YouTube upload', tolerance: '—', safe: 'Under 10 s cannot serve in YouTube in-stream. Brand and product in the first 5 s (before Skip).', conf: 'secondary' },
  { id: 'google-video-11', platform: 'Google', place: 'Demand Gen square video', kind: 'video', ratio: '1:1', w: 1080, h: 1080, min: '480×480', maxFile: 'per YouTube upload', tolerance: '—', safe: 'Minimum 5 seconds.', conf: 'official' },
];
const formatById = (id) => AD_FORMATS.find(f => f.id === id) || AD_FORMATS[0];

// ── Categories ──────────────────────────────────────────────────────────────
// kw = keywords for the instant, no-AI detector. notes go into every prompt.
const AD_CATEGORIES = [
  { id: 'ecom',       label: 'E-commerce / products', regulated: false, kw: ['shop', 'buy', 'shipping', 'delivery', 'returns', 'product', 'store', 'cart', 'shoe', 'bag', 'gadget', 'furniture', 'home decor'], notes: 'Prices, shipping and returns must be accurate. Avoid "lowest price" or "#1" without proof.' },
  { id: 'fashion',    label: 'Fashion & apparel',     regulated: false, kw: ['dress', 'shirt', 'fashion', 'apparel', 'clothing', 'wear', 'jeans', 'saree', 'kurta', 'jewel', 'sneaker'], notes: 'Never imply a body flaw ("hide your belly"). No before/after body framing.' },
  { id: 'beauty',     label: 'Beauty & skincare',     regulated: false, kw: ['skin', 'serum', 'cream', 'beauty', 'makeup', 'hair', 'cosmetic', 'glow', 'acne', 'spf'], notes: 'No guaranteed results or timeframes ("erases wrinkles in 7 days"). No medical-condition implication. Before/after only for cosmetic procedures with 18+ targeting.' },
  { id: 'health',     label: 'Health, fitness & supplements', regulated: true, kw: ['weight', 'fitness', 'gym', 'supplement', 'protein', 'diet', 'health', 'clinic', 'doctor', 'therapy', 'yoga', 'vitamin'], notes: 'No cure/treat/guaranteed weight-loss claims, no pinching-fat imagery, no personal-attribute copy ("Struggling with belly fat?"). Some health products need Google certification.' },
  { id: 'food',       label: 'Food, drink & restaurants', regulated: false, kw: ['food', 'restaurant', 'cafe', 'coffee', 'meal', 'pizza', 'bakery', 'snack', 'drink', 'beer', 'wine'], notes: 'Alcohol is restricted on both platforms (age gating, country rules). Promotions must be accurate and dated.' },
  { id: 'education',  label: 'Courses & education',   regulated: false, kw: ['course', 'learn', 'class', 'coaching institute', 'exam', 'tuition', 'certification', 'bootcamp', 'school', 'university'], notes: 'No income or job guarantees. Accreditation and placement claims need proof.' },
  { id: 'finance',    label: 'Investing, funds & trading', regulated: true, kw: ['invest', 'trading', 'stock', 'mutual fund', 'sip', 'portfolio', 'demat', 'advisory', 'wealth', 'pms', 'etf'], notes: 'Investment ads are tightly regulated (in India SEBI rules apply; Meta treats financial products as a special ad category and Google requires financial-services verification by country). No guaranteed, assured or risk-free returns, no cherry-picked performance, and a risk disclaimer is expected.' },
  { id: 'loans',      label: 'Loans, credit cards & BNPL', regulated: true, kw: ['loan', 'credit card', 'emi', 'bnpl', 'overdraft', 'credit line', 'borrow', 'lending', 'nbfc'], notes: 'Name the lender and its regulator status; disclose cost (APR, tenure, fees) where required. No "guaranteed approval" or "no credit check". Meta financial-products special category and Google personal-loans policy apply.' },
  { id: 'insurance',  label: 'Insurance', regulated: true, kw: ['insurance', 'policy', 'premium', 'term plan', 'life cover', 'health cover', 'ulip', 'claim settlement'], notes: 'Show the insurer and registration details; no guaranteed bonuses or returns (especially unit-linked plans); claim-settlement figures need a source and year.' },
  { id: 'crypto',     label: 'Crypto & digital assets', regulated: true, kw: ['crypto', 'bitcoin', 'ethereum', 'nft', 'token', 'blockchain', 'web3', 'defi'], notes: 'Heavily restricted on both platforms (licences by country). Never promise profit; always show the risk warning. In India, the ad-standards body requires a specific risk disclaimer for virtual digital assets.' },
  { id: 'gaming',     label: 'Gaming, betting & fantasy sports', regulated: true, kw: ['betting', 'casino', 'poker', 'rummy', 'fantasy', 'real money', 'online gaming', 'lottery', 'satta'], notes: 'Gambling and real-money gaming are restricted or banned on both platforms by country. In India, advertising online money games is prohibited by the Promotion and Regulation of Online Gaming Act 2025. Do not generate such ads for India.' },
  { id: 'alcohol',    label: 'Alcohol & tobacco', regulated: true, kw: ['whisky', 'whiskey', 'vodka', 'beer', 'wine', 'liquor', 'alcohol', 'cigarette', 'vape', 'tobacco', 'hookah'], notes: 'Restricted by country on both platforms with age gating. Direct alcohol and tobacco advertising is prohibited in India; surrogate advertising is policed.' },
  { id: 'realestate', label: 'Real estate & housing', regulated: true, kw: ['apartment', 'flat', 'villa', 'property', 'real estate', 'rent', 'bhk', 'plot', 'home loan', 'housing'], notes: 'Meta housing special ad category: no age, gender or ZIP targeting. No discriminatory or exclusionary language.' },
  { id: 'jobs',       label: 'Jobs & hiring',         regulated: true, kw: ['hiring', 'job', 'vacancy', 'career', 'recruit', 'apply now for the role', 'we are hiring'], notes: 'Meta employment special ad category: limited targeting. No age, gender or other discriminatory preferences in copy.' },
  { id: 'saas',       label: 'SaaS, apps & software', regulated: false, kw: ['app', 'software', 'saas', 'platform', 'tool', 'dashboard', 'free trial', 'download', 'ai '], notes: 'Free-trial and pricing terms must be visible. "#1" or "best" needs a named source.' },
  { id: 'b2b',        label: 'B2B services & agencies', regulated: false, kw: ['agency', 'b2b', 'consulting', 'leads', 'enterprise', 'marketing services', 'outsourcing'], notes: 'Case-study numbers need a source. No "guaranteed leads" or "guaranteed ROI".' },
  { id: 'local',      label: 'Local business & services', regulated: false, kw: ['salon', 'plumber', 'repair', 'near', 'clinic', 'local', 'cleaning', 'dentist', 'spa', 'studio'], notes: 'Location, hours and availability claims must be accurate.' },
  { id: 'travel',     label: 'Travel & hospitality',  regulated: false, kw: ['hotel', 'travel', 'trip', 'tour', 'flight', 'resort', 'holiday', 'booking', 'stay'], notes: 'Price, availability and dates must be accurate and current.' },
  { id: 'creator',    label: 'Creator, coaching & info products', regulated: false, kw: ['coach', 'mentor', 'ebook', 'masterclass', 'webinar', 'community', 'creator', 'cohort'], notes: 'Income claims and "secret system" framing get disapproved unless provable. Use real, typical outcomes only.' },
  { id: 'other',      label: 'Other / general',       regulated: false, kw: [], notes: 'Apply the universal platform rules only.' },
];
const catById = (id) => AD_CATEGORIES.find(c => c.id === id) || AD_CATEGORIES[AD_CATEGORIES.length - 1];

// Instant, free, offline category guess from keyword hits. The AI refines it
// when a key is available; without one, this keeps the feature working.
function detectLocal(text) {
  const t = ' ' + String(text || '').toLowerCase() + ' ';
  let best = null;
  AD_CATEGORIES.forEach(c => {
    const hits = c.kw.filter(k => t.includes(k)).length;
    if (hits && (!best || hits > best.hits)) best = { id: c.id, hits };
  });
  if (!best) return { id: 'other', confidence: 0.3, reason: 'No clear category words. Pick one for sharper rules.', source: 'instant' };
  return { id: best.id, confidence: Math.min(0.85, 0.45 + best.hits * 0.15), reason: `Matched ${best.hits} category word${best.hits > 1 ? 's' : ''} in your brief.`, source: 'instant' };
}

// ── Deterministic copy rules (no AI) ────────────────────────────────────────
const AD_RULES = [
  { re: /\b(cures?|cured|treats?|heals?|miracle|instant(ly)? (results|fix))\b/i, level: 'red', rule: 'Medical or miracle claim', fix: 'Remove cure/treat/heal/miracle wording. Most products are disapproved for it.' },
  { re: /\blose\s+\d+\s*(kg|lbs?|pounds?|inches|cm)\b/i, level: 'red', rule: 'Specific weight or size result', fix: 'Replace with the real mechanism or a typical, sourced result.' },
  { re: /\b(earn|make)\s+(\$|₹|€|£)?\d[\d,]*k?\s*(a|per|\/)\s*(day|week|month)\b/i, level: 'red', rule: 'Income claim', fix: 'Income examples need a typical-result disclosure. Safer to drop the number.' },
  { re: /\b(your (body|weight|skin|debt|bank|health|salary|income|age|finances?|credit score|diagnosis))\b/i, level: 'red', rule: 'Personal attribute (Meta)', fix: 'Do not assert the viewer\'s body, finances or health. Describe the product, not the person.' },
  { re: /\b(are you|do you|have you|struggling with|tired of|suffering from)\b/i, level: 'yellow', rule: 'Possible personal-attribute copy', fix: 'Meta can disapprove copy that implies a personal trait or situation. Lead with the product outcome instead.' },
  { re: /\b(guaranteed?|guarantee)\b/i, level: 'yellow', rule: 'Guarantee claim', fix: 'Only say "guarantee" if the terms (what, how long, refund rule) are on the landing page.' },
  { re: /\b(best|#1|number one|top[- ]rated|no\.?\s?1|cheapest|lowest price)\b/i, level: 'yellow', rule: 'Superlative needs proof', fix: 'Name the source ("rated 4.8 by 2,300 buyers") or drop the superlative.' },
  { re: /before\s*(and|&|\/)\s*after/i, level: 'yellow', rule: 'Before/after framing', fix: 'Meta restricts before/after imagery and claims. Avoid the framing in copy and creative.' },
  { re: /(!{2,}|\?{2,}|!\?|\?!)/, level: 'yellow', rule: 'Repeated punctuation', fix: 'Use one mark. Google disapproves excessive punctuation.' },
  { re: /\b[A-Z]{4,}\b/, level: 'yellow', rule: 'All-caps word', fix: 'Use sentence or title case. All-caps reads as shouting and Google can disapprove it.' },
  { re: /\b(click here)\b/i, level: 'yellow', rule: 'Generic call to action', fix: 'Use a specific CTA that says what happens next.' },
  { re: /\b(shocking|sensational|you won'?t believe|doctors hate)\b/i, level: 'yellow', rule: 'Sensational wording (Meta)', fix: 'Meta prohibits shocking or sensational copy. State the benefit plainly.' },
];
// A rule only fires when the match is not negated: "not guaranteed", "no assured
// returns", "do not offer guaranteed returns" are the honest wording that
// disclaimers use, so flagging them would punish the very text that makes an ad safe.
const NEGATION_BEFORE = /\b(not|no|never|isn'?t|aren'?t|doesn'?t|don'?t|cannot|can'?t|without|nor|neither)\b[^.!?\n]{0,28}$/i;
function ruleHit(re, text) {
  if (re.source === '.') return re.test(text);   // category-ban rules always fire
  const g = new RegExp(re.source, re.flags.includes('g') ? re.flags : re.flags + 'g');
  let m;
  while ((m = g.exec(text))) {
    if (!NEGATION_BEFORE.test(text.slice(Math.max(0, m.index - 40), m.index))) return true;
    if (m[0].length === 0) g.lastIndex++;
  }
  return false;
}
function adLintField(text, limit) {
  const t = String(text || '');
  const out = [];
  if (limit && t.length > limit) out.push({ level: 'red', rule: 'Over the character limit', fix: `${t.length}/${limit}. Cut ${t.length - limit} characters.` });
  AD_RULES.forEach(r => { if (ruleHit(r.re, t)) out.push({ level: r.level, rule: r.rule, fix: r.fix }); });
  return out;
}
function adRsaCoverage(headlines, descriptions) {
  const hs = headlines.filter(Boolean), ds = descriptions.filter(Boolean);
  const issues = [];
  const uniqH = new Set(hs.map(h => h.trim().toLowerCase())).size;
  if (hs.length < AD_SPEC.google.headlineMin) issues.push({ level: 'red', rule: 'Too few headlines', fix: `Google needs at least ${AD_SPEC.google.headlineMin}. You have ${hs.length}.` });
  else if (uniqH < 10) issues.push({ level: 'yellow', rule: 'Headline coverage', fix: `${uniqH} distinct headlines. Aim for 10 to 15 that each say something different (keyword, benefit, proof, offer, CTA, brand).` });
  if (uniqH < hs.length) issues.push({ level: 'yellow', rule: 'Duplicate headlines', fix: 'Two headlines are the same. Replace one with a new angle.' });
  if (ds.length < AD_SPEC.google.descMin) issues.push({ level: 'red', rule: 'Too few descriptions', fix: `Google needs at least ${AD_SPEC.google.descMin} descriptions.` });
  return { hs, ds, issues, uniqH };
}

// ── Compliance layer ────────────────────────────────────────────────────────
// A drafting aid, NOT legal advice. Wording below is SUGGESTED and must be
// confirmed with your compliance team or lawyer; rules differ by country.
// Sources and confidence per item: docs/ads-research.md.
const MARKETS = ['India', 'US', 'UK', 'EU', 'Other'];
const DISC = (text, note) => ({ text, note });
const DISCLAIMERS = {
  finance: [
    DISC('Mutual fund investments are subject to market risks, read all scheme related documents carefully.', 'Standard SEBI-style mutual fund wording (India).'),
    DISC('Investments in securities market are subject to market risks. Read all related documents carefully before investing.', 'Common wording for securities (India).'),
    DISC('Past performance is not indicative of future returns.', 'Widely used; also expected by US regulators.'),
  ],
  loans: [
    DISC('Loan approval is at the lender\'s sole discretion. Terms and conditions apply.', 'Generic. Add the lender name, APR, tenure and fees where required.'),
    DISC('Lender: [name], RBI-regulated. APR [x]%, tenure [a-b] months, processing fee [x]%. T&C apply.', 'Template: fill every [bracket] before use.'),
  ],
  insurance: [
    DISC('Insurance is the subject matter of solicitation.', 'Standard India insurance line.'),
    DISC('Unit-linked plans do not offer guaranteed or assured returns; investment risk is borne by the policyholder.', 'For unit-linked products.'),
  ],
  crypto: [DISC('Crypto products and NFTs are unregulated and can be highly risky. There may be no regulatory recourse for any loss from such transactions.', 'India ad-standards wording for virtual digital assets; confirm the current text and size/duration rules.')],
  health: [
    DISC('Results may vary. Consult your doctor before use.', 'Generic safe line.'),
    DISC('These statements have not been evaluated by the Food and Drug Administration. This product is not intended to diagnose, treat, cure, or prevent any disease.', 'US dietary-supplement structure/function wording only.'),
  ],
  beauty: [DISC('Results may vary from person to person.', 'Generic.')],
  education: [DISC('Results are not guaranteed. Individual results vary.', 'Generic. In India, coaching ads must also disclose rank, name, course and duration next to student photos.')],
  creator: [DISC('Results are not guaranteed. Individual results vary and are not typical.', 'Generic income/outcome disclaimer.')],
  realestate: [DISC('RERA Reg. No. [add number]. Visit [state RERA website]. Images are for representation only. T&C apply.', 'Template: India requires the project\'s RERA registration number in ads.')],
  ecom: [DISC('T&C apply. Offer valid till [date] or while stocks last.', 'For offers and discounts.')],
  food: [DISC('Images are for representation only.', 'Generic.')],
  saas: [DISC('Cancel anytime. Free trial terms apply.', 'Replace with your real trial/cancellation terms.')],
};
// Category claim rules (deterministic, conservative). red = likely disapproved or unlawful claim.
const COMPLIANCE_RULES = {
  finance: [
    { re: /\b(guaranteed|assured|sure[- ]?shot|risk[- ]?free|no risk|double your money)\b/i, level: 'red', rule: 'Guaranteed or risk-free returns', fix: 'Remove it. Investment ads must not promise or imply assured returns.' },
    { re: /\b\d{1,3}\s?%\s*(returns?|profit|gains?|growth)\b/i, level: 'yellow', rule: 'Specific return figure', fix: 'Past performance needs the period, the source and a "not indicative of future returns" line.' },
  ],
  loans: [
    { re: /\b(guaranteed approval|approval guaranteed|no credit check|no documents?|without documents?|instant (loan|approval))\b/i, level: 'red', rule: 'Approval or no-check claim', fix: 'Remove it. Platforms and regulators target "guaranteed approval" and "no credit check" claims.' },
  ],
  insurance: [{ re: /\b(guaranteed (bonus|returns?)|assured returns?|risk[- ]?free)\b/i, level: 'red', rule: 'Guaranteed returns or bonus', fix: 'Remove it. Do not promise returns or bonuses.' }],
  crypto: [{ re: /\b(guaranteed|risk[- ]?free|get rich|can'?t lose|\d+x\b|to the moon)\b/i, level: 'red', rule: 'Profit promise or hype', fix: 'Remove it. Never promise profit or imply it is safe.' }],
  health: [
    { re: /\b(cures?|prevents?|treats?|reverses?|heals?)\b/i, level: 'red', rule: 'Disease claim', fix: 'Do not claim to cure, treat or prevent disease or a condition.' },
    { re: /\b(diabetes|cancer|cataract|obesity|infertility|height increase|sexual (performance|stamina)|fairness|fair skin|hair regrowth)\b/i, level: 'yellow', rule: 'Restricted condition', fix: 'In India, advertising remedies for certain listed conditions is restricted by law. Confirm before running.' },
    { re: /\b(100% safe|no side effects?|doctor recommended)\b/i, level: 'yellow', rule: 'Safety or endorsement claim', fix: 'Needs substantiation. Do not imply a doctor endorsement without proof.' },
  ],
  beauty: [{ re: /\b(fairness|fair skin|skin lightening|permanent (hair )?removal|anti[- ]?ageing in \d+ days?)\b/i, level: 'yellow', rule: 'Restricted cosmetic claim', fix: 'Skin-lightening and permanent-result claims are heavily restricted. Substantiate or remove.' }],
  education: [
    { re: /\b(guaranteed|100%|assured)\s+(selection|placement|job|rank|admission|success|results?)\b/i, level: 'red', rule: 'Guaranteed selection or placement', fix: 'India\'s 2024 coaching-ad guidelines bar guaranteed selection, job, rank or marks claims.' },
    { re: /\b(limited seats?|last (few )?seats?|only \d+ seats? left)\b/i, level: 'yellow', rule: 'Urgency claim', fix: 'False urgency is prohibited. Keep it only if it is literally true.' },
  ],
  creator: [{ re: /\b(guaranteed|earn|make)\b[^.]{0,40}\b(income|money|lakhs?|crores?|\$\d)/i, level: 'red', rule: 'Income claim', fix: 'Income claims need substantiation and typical-result disclosure. Safer to remove.' }],
  gaming: [{ re: /./, level: 'red', rule: 'Gaming and betting ads', fix: 'Real-money gaming and betting ads are prohibited in India and restricted or certified-only elsewhere. Do not publish without legal clearance.', market: 'India' }],
  alcohol: [{ re: /./, level: 'red', rule: 'Alcohol and tobacco ads', fix: 'Direct alcohol and tobacco advertising is prohibited in India and age-gated or restricted elsewhere.', market: 'India' }],
  realestate: [{ re: /\b(guaranteed|assured)\s+(appreciation|returns?|rental)\b/i, level: 'red', rule: 'Guaranteed appreciation or yield', fix: 'Remove it. Do not promise appreciation or rental returns.' }],
};
const COMPLIANCE_NOTES = {
  finance: ['Disclaimer expected in the ad itself, as prominent as the claim.', 'Registered intermediaries should show their registration number.', 'Meta: financial products and services special ad category (limited targeting). Google: financial-services verification by country.'],
  loans: ['Name the lender and show its regulator status.', 'Disclose APR, tenure and fees where required.', 'Google personal-loans policy and Meta special ad category apply.'],
  insurance: ['Show the insurer and registration details.', 'Claim-settlement or ranking claims need a source and a year.'],
  crypto: ['Meta and Google need prior approval or licences by country.', 'Show the risk warning; never promise profit.'],
  health: ['Meta: no before/after body imagery, no unrealistic weight-loss results, no implied health conditions.', 'Google: healthcare and medicines policy; prescription-drug ads are barred in most countries.', 'India: remedies for certain listed conditions are restricted; supplements and Ayurvedic claims need approvals.'],
  beauty: ['Before/after only for cosmetic procedures with 18+ targeting on Meta. No guaranteed timeframes.'],
  education: ['India coaching-ad rules (2024): no guaranteed selection, job or rank; disclose rank, name, course and duration next to student photos; written consent for testimonials; disclaimers as prominent as the claim.'],
  realestate: ['India: show the project\'s RERA registration number and the state RERA website.', 'Meta housing special ad category: no age, gender or ZIP targeting.'],
  jobs: ['Meta employment special ad category: limited targeting. No upfront fees; no fake or guaranteed jobs.'],
  gaming: ['India: advertising online money games is prohibited (Online Gaming Act 2025). Non-money games need ASCI-style responsible-play messaging.'],
  alcohol: ['India: direct alcohol/tobacco advertising is prohibited; surrogate advertising is policed.'],
  ecom: ['"Free", "guaranteed", "best" and strike-through prices need a real basis and the conditions on the ad or landing page.'],
};
const GENERAL_COMPLIANCE = ['Disclaimers must be inside the ad, in the same language, and as prominent as the claim they qualify.', 'Meta: keep required info visible without tapping "See more"; keep the bottom of Reels and Stories free of text when the ad carries disclaimers.', 'Google: required disclosures must be in the ad text or easy to find on the landing page. Descriptions are 90 characters, so the full text usually lives on the landing page.', 'Influencer, creator and testimonial ads must disclose the paid relationship. Photorealistic AI-generated images may be labelled "AI info" by Meta.'];
function complianceCheck(catId, market, texts, disclaimer) {
  const out = [];
  const body = (texts || []).join('\n');
  const cat = catById(catId);
  (COMPLIANCE_RULES[catId] || []).forEach(r => { if ((!r.market || r.market === market) && ruleHit(r.re, body)) out.push({ level: r.level, rule: r.rule, fix: r.fix }); });
  if (cat.regulated && !(disclaimer || '').trim() && !['gaming', 'alcohol', 'jobs'].includes(catId)) out.push({ level: 'yellow', rule: 'No disclaimer set', fix: 'This is a regulated category. Add the required disclaimer in the Compliance card (suggested wording is provided).' });
  if (catId === 'realestate' && !/rera/i.test(body + ' ' + (disclaimer || ''))) out.push({ level: 'yellow', rule: 'RERA number missing', fix: 'India requires the RERA registration number in real-estate ads.' });
  if (/\[[^\]]+\]/.test(disclaimer || '')) out.push({ level: 'red', rule: 'Disclaimer has unfilled [brackets]', fix: 'Fill in the bracketed details before using the disclaimer.' });
  return out;
}

// ── Small helpers ───────────────────────────────────────────────────────────
function clamp(n, lo = 0, hi = 100) { n = Number(n); if (!isFinite(n)) return lo; return Math.max(lo, Math.min(hi, Math.round(n))); }
function parseJSONLoose(text) { const m = String(text || '').match(/\{[\s\S]*\}/); if (!m) return null; try { return JSON.parse(m[0]); } catch (e) { return null; } }
const linesOf = (s) => String(s || '').split('\n').map(x => x.trim()).filter(Boolean);
const strOf = (x) => (typeof x === 'string' ? x : (x && typeof x === 'object' && typeof x.text === 'string') ? x.text : x == null ? '' : String(x)).replace(/\s+/g, ' ').trim();
function strArr(x, max) {
  const seen = new Set(), out = [];
  (Array.isArray(x) ? x : x ? [x] : []).forEach(v => { const s = strOf(v); const k = s.toLowerCase(); if (s && !seen.has(k)) { seen.add(k); out.push(s); } });
  return max ? out.slice(0, max) : out;
}
function lsGet(k, d) { try { const v = JSON.parse(localStorage.getItem(k) || 'null'); return v == null ? d : v; } catch (e) { return d; } }
function lsSet(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
function domainOf(url) { try { return new URL(/^https?:/i.test(url) ? url : 'https://' + url).hostname.replace(/^www\./, ''); } catch (e) { return ''; } }
function slug(s) { return String(s || '').toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, '').slice(0, 40) || 'campaign'; }
function csvCell(v) { const s = String(v == null ? '' : v); return /[",\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s; }
function downloadText(name, text, mime) {
  try {
    const blob = new Blob(['﻿' + text], { type: mime || 'text/plain;charset=utf-8' });
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name;
    document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500);
  } catch (e) { window.copyText && window.copyText(text); }
}
const copy = (t) => window.copyText && window.copyText(t);
const LEVEL_TO_TL = { red: 'red', yellow: 'yellow', green: 'green' };

// ── Writing-craft checks (deterministic) ────────────────────────────────────
// Practitioner conventions, not platform rules: they catch the generic, vague
// copy that weakens ads. Sources and confidence: docs/ads-research.md.
const FILLER_RE = /\b(game[- ]?chang(er|ing)|revolutionary|cutting[- ]edge|next[- ]level|unlock|elevate|seamless(ly)?|world[- ]class|state[- ]of[- ]the[- ]art|supercharge|synergy|leverage|look no further|one[- ]stop|in today'?s (fast[- ]paced )?world|transform your)\b/i;
function craftLint(plat, o) {
  const out = [];
  const texts = [o.primary, o.headline, ...(o.heads || []), ...(o.descs || [])].filter(Boolean);
  if (texts.some(t => FILLER_RE.test(t))) out.push({ level: 'yellow', rule: 'Generic filler words', fix: 'Replace buzzwords (game-changer, unlock, seamless, next-level…) with a concrete fact: a number, material, time or price.' });
  if (plat === 'Meta' && o.primary) {
    const first = o.primary.trim().slice(0, 125);
    if (!/\d/.test(o.primary) && o.primary.length > 40) out.push({ level: 'yellow', rule: 'No concrete number', fix: 'Add one specific number or fact (price, count, time, size, rating). Specifics beat adjectives.' });
    if (/^(introducing|meet|hi|hello|welcome|are you looking)/i.test(first)) out.push({ level: 'yellow', rule: 'Weak opening', fix: 'Do not open with a greeting or "Introducing". Lead with the problem or outcome in the first line.' });
    if (o.temp === 'Cold' && o.brand && first.toLowerCase().startsWith(o.brand.toLowerCase())) out.push({ level: 'yellow', rule: 'Opens on the brand name', fix: 'A cold audience does not know the brand yet. Open with the problem or outcome.' });
  }
  if (plat === 'Google' && (o.heads || []).length) {
    const keys = String(o.keys || '').split(/[,\n]/).map(k => k.trim().toLowerCase()).filter(k => k.length > 2);
    const hs = o.heads.map(h => h.toLowerCase());
    if (keys.length && !keys.some(k => hs.some(h => h.includes(k) || h.includes(k.split(' ')[0])))) out.push({ level: 'yellow', rule: 'No keyword in headlines', fix: 'Put your main keyword in headline 1 so the ad matches what people search.' });
    const starts = {}; hs.forEach(h => { const w = h.split(/\s+/)[0]; starts[w] = (starts[w] || 0) + 1; });
    if (Object.values(starts).some(c => c >= 4)) out.push({ level: 'yellow', rule: 'Repetitive headlines', fix: 'Four or more headlines start with the same word. Give each one a different job (keyword, benefit, proof, offer, CTA, brand).' });
    if (!hs.some(h => /[\d%₹$£€]/.test(h))) out.push({ level: 'yellow', rule: 'No specifics in headlines', fix: 'Add a headline with a number, price or proof point.' });
  }
  return out;
}

// ── Brief ───────────────────────────────────────────────────────────────────
const LS_BRIEF = 'ci_ads_brief_v2';
const BRIEF_EXAMPLE = {
  brand: 'Atlas Running', product: 'Atlas Mach running shoe. Cushioned daily trainer built to last 800km.',
  offer: '$90. Free returns for 30 days.', proof: '4.7 stars from 1,900 reviews. Lab-tested to 800km.',
  audience: 'Runners training for a half-marathon, 25 to 45', temp: 'Cold', url: 'https://example.com/atlas-mach',
  avoid: '', goal: 'Conversions', market: 'India', disclaimer: '', discOnText: true, discOnImage: true,
};
const BRIEF_EMPTY = { brand: '', product: '', offer: '', proof: '', audience: '', temp: 'Cold', url: '', avoid: '', goal: 'Conversions', market: 'India', disclaimer: '', discOnText: true, discOnImage: true };
const TEMPS = {
  Cold: 'never heard of the brand: lead with the problem or outcome, not the brand name; earn attention in the first line or first 3 seconds',
  Warm: 'visited or engaged before: handle the main objection, show proof, remind them what they looked at',
  Hot: 'added to cart, started sign-up or bought before: offer, urgency that is true, risk reversal, one clear CTA',
};
const briefReady = (b) => (b.product || '').trim().length >= 12;
function briefText(b) {
  return [
    `Brand: ${b.brand || '(not given)'}`,
    `Product / what it is: ${b.product || '(not given)'}`,
    `Offer (price, discount, guarantee): ${b.offer || '(not given)'}`,
    `Proof we can use (use ONLY these facts, never invent others): ${b.proof || '(none given: write copy that does not need proof)'}`,
    `Audience: ${b.audience || '(not given)'}`,
    `Audience temperature: ${b.temp} = ${TEMPS[b.temp] || TEMPS.Cold}`,
    `Landing page: ${b.url || '(not given)'}`,
    `Goal / campaign objective: ${b.goal}`,
    `Market: ${b.market || 'India'}${(b.market || 'India') === 'India' ? ' (use ₹, natural Indian English; if the brief is Hinglish or another Indian language, write in it naturally)' : ''}`,
    b.avoid ? `NEVER use these words or claims: ${b.avoid}` : '',
  ].filter(Boolean).join('\n');
}

// ── Prompts ─────────────────────────────────────────────────────────────────
const AD_POLICY_BRIEF = [
  `META (Feed, Stories, Reels): about ${AD_SPEC.meta.primary} characters of primary text show before "See more", so the hook is the first line. Headline ${AD_SPEC.meta.headline} characters, description ${AD_SPEC.meta.description}. Advertising Standards prohibit asserting or implying a viewer's personal attributes (health, finances, age, body, religion, etc.), misleading or unsubstantiated claims, and sensational content; before/after is restricted. Special Ad Categories: financial products and services, employment, housing, social issues/elections/politics.`,
  `GOOGLE (Responsive Search Ads): ${AD_SPEC.google.headlineMin}-${AD_SPEC.google.headlineMax} headlines of max ${AD_SPEC.google.headline} characters, ${AD_SPEC.google.descMin}-${AD_SPEC.google.descMax} descriptions of max ${AD_SPEC.google.description}, two paths of max ${AD_SPEC.google.path}, sitelink text ${AD_SPEC.google.sitelinkText}, sitelink description lines ${AD_SPEC.google.sitelinkDesc}, callouts ${AD_SPEC.google.callout}. Headlines must make sense in ANY order and combination. No excessive capitals or punctuation, no unsubstantiated superlatives, no misrepresentation.`,
].join('\n');

const AD_PRINCIPLES = `HOW A TOP PERFORMANCE MARKETER WORKS:
- Creative is the targeting on Meta today (broad audiences, Advantage+): different concepts reach different people, so variety must be REAL (different angle, persona, format, opening), not reworded copy.
- Match the audience temperature. Cold = problem/outcome first, brand later. Warm = objection + proof. Hot = offer + risk reversal.
- One message per ad. Concrete beats clever. Numbers and specifics beat adjectives.
- Google is intent: echo the searcher's words, put the keyword in headline 1, back it with proof and a clear next step.
- Message match: the ad's promise must be what the landing page says above the fold.
- Never invent a statistic, review count, price, award or testimonial. Use only the proof in the brief.
WRITING CRAFT (apply to every line):
- The first line (about 125 characters on Meta) carries the problem or outcome, one concrete specific (number, time, price, fact) and a reason to keep reading. Never open with the brand name for a cold audience, a greeting, or "Introducing".
- Use a DIFFERENT persuasion scaffold per variant and label it: problem-agitate-solve, before-after-bridge, proof-first, objection-first, offer-first, true curiosity gap.
- Specific beats generic. Banned filler: game-changer, revolutionary, cutting-edge, unlock, elevate, seamless, next-level, world-class, supercharge, "in today's fast-paced world".
- Write like one person talking: short sentences, "you", active verbs, one idea per sentence, varied rhythm. Cut every word that does not earn its place.
- One CTA, matched to the funnel step and the button; say what happens next.
- Compliance beats cleverness: if a claim might be unprovable or restricted, use a safe mechanism-led claim instead.`;

const AD_SYS_BASE = [
  'You are ContentIntel\'s head of paid growth: a top 0.01% Meta and Google Ads operator. You write and judge ads that get approved and convert.',
  'Reply with ONLY one JSON object. No prose or markdown outside it. The app counts characters and will reject over-limit strings, so stay within every limit.',
  'LANGUAGE: write the ad copy in the language of the brief (Hindi, Hinglish, Spanish, etc.). Default to English.',
  AD_PRINCIPLES,
  AD_POLICY_BRIEF,
].join('\n\n');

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
const sys = (catId, task) => [AD_SYS_BASE, serverAdsResearch(), catBlock(catId), task].filter(Boolean).join('\n\n');

function ideasTask(platform) {
  return `TASK: Generate 6 genuinely different ad concepts for ${platform === 'Both' ? 'Meta AND Google' : platform}. Each must differ in angle AND persona or format, not just wording. Use the angles that fit the audience temperature.
Score each concept for each platform's intent: Meta is interruption (scroll-stop, first frame/first line); Google is intent (searcher already wants this).
Return JSON:
{"ideas":[{"name":"short label","angle":"pain|outcome|proof|offer|curiosity|social-proof|demo|comparison|founder|ugc|objection","persona":"who this speaks to, <=8 words","hook":"the opening line or first 3 seconds","formats":["2-4 from: 1:1 image, 4:5 image, 1.91:1 image, 9:16 image, 9:16 video, 4:5 video, 1:1 video, 16:9 video, carousel, Search RSA, PMax asset group"],"metaFit":0-100,"googleFit":0-100,"policyRisk":"low|medium|high","whyItWorks":"<=25 words","watchOut":"<=20 words"}],
"note":"one sentence on what this set tests"}`;
}
function writeTask(platform, tone, idea) {
  const wantMeta = platform !== 'Google', wantGoogle = platform !== 'Meta';
  const g = AD_SPEC.google;
  const shape = [
    wantMeta ? `"meta":{"primaryTexts":[{"angle":"short label","text":"3 variants, each a DIFFERENT angle; hook in the first 125 chars; total 50-300 chars; line breaks allowed"}],"headlines":["3, each <=${AD_SPEC.meta.headline} chars"],"descriptions":["2, each <=${AD_SPEC.meta.description} chars"],"cta":"one of: ${META_CTAS.join(' | ')}","videoScript":{"length":"15-30s","hook":{"visual":"what is on screen 0-3s","onScreenText":"<=6 words","voiceover":"line"},"beats":[{"time":"3-8s","visual":"...","onScreenText":"...","voiceover":"..."}],"cta":{"visual":"...","onScreenText":"...","voiceover":"..."}}}` : '',
    wantGoogle ? `"google":{"headlines":["exactly 15 distinct, each <=${g.headline} chars: 3 with the main keyword, 3 benefits, 3 proof/specifics, 2 offer, 2 CTA, 2 brand/trust; each must read well in any order"],"descriptions":["exactly 4, each <=${g.description} chars, each a complete sentence with a different job"],"paths":["2 short URL path words, each <=${g.path} chars, no spaces"],"sitelinks":[{"text":"<=${g.sitelinkText}","desc1":"<=${g.sitelinkDesc}","desc2":"<=${g.sitelinkDesc}"}],"callouts":["4-6, each <=${g.callout} chars"],"keywords":[{"text":"search phrase","match":"exact|phrase|broad"}],"negatives":["5-10 negative keywords that would waste spend (free, jobs, DIY, etc. where relevant)"]}` : '',
  ].filter(Boolean).join(',');
  const ideaTxt = idea ? `\nBUILD AROUND THIS CONCEPT: ${idea.name} (${idea.angle}${idea.persona ? ', for ' + idea.persona : ''}). Hook: ${idea.hook}` : '';
  return `TASK: Write a launch-ready ad set for ${platform === 'Both' ? 'Meta AND Google' : platform}. Tone: ${tone}. 4 sitelinks, up to 15 keywords.${ideaTxt}
Return JSON: {${shape},"notes":"one sentence on the core message and why"}`;
}
function checkTask() {
  return `TASK: Review the ad the user pasted as the head of growth would before spending money. Judge it for the audience temperature and objective in the brief. Return JSON:
{"scores":[{"name":"Scroll-stop / hook","score":0-100,"why":"<=20 words"},{"name":"Clarity","score":0-100,"why":"..."},{"name":"Proof & credibility","score":0-100,"why":"..."},{"name":"Offer & CTA","score":0-100,"why":"..."},{"name":"Message match","score":0-100,"why":"vs the landing page/brief"},{"name":"Policy safety","score":0-100,"why":"..."}],
"verdict":"ready|fix first|rewrite",
"issues":[{"level":"red|yellow|green","text":"what is wrong, <=25 words","fix":"exact fix, <=25 words"}],
"policyFlags":[{"rule":"name","why":"<=25 words","severity":"high|medium|low"}],
"rewrites":{"primary":["3 stronger Meta primary texts, hook in first 125 chars"],"headline":["3 Meta headlines <=27 chars"],"headlines":["up to 15 Google headlines <=30 chars"],"descriptions":["up to 4 Google descriptions <=90 chars"]},
"bottomLine":"one sentence"}
Include only the rewrite keys for the platform reviewed. Be blunt; do not praise weak copy.`;
}
// ── Brand kit ───────────────────────────────────────────────────────────────
// Shares localStorage 'ci_brandkit' with the Thumbnail tool ({colors, note} stay
// compatible; colors[0..2] = primary, secondary, accent).
const LS_BRANDKIT = 'ci_brandkit';
const BRAND_FONTS = ['Inter', 'Poppins', 'Montserrat', 'Manrope', 'Space Grotesk', 'DM Sans', 'Plus Jakarta Sans', 'Playfair Display', 'DM Serif Display', 'Bricolage Grotesque', 'Oswald', 'Bebas Neue', 'Roboto', 'Lato', 'Noto Sans Devanagari'];
const BRAND_STYLES = ['Minimal', 'Bold', 'Premium', 'Playful', 'Editorial', 'Techy', 'Warm', 'Natural', 'Luxury', 'Retro'];
const BRAND_IMAGERY = ['Photography', 'Product on clean background', 'Lifestyle photo', 'Illustration', '3D render', 'Flat graphic'];
const COLOR_ROLES = ['Primary', 'Secondary', 'Accent', 'Extra', 'Extra'];
function loadBrandKitAds() {
  const b = lsGet(LS_BRANDKIT, {}) || {};
  return { colors: Array.isArray(b.colors) ? b.colors.filter(c => /^#[0-9a-f]{6}$/i.test(c)).slice(0, 5) : [], note: b.note || '',
    headingFont: b.headingFont || '', bodyFont: b.bodyFont || '', logo: b.logo || '', style: Array.isArray(b.style) ? b.style : [],
    imagery: b.imagery || '', avoid: b.avoid || '', ...b };
}
function brandBlock(b, brandName) {
  if (!b) return '';
  const cols = (b.colors || []).filter(Boolean);
  const lines = [
    brandName ? `Brand: ${brandName}` : '',
    cols.length ? `Palette (use these exact hex values; 60-30-10 balance): ${cols.map((c, i) => `${COLOR_ROLES[i] || 'Extra'} ${c}`).join(', ')}` : '',
    b.headingFont || b.bodyFont ? `Fonts: headline "${b.headingFont || b.bodyFont}", body "${b.bodyFont || b.headingFont}" (Google Fonts)` : '',
    b.style && b.style.length ? `Brand style: ${b.style.join(', ')}` : '',
    b.imagery ? `Preferred imagery: ${b.imagery}` : '',
    b.logo ? 'Logo: the user has a logo file. Image models must NOT draw a logo; the Claude layout places the real file.' : (brandName ? 'Logo: none supplied; the Claude layout uses a clean text wordmark of the brand name in the headline font.' : ''),
    b.avoid ? `Never use / avoid: ${b.avoid}` : '',
    b.note ? `Brand notes: ${b.note}` : '',
  ].filter(Boolean);
  return lines.length ? 'BRAND KIT (follow exactly):\n' + lines.join('\n') : '';
}

// ── Product fidelity & final-prompt builders ────────────────────────────────
// The model only writes the SCENE and LAYOUT. The app builds the final prompts
// itself so the exact ad text, the exact product (quantity, colour, parts), the
// brand and the technical spec can never be dropped or paraphrased.
const PAIRED = [
  [/\b(shoes?|sneakers?|trainers?|sandals?|slippers?|loafers?|boots?|heels?|flip[- ]?flops?|cleats?|footwear|chappals?|juttis?|mojaris?|kolhapuris?|running shoes?)\b/i, 'a matching PAIR: both the left and the right shoe, placed together, same model, colour and lacing, both clearly visible'],
  [/\b(socks?|gloves?|mittens?|earrings?|cufflinks?|anklets?|jhumkas?|studs?)\b/i, 'a matching PAIR with both pieces clearly visible'],
  [/\b(dumbbells?|skates?|shin guards?|chopsticks)\b/i, 'the complete PAIR, both items clearly visible'],
  [/\b(sunglasses|spectacles|eyeglasses|glasses|eyewear)\b/i, 'one complete pair of glasses with both lenses and both temples, correctly shaped'],
  [/\b(watch(es)?)\b/i, 'the watch face fully visible and readable, strap complete'],
];
function pairHint(text) { const t = String(text || ''); for (const [re, h] of PAIRED) if (re.test(t)) return h; return ''; }
function suggestSubject(brief) {
  const first = String(brief.product || '').split(/[.\n]/)[0].trim();
  if (!first) return '';
  const h = pairHint(brief.product);
  return h ? `${first}: show ${h}.` : `${first}: show the product exactly as sold, complete, in the correct quantity.`;
}
function colourName(hex) {
  const m = /^#?([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(hex || ''); if (!m) return '';
  const [r, g, b] = [1, 2, 3].map(i => parseInt(m[i], 16) / 255), mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2, d = mx - mn;
  if (d < 0.08) return l > 0.85 ? 'white' : l < 0.18 ? 'black' : l > 0.55 ? 'light grey' : 'dark grey';
  let h = mx === r ? ((g - b) / d) % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4; h = (h * 60 + 360) % 360;
  const base = h < 15 || h >= 345 ? 'red' : h < 40 ? 'orange' : h < 65 ? 'yellow' : h < 160 ? 'green' : h < 195 ? 'teal' : h < 255 ? 'blue' : h < 290 ? 'purple' : 'pink';
  return (l > 0.7 ? 'light ' : l < 0.3 ? 'dark ' : '') + base;
}
const FONT_STYLE = { 'Inter': 'a neutral modern sans-serif', 'Poppins': 'a rounded geometric sans-serif', 'Montserrat': 'a wide geometric sans-serif', 'Manrope': 'a clean modern sans-serif', 'Space Grotesk': 'a quirky techy grotesque sans-serif', 'DM Sans': 'a low-contrast geometric sans-serif', 'Plus Jakarta Sans': 'a friendly modern sans-serif', 'Playfair Display': 'a high-contrast elegant serif', 'DM Serif Display': 'a bold display serif', 'Bricolage Grotesque': 'a characterful bold grotesque', 'Oswald': 'a tall condensed bold sans-serif', 'Bebas Neue': 'a tall condensed all-caps display sans-serif', 'Roboto': 'a neutral sans-serif', 'Lato': 'a warm humanist sans-serif', 'Noto Sans Devanagari': 'a clean Devanagari sans-serif' };
const fontDesc = (name, fb) => name ? `${FONT_STYLE[name] || 'a clean typeface'} (${name} style)` : fb;
function paletteLine(brand) {
  const cols = (brand.colors || []).filter(Boolean);
  return cols.length ? cols.map((c, i) => `${COLOR_ROLES[i] || 'Extra'} ${colourName(c)} ${c}`).join(', ') : '';
}
const NON_LATIN = /[^\u0000-ɏ -⁯₠-⃏←-⇿\s]/;
function copyLines(copy, disclaimer, brand, dpos) {
  const hf = fontDesc(brand.headingFont, 'a bold clean sans-serif'), bf = fontDesc(brand.bodyFont, 'a clean sans-serif');
  const cols = brand.colors || [], accent = cols[2] || cols[0];
  const L = [];
  if (copy.headline) L.push(`Headline: "${copy.headline}" in ${hf}, large and dominant, the highest-contrast element`);
  if (copy.sub) L.push(`Subhead: "${copy.sub}" in ${bf}, about 40% of the headline size`);
  if (copy.cta) L.push(`CTA button: a rounded button labelled "${copy.cta}", ${accent ? 'filled ' + colourName(accent) + ' ' + accent + ', ' : 'high-contrast fill, '}label centred and fully legible`);
  if (copy.badge) L.push(`Offer badge: "${copy.badge}" on a small circular or ribbon badge`);
  if (disclaimer) L.push(`Small print ${dpos || 'along the bottom edge'}: "${disclaimer}" in ${bf}, small but legible, high contrast`);
  return L;
}
function buildVisualPrompts({ f, brand, brandName, copy, disclaimer, withText, subject, never, hasPhoto, v }) {
  const isVideo = f.kind === 'video';
  const pal = paletteLine(brand);
  const brandL = [
    brandName ? `Brand: ${brandName}` : '', pal ? `Palette: ${pal} (use these exact hex values, roughly 60/30/10)` : '',
    brand.style && brand.style.length ? `Style: ${brand.style.join(', ')}` : '', brand.imagery ? `Imagery: ${brand.imagery}` : '',
  ].filter(Boolean);
  const subj = `SUBJECT (must be exactly right): ${subject || 'the product exactly as sold'}.${hasPhoto ? ' Use the attached product photo as the exact product: keep its design, colours, proportions and details; do not redesign it.' : ''} Correct quantity, no extra, missing or merged items, correct anatomy for any hands or people, no invented logos or packaging.`;
  const avoid = [never, brand.avoid].filter(Boolean).join('; ');
  const layout = v.layout || 'headline in the upper third on a calm area, product as the hero, CTA button bottom centre';
  const safe = `Keep the product and all text inside the central safe area (${f.safe}).`;
  const dpos = f.ratio === '9:16' ? 'in the lower-middle area just above the bottom 40% of the frame (app buttons cover the very bottom)' : 'along the bottom edge';
  const lines = withText ? copyLines(copy, disclaimer, brand, dpos) : [];
  const textBlock = withText && lines.length
    ? `TEXT ON THE IMAGE (render exactly, spelled exactly as written):\n${lines.map(l => '- ' + l).join('\n')}\nRender ONLY this text. No other words, letters, numbers, logos or watermarks.`
    : `Do not render any text, letters, numbers, logos or watermarks anywhere. Leave a clean, calm area for the headline: ${layout}.`;
  if (isVideo) {
    const flow = (v.storyboard || []).map(sb => sb.shot).filter(Boolean).join(' Then ');
    const body = [`${v.scene}${flow ? ' Sequence: ' + flow : ''}`, subj, brandL.join('. '), `Aspect ratio ${f.ratio}, ${f.w}x${f.h}. No on-screen text, captions or logos in the footage (captions are added in editing). Keep the product inside the safe zone: ${f.safe}`, avoid ? `Avoid: ${avoid}` : ''].filter(Boolean).join('\n');
    return { google: 'Create a short vertical-ready ad video.\n' + body, openai: 'Create a short ad video.\n' + body, claude: claudeImagePrompt({ f, brand, brandName, copy, disclaimer, subject, v, endCard: true, lines: copyLines(copy, disclaimer, brand, dpos) }) };
  }
  const body = [`SCENE: ${v.scene}`, subj, `LAYOUT: ${layout}`, textBlock, brandL.join('\n'), safe, avoid ? `AVOID: ${avoid}` : '', 'Quality: sharp commercial photography, true-to-life product, accurate proportions, no distortion, no extra limbs or fingers.'].filter(Boolean).join('\n');
  return {
    google: `A ${f.ratio} (${f.w}x${f.h}) advertising image${brandName ? ' for ' + brandName : ''}.\n` + body,
    openai: `Create a ${f.ratio} (${f.w}x${f.h}) advertising image${brandName ? ' for ' + brandName : ''}.\n` + body,
    claude: claudeImagePrompt({ f, brand, brandName, copy, disclaimer, subject, v, endCard: false, lines: copyLines(copy, disclaimer, brand, dpos) }),
  };
}
// The Claude prompt asks for a finished IMAGE: Claude draws it with code, but the
// thing the user sees and downloads is a PNG at the exact size, not a web page.
function claudeImagePrompt({ f, brand, brandName, copy, disclaimer, subject, v, endCard, lines }) {
  const pal = paletteLine(brand), fonts = [brand.headingFont, brand.bodyFont].filter(Boolean);
  const gf = Array.from(new Set(fonts.length ? fonts : ['Poppins'])).map(x => x.replace(/ /g, '+') + ':wght@400;600;800').join('&family=');
  return [
    `Create a finished advertising IMAGE (not a web page) of exactly ${f.w} x ${f.h} px (${f.ratio}) for ${f.platform} ${f.place}${endCard ? ', as the END CARD of a video ad (the last frame, with the CTA)' : ''}.`,
    `You will draw it with code, but what I see and download must be the IMAGE:`,
    `1. Build ONE self-contained HTML artifact whose visible content is ONLY the ad, scaled to fit the window (CSS transform scale, aspect ratio ${f.ratio}). No headings, instructions or page chrome. Below it, one small button: "Download PNG (${f.w}x${f.h})".`,
    `2. The button must export the ad at EXACTLY ${f.w}x${f.h} px as ad-${f.ratio.replace(':', 'x')}.png, using html2canvas (https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js) after document.fonts.ready. If downloads are blocked in this view, say so and tell me how to save it at 100%.`,
    `3. Fonts: load from Google Fonts with <link href="https://fonts.googleapis.com/css2?family=${gf}&display=swap" rel="stylesheet">.`,
    `4. TEXT ON THE IMAGE (spelled exactly, no other text):\n${lines.length ? lines.map(l => '- ' + l).join('\n') : '- (no text supplied: ask me for the headline and CTA first)'}`,
    `5. SUBJECT (must be exactly right): ${subject || 'the product exactly as sold'}. Correct quantity, no extra, missing or merged items.`,
    `6. VISUAL: ${v.scene} Layout: ${v.layout || 'headline in the upper third, product as the hero, CTA button bottom centre'}.`,
    `   Photo slot: a full-bleed <div id="photo"> with a brand-colour gradient fallback. If I attach a photo (a generated scene or my product photo), use it there (object-fit: cover) under a soft gradient scrim so the text stays high-contrast. If I attach none, illustrate the scene yourself with clean SVG shapes in the brand colours (accurate shapes and the correct quantity of the product; no clip-art).`,
    `7. BRAND: ${brandName || 'the brand'}. ${pal ? 'Palette (exact hex): ' + pal + '. ' : ''}${brand.style && brand.style.length ? 'Style: ' + brand.style.join(', ') + '. ' : ''}${brand.logo ? 'Logo: I will attach logo.png; place it top-left at about 10% of the width with clear space, or use <img src="logo.png"> placeholder text "LOGO" if it is missing. ' : brandName ? 'Logo: use a clean text wordmark of "' + brandName + '" in the headline font. ' : ''}${brand.avoid ? 'Avoid: ' + brand.avoid + '. ' : ''}`,
    `8. Keep the product and all text inside the central safe area (${f.safe}). Contrast: text must pass WCAG AA against its background.`,
    `When it renders, show me the image and ask what to change.`,
  ].join('\n');
}
function visualTask(f, nVar) {
  const video = f.kind === 'video';
  const n = Math.max(1, Math.min(5, nVar || 1));
  return `TASK: You are the creative director. Write the SCENE and LAYOUT for ${n} ${video ? 'video' : 'image'} ad direction${n > 1 ? 's' : ''}. The app adds the exact ad text, brand, product details and technical specs to the final prompts, so do NOT write copy, hex codes or sizes.
Placement: ${f.platform} · ${f.place}. Ratio ${f.ratio}. Safe zone: ${f.safe}
PRODUCT FIDELITY (non-negotiable): show the product exactly as sold. Right quantity (a pair is shown as a full pair, both left and right, matching; sets complete), correct colour and proportions, all parts present, correct anatomy for any hands or people, no extra, missing or merged items, no invented logos, text or packaging. The user's SUBJECT line overrides your ideas; arrange it, do not change it.
Each direction: "scene" (subject arrangement of the product(s), setting, lighting, lens and camera angle, mood; 60-120 words), "layout" (where the headline, subhead, CTA, badge and small print sit and which calm or dark area carries them; 25-40 words), "name", "concept" (one sentence). Directions must differ in composition, setting and mood, not just wording.
${video ? 'Video: the first 3 seconds decide; show the product or outcome immediately; one camera idea per direction; add a "storyboard" of 3-5 beats [{time, shot, onScreenText, voiceover}].\n' : ''}Return JSON: {"variations":[{"name":"...","concept":"...","scene":"...","layout":"..."${video ? ',"storyboard":[{"time":"0-3s","shot":"...","onScreenText":"<=6 words","voiceover":"..."}]' : ''}}],"tips":["3 short tips"]}`;
}

// ── Structured-output tools ─────────────────────────────────────────────────
// The engine forces a tool call for analysis runs. Without these, every provider
// was forced into the generic Script/Thumbnail "submit_report" schema, so the
// Ads steps got a scorecard instead of ideas or an ad set (the "came back
// incomplete" error). Each step now gets a schema matching its normaliser.
const S = (type, extra) => ({ type, ...(extra || {}) });
const STR = S('string'), NUM = S('number'), STRS = S('array', { items: STR });
const obj = (props, req) => ({ type: 'object', properties: props, required: req || Object.keys(props) });
const BEAT = obj({ time: STR, visual: STR, onScreenText: STR, voiceover: STR }, ['visual']);
const IDEAS_TOOL = { name: 'submit_ideas', description: 'Submit the ranked ad concepts.', input_schema: obj({
  ideas: S('array', { items: obj({ name: STR, angle: STR, persona: STR, hook: STR, formats: STRS, metaFit: NUM, googleFit: NUM,
    policyRisk: S('string', { enum: ['low', 'medium', 'high'] }), whyItWorks: STR, watchOut: STR }, ['name', 'angle', 'hook', 'formats', 'metaFit', 'googleFit', 'policyRisk', 'whyItWorks']) }),
  note: STR }, ['ideas']) };
const META_OUT = obj({
  primaryTexts: S('array', { items: obj({ angle: STR, text: STR }) }), headlines: STRS, descriptions: STRS, cta: STR,
  videoScript: obj({ length: STR, hook: BEAT, beats: S('array', { items: BEAT }), cta: BEAT }, ['hook', 'beats', 'cta']),
}, ['primaryTexts', 'headlines', 'descriptions', 'cta', 'videoScript']);
const GOOGLE_OUT = obj({
  headlines: STRS, descriptions: STRS, paths: STRS,
  sitelinks: S('array', { items: obj({ text: STR, desc1: STR, desc2: STR }) }), callouts: STRS,
  keywords: S('array', { items: obj({ text: STR, match: S('string', { enum: ['exact', 'phrase', 'broad'] }) }) }), negatives: STRS,
});
function writeTool(platform) {
  const props = { notes: STR }, req = [];
  if (platform !== 'Google') { props.meta = META_OUT; req.push('meta'); }
  if (platform !== 'Meta') { props.google = GOOGLE_OUT; req.push('google'); }
  return { name: 'submit_ad_set', description: 'Submit the launch-ready ad set.', input_schema: obj(props, req) };
}
const CHECK_TOOL = { name: 'submit_ad_review', description: 'Submit the ad review.', input_schema: obj({
  scores: S('array', { items: obj({ name: STR, score: NUM, why: STR }) }),
  verdict: S('string', { enum: ['ready', 'fix first', 'rewrite'] }),
  issues: S('array', { items: obj({ level: S('string', { enum: ['red', 'yellow', 'green'] }), text: STR, fix: STR }) }),
  policyFlags: S('array', { items: obj({ rule: STR, why: STR, severity: S('string', { enum: ['high', 'medium', 'low'] }) }) }),
  rewrites: obj({ primary: STRS, headline: STRS, headlines: STRS, descriptions: STRS }, []),
  bottomLine: STR,
}, ['scores', 'verdict', 'issues', 'policyFlags', 'rewrites', 'bottomLine']) };
function visualTool(isVideo) {
  const vprops = { name: STR, concept: STR, scene: STR, layout: STR };
  const vreq = ['name', 'concept', 'scene', 'layout'];
  if (isVideo) { vprops.storyboard = S('array', { items: obj({ time: STR, shot: STR, onScreenText: STR, voiceover: STR }, ['time', 'shot']) }); vreq.push('storyboard'); }
  return { name: 'submit_creative_prompts', description: 'Submit the creative directions.', input_schema: obj({ variations: S('array', { items: obj(vprops, vreq) }), tips: STRS }, ['variations', 'tips']) };
}

// ── Normalisers: validate and clean every model reply ───────────────────────
function normIdeas(r) {
  const ideas = (r && Array.isArray(r.ideas) ? r.ideas : []).filter(i => i && strOf(i.name) && strOf(i.hook)).map(i => ({
    name: strOf(i.name), angle: strOf(i.angle) || 'angle', persona: strOf(i.persona), hook: strOf(i.hook),
    formats: strArr(i.formats || i.format, 4), metaFit: clamp(i.metaFit), googleFit: clamp(i.googleFit),
    policyRisk: ['low', 'medium', 'high'].includes(String(i.policyRisk).toLowerCase()) ? String(i.policyRisk).toLowerCase() : 'medium',
    whyItWorks: strOf(i.whyItWorks), watchOut: strOf(i.watchOut),
  }));
  return ideas.length >= 2 ? { ideas, note: strOf(r.note) } : null;
}
function normWrite(r) {
  if (!r || typeof r !== 'object') return null;
  const out = { notes: strOf(r.notes) };
  if (r.meta && typeof r.meta === 'object') {
    const m = r.meta;
    const vs = m.videoScript && typeof m.videoScript === 'object' ? m.videoScript : null;
    const beat = (b) => b && typeof b === 'object' ? { time: strOf(b.time), visual: strOf(b.visual || b.shot), onScreenText: strOf(b.onScreenText), voiceover: strOf(b.voiceover) } : null;
    out.meta = {
      primaryTexts: (Array.isArray(m.primaryTexts) ? m.primaryTexts : []).map(p => typeof p === 'string' ? { angle: '', text: p.trim() } : { angle: strOf(p && p.angle), text: String((p && p.text) || '').trim() }).filter(p => p.text).slice(0, 5),
      headlines: strArr(m.headlines, 5), descriptions: strArr(m.descriptions, 3),
      cta: META_CTAS.find(c => c.toLowerCase() === strOf(m.cta).toLowerCase()) || strOf(m.cta) || 'Learn more',
      video: vs ? { length: strOf(vs.length), hook: beat(vs.hook), beats: (Array.isArray(vs.beats) ? vs.beats : []).map(beat).filter(Boolean).slice(0, 6), cta: beat(vs.cta) } : null,
    };
    if (!out.meta.primaryTexts.length && !out.meta.headlines.length) delete out.meta;
  }
  if (r.google && typeof r.google === 'object') {
    const g = r.google;
    out.google = {
      headlines: strArr(g.headlines, 15), descriptions: strArr(g.descriptions, 4),
      paths: strArr(g.paths, 2).map(p => p.replace(/\s+/g, '-').replace(/^\/|\/$/g, '')),
      sitelinks: (Array.isArray(g.sitelinks) ? g.sitelinks : []).filter(s => s && strOf(s.text)).map(s => ({ text: strOf(s.text), desc1: strOf(s.desc1), desc2: strOf(s.desc2) })).slice(0, 6),
      callouts: strArr(g.callouts, 8),
      keywords: (Array.isArray(g.keywords) ? g.keywords : []).map(k => typeof k === 'string' ? { text: k.trim(), match: 'phrase' } : { text: strOf(k && k.text), match: ['exact', 'phrase', 'broad'].includes(String(k && k.match).toLowerCase()) ? String(k.match).toLowerCase() : 'phrase' }).filter(k => k.text).slice(0, AD_SPEC.google.keywordsMax),
      negatives: strArr(g.negatives, 15),
    };
    if (out.google.headlines.length < 3) delete out.google;
  }
  return out.meta || out.google ? out : null;
}
function normCheck(r) {
  if (!r || typeof r !== 'object') return null;
  const scores = (Array.isArray(r.scores) ? r.scores : []).filter(s => s && strOf(s.name)).map(s => ({ name: strOf(s.name), score: clamp(s.score), why: strOf(s.why) }));
  const issues = (Array.isArray(r.issues) ? r.issues : []).filter(i => i && strOf(i.text)).map(i => ({ level: ['red', 'yellow', 'green'].includes(i.level) ? i.level : 'yellow', text: strOf(i.text), fix: strOf(i.fix) }));
  if (!scores.length && !issues.length) return null;
  const rw = r.rewrites || {};
  return {
    scores, issues, verdict: strOf(r.verdict), bottomLine: strOf(r.bottomLine),
    policyFlags: (Array.isArray(r.policyFlags) ? r.policyFlags : []).filter(f => f && strOf(f.rule)).map(f => ({ rule: strOf(f.rule), why: strOf(f.why), severity: ['high', 'medium', 'low'].includes(f.severity) ? f.severity : 'medium' })),
    rewrites: { primary: strArr(rw.primary, 3), headline: strArr(rw.headline, 3), headlines: strArr(rw.headlines, 15), descriptions: strArr(rw.descriptions, 4) },
  };
}
function normVisual(r) {
  if (!r || typeof r !== 'object') return null;
  const one = (v, i) => ({
    name: strOf(v.name) || `Direction ${i + 1}`, concept: strOf(v.concept), scene: strOf(v.scene), layout: strOf(v.layout),
    storyboard: (Array.isArray(v.storyboard) ? v.storyboard : []).filter(x => x && (x.shot || x.visual)).map(x => ({ time: strOf(x.time), shot: strOf(x.shot || x.visual), onScreenText: strOf(x.onScreenText), voiceover: strOf(x.voiceover) })).slice(0, 8),
  });
  const list = (Array.isArray(r.variations) && r.variations.length ? r.variations : [r]).filter(v => v && typeof v === 'object').map(one).filter(v => v.scene.length > 20).slice(0, 5);
  return list.length ? { variations: list, tips: strArr(r.tips, 4) } : null;
}

// Shared runner: one useAnalysis per mode, plus validation, retry and a
// readable "came back incomplete" state instead of a blank screen.
function useAdRun(persistKey, normalise) {
  const a = window.useAnalysis('ads', { persistKey });
  const last = React.useRef(null);
  const data = a.state === 'done' && a.report ? normalise(a.report) : null;
  const incomplete = a.state === 'done' && !!a.report && !data;
  function go(args) { last.current = args; a.run(args); }
  function retry() { if (last.current) a.run(last.current); }
  return { ...a, data, incomplete, go, retry, canRetry: !!last.current };
}
// Each step reports its state to the step bar (⏳ running, ✓ results, ! failed).
function useReportStatus(onStatus, R) {
  const st = R.state === 'loading' ? 'loading' : (R.state === 'error' || R.incomplete) ? 'error' : R.data ? 'done' : 'idle';
  React.useEffect(() => { if (onStatus) onStatus(st); }, [st]); // eslint-disable-line
}

// ── Shared UI ───────────────────────────────────────────────────────────────
const btn = (extra) => ({ height: 32, fontSize: 12, ...(extra || {}) });

// Compact copy button (CopyBlock re-renders the whole text, which doubles every line).
function CopyBtn({ text, wide }) {
  const [done, setDone] = React.useState(false);
  return (
    <button className="ci-copybtn" style={wide ? btn() : btn({ height: 28, minWidth: 62 })}
      onClick={() => { copy(text); setDone(true); setTimeout(() => setDone(false), 1200); }}>
      {done ? '✓ Copied' : '⧉ Copy'}
    </button>
  );
}

function CharLine({ text, limit, label, onUse }) {
  const n = String(text || '').length;
  const over = limit && n > limit;
  return (
    <div style={{ display: 'flex', alignItems: 'flex-start', gap: 8, justifyContent: 'space-between' }}>
      <div style={{ fontSize: 13.5, lineHeight: 1.5, color: over ? '#F06A7E' : 'var(--text-1)', wordBreak: 'break-word', flex: 1, whiteSpace: 'pre-wrap' }}>
        {label ? <span style={{ color: 'var(--text-4)', fontFamily: 'var(--font-mono)', fontSize: 10.5, marginRight: 8 }}>{label}</span> : null}
        {text}
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexShrink: 0, flexWrap: 'wrap', justifyContent: 'flex-end' }}>
        {limit ? <span className={'ci-counter ' + (over ? 'over' : 'ok')} style={{ fontSize: 10.5 }}>{n}/{limit}</span> : <span className="ci-counter ok" style={{ fontSize: 10.5 }}>{n}</span>}
        {onUse && <button className="ci-copybtn" style={btn({ height: 28 })} onClick={onUse}>Use this</button>}
        <CopyBtn text={text} />
      </div>
    </div>
  );
}
function LintList({ items }) {
  if (!items || !items.length) return null;
  return <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>{items.map((it, i) => <TIs key={i} level={LEVEL_TO_TL[it.level] || 'yellow'}>{it.rule}: {it.fix}</TIs>)}</div>;
}
function Section({ title, children, right }) {
  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, marginBottom: 8 }}>
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10.5, color: 'var(--text-4)', letterSpacing: '0.06em', textTransform: 'uppercase' }}>{title}</div>
        {right}
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>{children}</div>
    </div>
  );
}
function RunError({ err, onOpenKey, onRetry, incomplete }) {
  if (!err && !incomplete) return null;
  return (
    <div style={{ marginTop: 14, display: 'flex', flexDirection: 'column', gap: 8 }}>
      {err ? <window.ErrorCard msg={err} onOpenKey={onOpenKey} />
        : <TIs level="yellow">The AI reply came back incomplete or in the wrong shape, so nothing was shown. Try again; it usually works on the second run.</TIs>}
      {onRetry && <button className="ci-copybtn" style={btn({ alignSelf: 'flex-start', height: 34 })} onClick={onRetry}>↻ Try again</button>}
    </div>
  );
}

function CategoryPicker({ value, onChange, detected, detecting, onDetect }) {
  const resolved = value === 'auto' ? (detected ? detected.id : null) : value;
  const cat = resolved ? catById(resolved) : null;
  return (
    <div>
      <label className="ci-label">Category (sets the policy rules for every prompt)</label>
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
        <select className="ci-input" style={{ flex: '1 1 220px' }} value={value} onChange={e => onChange(e.target.value)}>
          <option value="auto">Auto-detect from my brief</option>
          {AD_CATEGORIES.map(c => <option key={c.id} value={c.id}>{c.label}{c.regulated ? '  (regulated)' : ''}</option>)}
        </select>
        <button className="ci-copybtn" style={{ height: 36 }} onClick={onDetect} disabled={detecting}>{detecting ? 'Detecting…' : 'Detect with AI'}</button>
      </div>
      {value === 'auto' && detected && (
        <div style={{ fontSize: 12, color: 'var(--text-3)', marginTop: 7, lineHeight: 1.5 }}>
          Detected: <b style={{ color: 'var(--text-1)' }}>{catById(detected.id).label}</b> ({Math.round(detected.confidence * 100)}%, {detected.source === 'ai' ? 'AI' : 'instant'}). {detected.reason}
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
async function detectCategoryAI(text) {
  const list = AD_CATEGORIES.map(c => `${c.id} = ${c.label}`).join('\n');
  const { text: out } = await window.callClaude({
    system: `Classify an advertising brief into exactly one category id from this list:\n${list}\nReply with ONLY JSON: {"id":"<id from the list>","confidence":0-1,"reason":"<=15 words"}`,
    userText: `BRIEF:\n${text}`, maxTokens: 160, temperature: 0,
  });
  const j = parseJSONLoose(out) || {};
  const id = AD_CATEGORIES.some(c => c.id === j.id) ? j.id : 'other';
  return { id, confidence: Math.max(0, Math.min(1, Number(j.confidence) || 0.5)), reason: strOf(j.reason), source: 'ai' };
}

function BriefCard({ brief, setBrief, platform, setPlatform, platOptions, catPick, setCatPick, detected, detecting, onDetect, detectErr, compact }) {
  const [open, setOpen] = React.useState(!compact);
  const set = (k) => (e) => setBrief({ ...brief, [k]: e && e.target ? e.target.value : e });
  const filled = ['offer', 'proof', 'url', 'avoid'].filter(k => (brief[k] || '').trim()).length;
  return (
    <TB>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
          <TCG label="Platform" options={platOptions} value={platform} onChange={setPlatform} />
          <div style={{ display: 'flex', gap: 6 }}>
            <button className="ci-copybtn" style={btn()} onClick={() => setBrief({ ...BRIEF_EXAMPLE })}>Load example</button>
            <button className="ci-copybtn" style={btn()} onClick={() => setBrief({ ...BRIEF_EMPTY })}>Clear</button>
          </div>
        </div>
        <div>
          <label className="ci-label">What are you advertising? (product + what makes it different)</label>
          <textarea className="ci-textarea" style={{ minHeight: 64 }} value={brief.product} onChange={set('product')}
            placeholder="e.g. Cold-brew coffee subscription, roasted weekly, ships in 48 hours." />
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 14 }}>
          <div><label className="ci-label">Brand name</label><input className="ci-input" value={brief.brand} onChange={set('brand')} placeholder="Shown in previews and exports" /></div>
          <div><label className="ci-label">Audience</label><input className="ci-input" value={brief.audience} onChange={set('audience')} placeholder="Who buys this?" /></div>
        </div>
        <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap' }}>
          <TCG label="Audience" options={['Cold', 'Warm', 'Hot']} value={brief.temp} onChange={set('temp')} />
          <TCG label="Goal" options={['Conversions', 'Leads', 'Traffic', 'Awareness', 'App installs']} value={brief.goal} onChange={set('goal')} />
        </div>
        <div style={{ fontSize: 11.5, color: 'var(--text-4)', marginTop: -6, lineHeight: 1.5 }}>
          {brief.temp}: {TEMPS[brief.temp]}.
        </div>
        <button className="ci-copybtn" style={btn({ alignSelf: 'flex-start' })} onClick={() => setOpen(o => !o)}>
          {open ? '− Hide' : '+ Add'} offer, proof, landing page & banned words {filled ? `(${filled}/4 filled)` : '(better, safer results)'}
        </button>
        {open && (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 14 }}>
            <div><label className="ci-label">Offer: price, discount, guarantee</label><input className="ci-input" value={brief.offer} onChange={set('offer')} placeholder="$90 · free 30-day returns" /></div>
            <div><label className="ci-label">Proof you can back up (the AI uses only this)</label><input className="ci-input" value={brief.proof} onChange={set('proof')} placeholder="4.7★ from 1,900 reviews · featured in…" /></div>
            <div><label className="ci-label">Landing page URL</label><input className="ci-input" value={brief.url} onChange={set('url')} placeholder="https://…" /></div>
            <div><label className="ci-label">Never say (words or claims)</label><input className="ci-input" value={brief.avoid} onChange={set('avoid')} placeholder="cheap, guaranteed results…" /></div>
          </div>
        )}
        <CategoryPicker value={catPick} onChange={setCatPick} detected={detected} detecting={detecting} onDetect={onDetect} />
        {detectErr && <div style={{ fontSize: 12, color: '#F06A7E' }}>{detectErr}</div>}
      </div>
    </TB>
  );
}

// ── Compliance card ─────────────────────────────────────────────────────────
function ComplianceCard({ brief, setField, catId }) {
  const cat = catById(catId);
  const market = brief.market || 'India';
  const [open, setOpen] = React.useState(false);
  React.useEffect(() => { if (cat.regulated) setOpen(true); }, [catId]); // eslint-disable-line
  const suggestions = DISCLAIMERS[catId] || [];
  const notes = COMPLIANCE_NOTES[catId] || [];
  const blockedRule = (COMPLIANCE_RULES[catId] || []).find(r => r.re.source === '.' && (!r.market || r.market === market));
  const disc = String(brief.disclaimer || '');
  const status = blockedRule ? { t: 'Blocked in this market', c: '#F06A7E' } : cat.regulated && !disc.trim() ? { t: 'Regulated: add a disclaimer', c: '#E8B34A' } : disc.trim() ? { t: 'Disclaimer set', c: '#5BD49B' } : { t: 'Optional for this category', c: 'var(--text-4)' };
  return (
    <div style={{ marginTop: 12, padding: 14, borderRadius: 14, border: '1px solid var(--stroke-1)', background: 'var(--surface-1)' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
        <div>
          <div style={{ fontSize: 14, fontWeight: 650 }}>Compliance & disclaimer · {market}</div>
          <div style={{ fontSize: 12, marginTop: 2, color: status.c }}>{status.t}. {catById(catId).label}.</div>
        </div>
        <button className="ci-copybtn" style={btn()} onClick={() => setOpen(o => !o)}>{open ? '− Hide' : '+ Open'}</button>
      </div>
      {open && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14, marginTop: 14 }}>
          <TCG label="Market" options={MARKETS} value={market} onChange={(v) => setField('market', v)} />
          {blockedRule && <TIs level="red"><b>{blockedRule.rule}.</b> {blockedRule.fix} Generating is switched off for this category and market.</TIs>}
          {notes.length > 0 && <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>{notes.map((n, i) => <TIs key={i} level="yellow">{n}</TIs>)}</div>}
          {suggestions.length > 0 && (
            <div>
              <label className="ci-label">Suggested wording (click to use, then edit)</label>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {suggestions.map((d, i) => (
                  <div key={i} style={{ padding: '9px 11px', borderRadius: 10, background: 'var(--inset)', fontSize: 12.5, lineHeight: 1.5 }}>
                    <div>{d.text}</div>
                    <div style={{ color: 'var(--text-4)', fontSize: 11.5, marginTop: 3 }}>{d.note}</div>
                    <button className="ci-copybtn" style={btn({ height: 26, marginTop: 6 })} onClick={() => setField('disclaimer', d.text)}>Use this</button>
                  </div>
                ))}
              </div>
            </div>
          )}
          <div>
            <label className="ci-label">Your disclaimer / small print (written by you or edited from a suggestion)</label>
            <textarea className="ci-textarea" style={{ minHeight: 64 }} value={disc} onChange={e => setField('disclaimer', e.target.value)} placeholder="Leave empty if none is needed. Fill any [brackets] before use." />
            <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap', marginTop: 8, fontSize: 12.5 }}>
              <label style={{ display: 'flex', gap: 6, alignItems: 'center', cursor: 'pointer' }}><input type="checkbox" checked={brief.discOnText !== false} onChange={e => setField('discOnText', e.target.checked)} /> Add to the end of each Meta primary text</label>
              <label style={{ display: 'flex', gap: 6, alignItems: 'center', cursor: 'pointer' }}><input type="checkbox" checked={brief.discOnImage !== false} onChange={e => setField('discOnImage', e.target.checked)} /> Add as small print on image prompts</label>
            </div>
            {disc.trim() && <div style={{ fontSize: 11.5, color: 'var(--text-4)', marginTop: 6, lineHeight: 1.5 }}>{disc.trim().length} characters. Google descriptions allow {AD_SPEC.google.description}, so the full text usually belongs on the landing page; keep a short form such as "T&C apply" in the ad.</div>}
          </div>
          <details>
            <summary style={{ cursor: 'pointer', fontSize: 12.5, color: 'var(--text-3)' }}>Rules that apply to every category</summary>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6, marginTop: 8 }}>{GENERAL_COMPLIANCE.map((n, i) => <div key={i} style={{ fontSize: 12.5, color: 'var(--text-2)', lineHeight: 1.5 }}>• {n}</div>)}</div>
          </details>
          <div style={{ fontSize: 11.5, color: 'var(--text-4)', lineHeight: 1.5 }}>A drafting aid, not legal advice. Suggested wording is a starting point: confirm it with your compliance team or lawyer, because rules differ by country, product and platform and change often.</div>
        </div>
      )}
    </div>
  );
}

// ── Previews (deterministic) ────────────────────────────────────────────────
function MetaPreview({ brand, primary, headline, description, cta, url, ratio }) {
  const [more, setMore] = React.useState(false);
  const p = String(primary || '');
  const cut = p.length > AD_SPEC.meta.primary && !more;
  const ar = ratio || '4 / 5';
  return (
    <div style={{ maxWidth: 360, width: '100%', borderRadius: 14, overflow: 'hidden', background: '#fff', color: '#050505', fontFamily: 'system-ui, -apple-system, Segoe UI, Roboto, sans-serif', border: '1px solid rgba(0,0,0,0.1)' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '10px 12px' }}>
        <div style={{ width: 32, height: 32, borderRadius: '50%', background: 'linear-gradient(135deg,#7b61ff,#22c1c3)' }} />
        <div><div style={{ fontSize: 13.5, fontWeight: 600 }}>{brand || 'Your brand'}</div><div style={{ fontSize: 11.5, color: '#65676b' }}>Sponsored</div></div>
      </div>
      <div style={{ padding: '0 12px 10px', fontSize: 14, lineHeight: 1.4, whiteSpace: 'pre-wrap', wordBreak: 'break-word' }}>
        {cut ? p.slice(0, AD_SPEC.meta.primary).trimEnd() + '… ' : p}
        {cut && <span style={{ color: '#65676b', fontWeight: 600, cursor: 'pointer' }} onClick={() => setMore(true)}>See more</span>}
      </div>
      <div style={{ aspectRatio: ar, background: 'linear-gradient(135deg,#e8e6f5,#cfd8e8)', display: 'grid', placeItems: 'center', color: '#65676b', fontSize: 12 }}>Your image · {ar.replace(/ /g, '')}</div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 12px', background: '#f0f2f5' }}>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontSize: 11, color: '#65676b', textTransform: 'uppercase', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{domainOf(url) || 'yourwebsite.com'}</div>
          <div style={{ fontSize: 14, fontWeight: 600, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{headline || 'Your headline'}</div>
          {description ? <div style={{ fontSize: 12.5, color: '#65676b', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{description}</div> : null}
        </div>
        <div style={{ flexShrink: 0, padding: '7px 12px', borderRadius: 6, background: '#e4e6eb', fontSize: 13, fontWeight: 600 }}>{cta || 'Learn more'}</div>
      </div>
    </div>
  );
}
function SerpPreview({ brand, url, paths, headlines, descriptions, sitelinks }) {
  const [seed, setSeed] = React.useState(0);
  const hs = headlines.filter(Boolean), ds = descriptions.filter(Boolean);
  // Show a different valid combination each shuffle, like Google's rotation.
  const pick = (arr, n) => { if (arr.length <= n) return arr; const out = []; for (let i = 0; i < n; i++) out.push(arr[(seed * n + i) % arr.length]); return Array.from(new Set(out)); };
  const H = pick(hs, 3), D = pick(ds, 2);
  const dom = domainOf(url) || 'yourwebsite.com';
  return (
    <div style={{ maxWidth: 600, width: '100%', borderRadius: 14, padding: 14, background: '#fff', color: '#202124', fontFamily: 'Arial, sans-serif', border: '1px solid rgba(0,0,0,0.1)' }}>
      <div style={{ fontSize: 12, fontWeight: 700, marginBottom: 6 }}>Sponsored</div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <div style={{ width: 26, height: 26, borderRadius: '50%', background: '#f1f3f4', display: 'grid', placeItems: 'center', fontSize: 12 }}>{(brand || dom || 'A')[0].toUpperCase()}</div>
        <div style={{ minWidth: 0 }}>
          <div style={{ fontSize: 14 }}>{brand || dom}</div>
          <div style={{ fontSize: 12, color: '#4d5156', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{['https://' + dom, ...paths.filter(Boolean)].join(' › ')}</div>
        </div>
      </div>
      <div style={{ fontSize: 19, color: '#1a0dab', marginTop: 6, lineHeight: 1.3 }}>{H.join(' | ') || 'Your headline'}</div>
      <div style={{ fontSize: 14, color: '#4d5156', marginTop: 4, lineHeight: 1.45 }}>{D.join(' ')}</div>
      {sitelinks && sitelinks.length > 0 && (
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px 16px', marginTop: 8 }}>
          {sitelinks.slice(0, 4).map((s, i) => <span key={i} style={{ fontSize: 14, color: '#1a0dab' }}>{s.text}</span>)}
        </div>
      )}
      {hs.length > 3 && <button onClick={() => setSeed(s => s + 1)} style={{ marginTop: 10, fontSize: 12, padding: '5px 10px', borderRadius: 6, border: '1px solid #dadce0', background: '#fff', cursor: 'pointer' }}>↻ Show another combination</button>}
    </div>
  );
}

// ── 1 · Ideas (ranked) ──────────────────────────────────────────────────────
const RISK_PENALTY = { low: 0, medium: 8, high: 20 };
function rankIdeas(ideas, platform) {
  return ideas.map(i => {
    const fit = platform === 'Meta' ? i.metaFit : platform === 'Google' ? i.googleFit : Math.round((i.metaFit + i.googleFit) / 2);
    const pen = RISK_PENALTY[i.policyRisk] ?? RISK_PENALTY.medium;
    const bestOn = i.metaFit === i.googleFit ? 'Either' : i.metaFit > i.googleFit ? 'Meta' : 'Google';
    return { ...i, fit, pen, score: clamp(fit - pen), bestOn };
  }).sort((a, b) => b.score - a.score);
}
function IdeasMode({ mood, platform, catId, brief, onOpenKey, onUseIdea, onStatus, blocked }) {
  const m = TM[mood];
  const R = useAdRun('ci_ads_ideas_v2', normIdeas);
  useReportStatus(onStatus, R);
  const s = sys(catId, ideasTask(platform));
  const userText = `Platform: ${platform === 'Both' ? 'Meta and Google' : platform}\nCategory: ${catById(catId).label}\n\n${briefText(brief)}\n\nGenerate the 6 concepts.`;
  const ranked = R.data ? rankIdeas(R.data.ideas, platform) : [];
  return (
    <div>
      <window.AnalyzeButton mood={mood} onClick={() => briefReady(brief) && !blocked && R.go({ userText, maxTokens: 2200, system: s, tool: IDEAS_TOOL })} loading={R.state === 'loading'}
        estIn={window.estTokens(s, userText)} estOut={2200} label="Generate ranked ideas" disabled={!briefReady(brief) || !!blocked} disabledHint={blocked || "Describe what you're advertising first (a sentence is enough)."} />
      {R.state === 'loading' && <div style={{ marginTop: 14 }}><TLR rows={4} /></div>}
      <RunError err={R.state === 'error' ? R.err : ''} incomplete={R.incomplete} onOpenKey={onOpenKey} onRetry={R.canRetry ? R.retry : null} />
      {R.data && (
        <div style={{ marginTop: 16, display: 'flex', flexDirection: 'column', gap: 12 }}>
          <window.UsageBadge usage={R.usage} />
          {R.data.note && <div style={{ fontSize: 13, color: 'var(--text-3)', lineHeight: 1.5 }}>{R.data.note}</div>}
          <div style={{ fontSize: 12, color: 'var(--text-4)', lineHeight: 1.5 }}>
            Score = {platform === 'Both' ? 'average of Meta and Google fit' : platform + ' fit'} minus policy risk (medium −{RISK_PENALTY.medium}, high −{RISK_PENALTY.high}). Fit is the model's estimate: launch the top 3 to 6 together and let spend decide.
          </div>
          {ranked.map((idea, i) => (
            <div key={i} style={{ padding: 16, borderRadius: 14, background: 'var(--surface-1)', border: i === 0 ? `1px solid ${m.accentGlow}` : '1px solid var(--stroke-1)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', gap: 10, alignItems: 'flex-start' }}>
                <div style={{ minWidth: 0 }}>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10.5, color: 'var(--text-4)' }}>#{i + 1} · {idea.angle}{idea.persona ? ' · ' + idea.persona : ''}</div>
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
                <span className={'ci-counter ' + (idea.policyRisk === 'high' ? 'over' : 'ok')}>Policy risk: {idea.policyRisk}</span>
                {platform === 'Both' && <span className="ci-counter ok">Best on {idea.bestOn}</span>}
              </div>
              {idea.formats.length > 0 && <div style={{ marginTop: 8, fontSize: 12.5, color: 'var(--text-3)' }}><b style={{ color: 'var(--text-2)' }}>Make it as:</b> {idea.formats.join(' · ')}</div>}
              <div style={{ marginTop: 8, fontSize: 13, lineHeight: 1.55, color: 'var(--text-2)' }}><b>Why it works:</b> {idea.whyItWorks}</div>
              {idea.watchOut && <div style={{ marginTop: 6, fontSize: 13, lineHeight: 1.55, color: 'var(--text-3)' }}><b>Watch out:</b> {idea.watchOut}</div>}
              <div style={{ display: 'flex', gap: 8, marginTop: 12, flexWrap: 'wrap' }}>
                <button className="ci-copybtn" style={btn()} onClick={() => onUseIdea(idea, 'write')}>Write this ad →</button>
                <button className="ci-copybtn" style={btn()} onClick={() => onUseIdea(idea, 'visual')}>Make the visual / video →</button>
                <button className="ci-copybtn" style={btn()} onClick={() => copy(`${idea.name}\n${idea.hook}\n${idea.formats.join(', ')}`)}>⧉ Copy</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ── 2 · Write ads ───────────────────────────────────────────────────────────
function googleEditorCsv(g, brief, over) {
  const camp = (brief.brand || 'Campaign') + ' - Search', group = slug(brief.product).replace(/_/g, ' ') || 'Ad group 1';
  const H = g.headlines.map((h, i) => over['gh' + i] ?? h), D = g.descriptions.map((d, i) => over['gd' + i] ?? d);
  const head = ['Campaign', 'Ad group', 'Ad type', ...Array.from({ length: 15 }, (_, i) => `Headline ${i + 1}`), ...Array.from({ length: 4 }, (_, i) => `Description ${i + 1}`), 'Path 1', 'Path 2', 'Final URL'];
  const row = [camp, group, 'Responsive search ad', ...Array.from({ length: 15 }, (_, i) => H[i] || ''), ...Array.from({ length: 4 }, (_, i) => D[i] || ''), g.paths[0] || '', g.paths[1] || '', brief.url || ''];
  const ads = [head, row].map(r => r.map(csvCell).join(',')).join('\n');
  const kwHead = ['Campaign', 'Ad group', 'Keyword', 'Criterion Type'];
  const cap = (s) => s[0].toUpperCase() + s.slice(1);
  const kwRows = [...g.keywords.map(k => [camp, group, k.text, cap(k.match)]), ...g.negatives.map(n => [camp, group, n, 'Negative phrase'])];
  const kws = [kwHead, ...kwRows].map(r => r.map(csvCell).join(',')).join('\n');
  return { ads, kws, camp };
}
function metaCopyAll(meta, over, brief, wd) {
  const P = meta.primaryTexts.map((p, i) => (wd || ((x) => x))(over['mp' + i] ?? p.text)), H = meta.headlines.map((h, i) => over['mh' + i] ?? h), D = meta.descriptions.map((d, i) => over['md' + i] ?? d);
  return [`META AD SET · ${brief.brand || ''}`.trim(), '', 'PRIMARY TEXT', ...P.map((t, i) => `${i + 1}. ${t}`), '', 'HEADLINES', ...H.map((t, i) => `${i + 1}. ${t}`), '', 'DESCRIPTIONS', ...D.map((t, i) => `${i + 1}. ${t}`), '', `CTA: ${meta.cta}`, brief.url ? `URL: ${brief.url}` : ''].join('\n');
}
function WriteMode({ mood, platform, catId, brief, onOpenKey, idea, clearIdea, onCheck, onVisual, onStatus, blocked }) {
  const R = useAdRun('ci_ads_write_v2', normWrite);
  useReportStatus(onStatus, R);
  const [over, setOver] = React.useState({});
  const [tone, setTone] = React.useState('Direct');
  const [shortening, setShortening] = React.useState(false);
  const [shortMsg, setShortMsg] = React.useState('');
  React.useEffect(() => { setOver({}); setShortMsg(''); }, [R.report]);
  const s = sys(catId, writeTask(platform, tone, idea));
  const userText = `Platform: ${platform === 'Both' ? 'Meta and Google' : platform}\nCategory: ${catById(catId).label}\n\n${briefText(brief)}\n\nWrite the full ad set.`;
  const d = R.data, meta = d && d.meta, gg = d && d.google;
  const G = AD_SPEC.google;
  const dTxt = String(brief.disclaimer || '').trim();
  const withDisc = (t) => (dTxt && brief.discOnText !== false && !t.includes(dTxt)) ? `${t}\n\n${dTxt}` : t;

  // Flatten every limited string so limits, shortening and exports share one list.
  const items = [];
  if (meta) {
    meta.primaryTexts.forEach((p, i) => items.push({ key: 'mp' + i, text: withDisc(p.text), limit: null, label: p.angle ? `Primary · ${p.angle}` : `Primary ${i + 1}` }));
    meta.headlines.forEach((t, i) => items.push({ key: 'mh' + i, text: t, limit: AD_SPEC.meta.headline, label: `Headline ${i + 1}` }));
    meta.descriptions.forEach((t, i) => items.push({ key: 'md' + i, text: t, limit: AD_SPEC.meta.description, label: `Description ${i + 1}` }));
  }
  if (gg) {
    gg.headlines.forEach((t, i) => items.push({ key: 'gh' + i, text: t, limit: G.headline, label: `H${i + 1}` }));
    gg.descriptions.forEach((t, i) => items.push({ key: 'gd' + i, text: t, limit: G.description, label: `D${i + 1}` }));
    gg.paths.forEach((t, i) => items.push({ key: 'gp' + i, text: t, limit: G.path, label: `Path ${i + 1}` }));
    gg.callouts.forEach((t, i) => items.push({ key: 'gc' + i, text: t, limit: G.callout, label: `Callout ${i + 1}` }));
    gg.sitelinks.forEach((sl, i) => {
      items.push({ key: 'gs' + i + 't', text: sl.text, limit: G.sitelinkText, label: `Sitelink ${i + 1}` });
      if (sl.desc1) items.push({ key: 'gs' + i + 'a', text: sl.desc1, limit: G.sitelinkDesc, label: `Sitelink ${i + 1} line 1` });
      if (sl.desc2) items.push({ key: 'gs' + i + 'b', text: sl.desc2, limit: G.sitelinkDesc, label: `Sitelink ${i + 1} line 2` });
    });
  }
  const shown = items.map(it => ({ ...it, text: over[it.key] ?? it.text }));
  const byPrefix = (p) => shown.filter(i => i.key.startsWith(p));
  const overItems = shown.filter(it => it.limit && it.text.length > it.limit);
  const riskItems = shown.flatMap(it => adLintField(it.text, null).filter(x => x.level === 'red').map(x => ({ ...x, rule: `${it.label}: ${x.rule}` })));
  const cov = gg ? adRsaCoverage(byPrefix('gh').map(i => i.text), byPrefix('gd').map(i => i.text)) : null;
  const compItems = d ? complianceCheck(catId, brief.market || 'India', shown.map(i => i.text), dTxt) : [];
  const craftItems = d ? [
    ...(meta ? craftLint('Meta', { primary: (byPrefix('mp')[0] || {}).text, headline: (byPrefix('mh')[0] || {}).text, temp: brief.temp, brand: brief.brand }) : []),
    ...(gg ? craftLint('Google', { heads: byPrefix('gh').map(i => i.text), descs: byPrefix('gd').map(i => i.text), keys: (gg.keywords || []).map(k => k.text).join(',') }) : []),
  ] : [];

  async function shortenOver() {
    if (!overItems.length || shortening) return;
    setShortening(true); setShortMsg('');
    try {
      const payload = overItems.map(it => ({ key: it.key, max: it.limit, text: it.text }));
      const { text } = await window.callClaude({
        system: 'Shorten each ad string so it fits its "max" character limit (count every character, including spaces). Keep the meaning, the language and any proof. Return ONLY JSON: {"items":[{"key":"...","text":"..."}]} with the same keys.',
        userText: JSON.stringify(payload), maxTokens: 900, temperature: 0.3,
      });
      const j = parseJSONLoose(text) || {};
      const next = { ...over }; let fixed = 0;
      (j.items || []).forEach(x => { const src = overItems.find(o => o.key === x.key); if (src && typeof x.text === 'string' && x.text.trim() && x.text.trim().length <= src.limit) { next[x.key] = x.text.trim(); fixed++; } });
      setOver(next);
      setShortMsg(fixed === overItems.length ? '' : `${overItems.length - fixed} still over. Edit them by hand or run it again.`);
    } catch (e) { setShortMsg(String(e?.message) === 'NO_KEY' ? 'Add your API key to shorten automatically.' : 'Shortening failed. Try again.'); }
    finally { setShortening(false); }
  }
  function exportGoogle() {
    const { ads, kws, camp } = googleEditorCsv(gg, brief, over);
    downloadText(slug(camp) + '_rsa.csv', ads, 'text/csv;charset=utf-8');
    if (gg.keywords.length || gg.negatives.length) setTimeout(() => downloadText(slug(camp) + '_keywords.csv', kws, 'text/csv;charset=utf-8'), 400);
  }

  return (
    <div>
      <div style={{ marginBottom: 12 }}><TCG label="Tone" options={['Direct', 'Premium', 'Playful', 'Urgent', 'Educational', 'Founder voice']} value={tone} onChange={setTone} /></div>
      {idea && (
        <div style={{ marginBottom: 10, fontSize: 12.5, color: 'var(--text-3)', display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
          Building from concept: <b style={{ color: 'var(--text-1)' }}>{idea.name}</b>
          <button className="ci-copybtn" style={btn({ height: 26 })} onClick={clearIdea}>✕ Remove</button>
        </div>
      )}
      <window.AnalyzeButton mood={mood} onClick={() => briefReady(brief) && !blocked && R.go({ userText, maxTokens: 4000, system: s, tool: writeTool(platform) })} loading={R.state === 'loading'}
        estIn={window.estTokens(s, userText)} estOut={3600} label="Write the ad set" disabled={!briefReady(brief) || !!blocked} disabledHint={blocked || "Describe what you're advertising first (a sentence is enough)."} />
      {R.state === 'loading' && <div style={{ marginTop: 14 }}><TLR rows={5} /></div>}
      <RunError err={R.state === 'error' ? R.err : ''} incomplete={R.incomplete} onOpenKey={onOpenKey} onRetry={R.canRetry ? R.retry : null} />

      {d && (
        <div style={{ marginTop: 16, display: 'flex', flexDirection: 'column', gap: 14 }}>
          <window.UsageBadge usage={R.usage} />
          {d.notes && <div style={{ fontSize: 13, color: 'var(--text-3)', lineHeight: 1.5 }}>{d.notes}</div>}

          {(overItems.length > 0 || riskItems.length > 0 || compItems.length > 0 || craftItems.length > 0 || (cov && cov.issues.length > 0)) && (
            <TB title="Before you launch" mood={mood}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {overItems.length > 0 && (
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
                    <TIs level="red">{overItems.length} line{overItems.length > 1 ? 's are' : ' is'} over the character limit.</TIs>
                    <button className="ci-copybtn" style={btn()} onClick={shortenOver} disabled={shortening}>{shortening ? 'Shortening…' : 'Fix the over-limit lines'}</button>
                  </div>
                )}
                {shortMsg && <div style={{ fontSize: 12, color: '#F06A7E' }}>{shortMsg}</div>}
                <LintList items={compItems} />
                <LintList items={riskItems} />
                {cov && <LintList items={cov.issues} />}
                <LintList items={craftItems} />
              </div>
            </TB>
          )}

          {meta && (
            <TB title="Meta" mood={mood}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                  <button className="ci-copybtn" style={btn()} onClick={() => copy(metaCopyAll(meta, over, brief, withDisc))}>⧉ Copy all Meta copy</button>
                  <button className="ci-copybtn" style={btn()} onClick={() => onCheck({ primary: byPrefix('mp')[0]?.text || '', headline: byPrefix('mh')[0]?.text || '', desc: byPrefix('md')[0]?.text || '', cta: meta.cta })}>Check this ad →</button>
                  <button className="ci-copybtn" style={btn()} onClick={() => onVisual({ headline: byPrefix('mh')[0]?.text || '', sub: byPrefix('md')[0]?.text || '', cta: meta.cta || '', badge: '' }, [`Hook: ${(meta.primaryTexts[0] || {}).text || ''}`, meta.video && meta.video.hook ? `Video hook: ${meta.video.hook.visual}` : ''].filter(Boolean).join('\n'))}>Make visuals for this ad →</button>
                </div>
                <MetaPreview brand={brief.brand} primary={byPrefix('mp')[0]?.text} headline={byPrefix('mh')[0]?.text} description={byPrefix('md')[0]?.text} cta={meta.cta} url={brief.url} />
                <Section title="Primary text (paste each as a text option in Ads Manager)">{byPrefix('mp').map(it => <CharLine key={it.key} text={it.text} label={it.label} />)}</Section>
                <Section title={`Headlines (≤${AD_SPEC.meta.headline})`}>{byPrefix('mh').map(it => <CharLine key={it.key} text={it.text} limit={it.limit} label={it.label} />)}</Section>
                {byPrefix('md').length > 0 && <Section title={`Descriptions (≤${AD_SPEC.meta.description})`}>{byPrefix('md').map(it => <CharLine key={it.key} text={it.text} limit={it.limit} label={it.label} />)}</Section>}
                <div style={{ fontSize: 12.5, color: 'var(--text-3)' }}>CTA button: <b style={{ color: 'var(--text-1)' }}>{meta.cta}</b></div>
                {meta.video && (meta.video.hook || meta.video.beats.length > 0) && (
                  <Section title={`9:16 video script${meta.video.length ? ' · ' + meta.video.length : ''} (Reels, Stories, Shorts)`}
                    right={<button className="ci-copybtn" style={btn({ height: 26 })} onClick={() => copy([meta.video.hook && { ...meta.video.hook, time: '0-3s' }, ...meta.video.beats, meta.video.cta && { ...meta.video.cta, time: 'End' }].filter(Boolean).map(b => `[${b.time || ''}] ${b.visual}\n  On screen: ${b.onScreenText}\n  VO: ${b.voiceover}`).join('\n\n'))}>⧉ Copy script</button>}>
                    {[meta.video.hook && { ...meta.video.hook, time: '0-3s · HOOK' }, ...meta.video.beats, meta.video.cta && { ...meta.video.cta, time: 'END · CTA' }].filter(Boolean).map((b, i) => (
                      <div key={i} style={{ padding: 10, borderRadius: 10, background: 'var(--inset)', fontSize: 13, lineHeight: 1.5 }}>
                        <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10.5, color: 'var(--text-4)' }}>{b.time}</div>
                        <div>{b.visual}</div>
                        {b.onScreenText && <div style={{ color: 'var(--text-2)' }}><b>On screen:</b> {b.onScreenText}</div>}
                        {b.voiceover && <div style={{ color: 'var(--text-3)' }}><b>VO:</b> {b.voiceover}</div>}
                      </div>
                    ))}
                  </Section>
                )}
              </div>
            </TB>
          )}

          {gg && (
            <TB title={`Google Search · ${cov.uniqH} headlines · ${cov.ds.length} descriptions`} mood={mood}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                  <button className="ci-copybtn" style={btn()} onClick={exportGoogle}>⬇ Google Ads Editor CSV</button>
                  <button className="ci-copybtn" style={btn()} onClick={() => copy(byPrefix('gh').map(i => i.text).join('\n'))}>⧉ Copy headlines</button>
                  <button className="ci-copybtn" style={btn()} onClick={() => copy(byPrefix('gd').map(i => i.text).join('\n'))}>⧉ Copy descriptions</button>
                </div>
                {dTxt && <TIs level="yellow">Your disclaimer ({dTxt.length} characters) does not fit a {G.description}-character description. Put the full text on the landing page and use a short form such as "T&C apply" in the ad.</TIs>}
                <div style={{ fontSize: 11.5, color: 'var(--text-4)', lineHeight: 1.5 }}>Import in Google Ads Editor: Account → Import → From file. The RSA file and the keywords file import separately. Review before posting.</div>
                <SerpPreview brand={brief.brand} url={brief.url} paths={byPrefix('gp').map(i => i.text)} headlines={byPrefix('gh').map(i => i.text)} descriptions={byPrefix('gd').map(i => i.text)} sitelinks={gg.sitelinks.map((sl, i) => ({ text: over['gs' + i + 't'] ?? sl.text }))} />
                <Section title={`Headlines (≤${G.headline}, any order)`}>{byPrefix('gh').map(it => <CharLine key={it.key} text={it.text} limit={it.limit} label={it.label} />)}</Section>
                <Section title={`Descriptions (≤${G.description})`}>{byPrefix('gd').map(it => <CharLine key={it.key} text={it.text} limit={it.limit} label={it.label} />)}</Section>
                {byPrefix('gp').length > 0 && <Section title={`Display paths (≤${G.path})`}>{byPrefix('gp').map(it => <CharLine key={it.key} text={it.text} limit={it.limit} label={it.label} />)}</Section>}
                {byPrefix('gs').length > 0 && <Section title="Sitelinks">{byPrefix('gs').map(it => <CharLine key={it.key} text={it.text} limit={it.limit} label={it.label} />)}</Section>}
                {byPrefix('gc').length > 0 && <Section title={`Callouts (≤${G.callout})`}>{byPrefix('gc').map(it => <CharLine key={it.key} text={it.text} limit={it.limit} label={it.label} />)}</Section>}
                {gg.keywords.length > 0 && (
                  <Section title="Keywords" right={<button className="ci-copybtn" style={btn({ height: 26 })} onClick={() => copy(gg.keywords.map(k => k.match === 'exact' ? `[${k.text}]` : k.match === 'phrase' ? `"${k.text}"` : k.text).join('\n'))}>⧉ Copy (match-type syntax)</button>}>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                      {gg.keywords.map((k, i) => <span key={i} className="ci-counter ok" style={{ fontSize: 12 }}>{k.match === 'exact' ? `[${k.text}]` : k.match === 'phrase' ? `"${k.text}"` : k.text}</span>)}
                    </div>
                  </Section>
                )}
                {gg.negatives.length > 0 && (
                  <Section title="Negative keywords (add before launch)" right={<button className="ci-copybtn" style={btn({ height: 26 })} onClick={() => copy(gg.negatives.join('\n'))}>⧉ Copy</button>}>
                    <div style={{ fontSize: 13, color: 'var(--text-2)', lineHeight: 1.6 }}>{gg.negatives.join(' · ')}</div>
                  </Section>
                )}
              </div>
            </TB>
          )}
        </div>
      )}
    </div>
  );
}

// ── 3 · Visuals & video ─────────────────────────────────────────────────────
function resizeToSpec(src, w, h) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
      try {
        const s = Math.max(w / img.width, h / img.height);
        const sw = w / s, sh = h / s;
        const c = document.createElement('canvas'); c.width = w; c.height = h;
        c.getContext('2d').drawImage(img, (img.width - sw) / 2, (img.height - sh) / 2, sw, sh, 0, 0, w, h);
        resolve(c.toDataURL('image/png'));
      } catch (e) { reject(e); }
    };
    img.onerror = () => reject(new Error('Could not read the generated image.'));
    img.src = src;
  });
}
function FormatSpecCard({ f }) {
  const rows = [['Placement', `${f.platform} · ${f.place}`], ['Type', f.kind], ['Ratio', f.ratio], ['Export size', `${f.w} × ${f.h} px`], ['Minimum', f.min], ['Max file', f.maxFile], ['Ratio tolerance', f.tolerance], ['Safe zone & rules', f.safe]];
  return (
    <div style={{ padding: 12, borderRadius: 12, background: 'var(--inset)', border: '1px solid var(--stroke-1)' }}>
      {rows.map(([k, v]) => (
        <div key={k} style={{ display: 'grid', gridTemplateColumns: '120px 1fr', gap: 10, fontSize: 12.5, lineHeight: 1.55, padding: '3px 0' }}>
          <span style={{ color: 'var(--text-4)' }}>{k}</span><span style={{ color: 'var(--text-1)' }}>{v}</span>
        </div>
      ))}
      <div style={{ fontSize: 11, color: f.conf === 'official' ? 'var(--text-3)' : '#E8B34A', marginTop: 6 }}>
        {f.conf === 'official' ? 'Source: the platform\'s own ads guide (read directly).' : 'Source: consistent across third-party guides; confirm on the platform page before a big spend.'}
      </div>
    </div>
  );
}
function PromptCard({ title, sub, prompt, specLabel, canGen, onGenerate, gen, extra }) {
  const g = gen || {};
  const [edit, setEdit] = React.useState(false);
  const [text, setText] = React.useState(null);
  React.useEffect(() => { setText(null); setEdit(false); }, [prompt]);
  const cur = text == null ? prompt : text;
  return (
    <div style={{ padding: 14, borderRadius: 14, background: 'var(--surface-1)', border: '1px solid var(--stroke-1)', display: 'flex', flexDirection: 'column', gap: 10 }}>
      <div><div style={{ fontSize: 14.5, fontWeight: 650 }}>{title}</div><div style={{ fontSize: 12, color: 'var(--text-3)', marginTop: 3, lineHeight: 1.5 }}>{sub}</div></div>
      <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10.5, color: 'var(--text-4)' }}>SPEC · {specLabel}</div>
      {edit
        ? <textarea className="ci-textarea" style={{ minHeight: 220, fontSize: 12.5, lineHeight: 1.55 }} value={cur} onChange={e => setText(e.target.value)} />
        : <div style={{ fontSize: 12.5, lineHeight: 1.55, color: 'var(--text-2)', whiteSpace: 'pre-wrap', maxHeight: 220, overflow: 'auto', padding: 10, borderRadius: 10, background: 'var(--inset)' }}>{cur}</div>}
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
        <CopyBtn text={cur} wide />
        <button className="ci-copybtn" style={btn()} onClick={() => setEdit(e => !e)}>{edit ? '✓ Done' : '✎ Edit'}</button>
        {text != null && <button className="ci-copybtn" style={btn()} onClick={() => { setText(null); setEdit(false); }}>↺ Reset</button>}
        {extra ? extra(cur) : null}
        {canGen && <button className="ci-copybtn" style={btn()} onClick={() => onGenerate(cur)} disabled={g.state === 'loading'}>{g.state === 'loading' ? '⏳ Generating…' : '⚡ Generate here'}</button>}
      </div>
      {g.state === 'error' && <div style={{ fontSize: 12, color: '#F06A7E', lineHeight: 1.5 }}>{g.err}</div>}
      {g.state === 'done' && g.url && (
        <div>
          <img src={g.url} alt={title} style={{ width: '100%', borderRadius: 10, display: 'block', objectFit: 'contain', background: '#000' }} />
          <a href={g.url} download="ad-visual.png" className="ci-copybtn" style={{ height: 30, padding: '0 12px', fontSize: 12, textDecoration: 'none', display: 'inline-flex', alignItems: 'center', marginTop: 8 }}>⬇ Download (cropped to spec)</a>
        </div>
      )}
    </div>
  );
}
// Shrink an uploaded logo to <=320px so it fits in localStorage.
function readLogo(file, cb) {
  if (!file) return;
  const r = new FileReader();
  r.onload = () => {
    const img = new Image();
    img.onload = () => {
      const k = Math.min(1, 320 / Math.max(img.width, img.height));
      const c = document.createElement('canvas'); c.width = Math.round(img.width * k); c.height = Math.round(img.height * k);
      c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
      try { cb(c.toDataURL('image/png')); } catch (e) { cb(''); }
    };
    img.onerror = () => cb('');
    img.src = r.result;
  };
  r.readAsDataURL(file);
}

function BrandKitCard({ brand, setBrand, brandName }) {
  const [open, setOpen] = React.useState(() => !!((brand.colors || []).length || brand.headingFont || brand.logo));
  const set = (k, v) => setBrand(b => ({ ...b, [k]: v }));
  const cols = brand.colors || [];
  const filled = [cols.length > 0, !!(brand.headingFont || brand.bodyFont), !!brand.logo, (brand.style || []).length > 0].filter(Boolean).length;
  const toggleStyle = (st) => set('style', (brand.style || []).includes(st) ? brand.style.filter(x => x !== st) : [...(brand.style || []), st].slice(0, 4));
  const fontPicker = (k, label) => (
    <div>
      <label className="ci-label">{label}</label>
      <input className="ci-input" list="ci-brand-fonts" value={brand[k] || ''} onChange={e => set(k, e.target.value)} placeholder="Pick or type a Google Font" />
    </div>
  );
  return (
    <div style={{ padding: 14, borderRadius: 14, border: '1px solid var(--stroke-1)', background: 'var(--surface-1)', marginBottom: 12 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
        <div>
          <div style={{ fontSize: 14, fontWeight: 650 }}>Brand kit {brandName ? `· ${brandName}` : ''}</div>
          <div style={{ fontSize: 12, color: 'var(--text-3)', marginTop: 2 }}>{filled ? `${filled}/4 set. Used in every prompt below; shared with the Thumbnail tool.` : 'Add colours, fonts and logo so every prompt comes out on-brand.'}</div>
        </div>
        <button className="ci-copybtn" style={btn()} onClick={() => setOpen(o => !o)}>{open ? '− Hide' : '+ Edit brand kit'}</button>
      </div>
      {open && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14, marginTop: 14 }}>
          <div>
            <label className="ci-label">Colours (first = primary, then secondary, accent)</label>
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', alignItems: 'flex-end' }}>
              {cols.map((c, i) => (
                <div key={i} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
                  <input type="color" value={c} aria-label={`${COLOR_ROLES[i]} colour`} onChange={e => set('colors', cols.map((x, j) => j === i ? e.target.value : x))}
                    style={{ width: 40, height: 40, border: '1px solid var(--stroke-1)', borderRadius: 9, background: 'none', cursor: 'pointer', padding: 2 }} />
                  <span style={{ fontSize: 10.5, color: 'var(--text-4)', fontFamily: 'var(--font-mono)' }}>{COLOR_ROLES[i]}</span>
                  <button className="ci-copybtn" style={btn({ height: 22, fontSize: 10.5, padding: '0 6px' })} onClick={() => set('colors', cols.filter((_, j) => j !== i))}>remove</button>
                </div>
              ))}
              {cols.length < 5 && <button className="ci-copybtn" style={btn({ height: 40 })} onClick={() => set('colors', [...cols, ['#E8396B', '#0F172A', '#FFC83D', '#2DD4BF', '#FFFFFF'][cols.length] || '#888888'])}>+ Add colour</button>}
            </div>
          </div>
          <datalist id="ci-brand-fonts">{BRAND_FONTS.map(f => <option key={f} value={f} />)}</datalist>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 14 }}>
            {fontPicker('headingFont', 'Headline font')}
            {fontPicker('bodyFont', 'Body font')}
          </div>
          {(brand.headingFont || cols.length > 0) && (
            <div style={{ padding: '12px 14px', borderRadius: 10, background: cols[1] || 'var(--inset)', border: '1px solid var(--stroke-1)' }}>
              <div style={{ fontFamily: `"${brand.headingFont || 'inherit'}", var(--font-ui)`, fontSize: 20, fontWeight: 700, color: cols[0] || 'var(--text-1)' }}>{brandName || 'Your brand'} headline</div>
              <div style={{ fontFamily: `"${brand.bodyFont || 'inherit'}", var(--font-ui)`, fontSize: 13, color: cols[1] ? '#fff' : 'var(--text-2)', marginTop: 4 }}>Body copy sample · <span style={{ background: cols[2] || 'transparent', color: '#111', padding: cols[2] ? '1px 6px' : 0, borderRadius: 4 }}>Accent CTA</span></div>
              <div style={{ fontSize: 10.5, color: cols[1] ? 'rgba(255,255,255,0.6)' : 'var(--text-4)', marginTop: 6 }}>Preview uses fonts installed on this device; the prompts name the exact Google Font.</div>
            </div>
          )}
          <div style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
            {brand.logo ? <img src={brand.logo} alt="Brand logo" style={{ height: 44, maxWidth: 140, objectFit: 'contain', background: 'repeating-conic-gradient(#8882 0 25%, transparent 0 50%) 0 0/12px 12px', borderRadius: 8, padding: 4 }} /> : null}
            <label className="ci-copybtn" style={btn({ display: 'inline-flex', alignItems: 'center', cursor: 'pointer' })}>
              {brand.logo ? 'Replace logo' : '⬆ Upload logo (PNG/SVG)'}
              <input type="file" accept="image/png,image/svg+xml,image/jpeg,image/webp" style={{ display: 'none' }} onChange={e => readLogo(e.target.files[0], (url) => set('logo', url))} />
            </label>
            {brand.logo && <button className="ci-copybtn" style={btn()} onClick={() => set('logo', '')}>Remove logo</button>}
            {brand.logo && <a className="ci-copybtn" style={btn({ display: 'inline-flex', alignItems: 'center', textDecoration: 'none' })} href={brand.logo} download="logo.png">⬇ logo.png (attach in Claude)</a>}
          </div>
          <div>
            <label className="ci-label">Brand style (up to 4)</label>
            <div className="ci-chiprow">{BRAND_STYLES.map(st => <button key={st} className={'pill' + ((brand.style || []).includes(st) ? ' active' : '')} style={{ height: 30, fontSize: 12.5 }} onClick={() => toggleStyle(st)}>{st}</button>)}</div>
          </div>
          <TCG label="Imagery" options={BRAND_IMAGERY} value={brand.imagery} onChange={(v) => set('imagery', brand.imagery === v ? '' : v)} />
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 14 }}>
            <div><label className="ci-label">Avoid (colours, motifs, words)</label><input className="ci-input" value={brand.avoid || ''} onChange={e => set('avoid', e.target.value)} placeholder="no neon, no stock handshakes…" /></div>
            <div><label className="ci-label">Other brand notes</label><input className="ci-input" value={brand.note || ''} onChange={e => set('note', e.target.value)} placeholder="rounded corners, lots of white space…" /></div>
          </div>
        </div>
      )}
    </div>
  );
}

// What to check on a generated image. AI images fail in predictable ways, so the
// checklist is deterministic and specific to this ad.
function VisualQC({ isVideo, withText, subject, nonLatin }) {
  const [done, setDone] = React.useState({});
  const items = [
    `Product matches: ${String(subject || 'the product as sold').replace(/\.$/, '')}. Right quantity (a pair is a full pair), colour, proportions and all parts.`,
    'No extra, missing, merged or melted items. Hands, fingers and faces look natural.',
    'No invented logos, badges, packaging or brand names.',
    ...(withText ? ['Every word is spelled exactly as written. Read it letter by letter.', 'Text is readable at phone size (view the image at about 400 px wide).'] : []),
    ...(nonLatin ? ['Hindi or other non-Latin text is perfect. If not, put the text on in the Claude layout or an editor.'] : []),
    isVideo ? 'The first 3 seconds show the product or outcome. Captions are added in editing.' : 'Text and product sit inside the safe zone and do not touch the edges.',
  ];
  return (
    <TB title="Quality check before you use it" mood="violet">
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {items.map((t, i) => (
          <label key={i} style={{ display: 'flex', gap: 10, alignItems: 'flex-start', fontSize: 13, lineHeight: 1.5, cursor: 'pointer' }}>
            <input type="checkbox" checked={!!done[i]} onChange={e => setDone(d => ({ ...d, [i]: e.target.checked }))} style={{ marginTop: 3 }} />
            <span style={{ color: done[i] ? 'var(--text-3)' : 'var(--text-1)' }}>{t}</span>
          </label>
        ))}
      </div>
      <div style={{ fontSize: 11.5, color: 'var(--text-4)', marginTop: 10 }}>If anything fails, edit the prompt (✎ Edit) and regenerate. Attach your real product photo to keep the product exact.</div>
    </TB>
  );
}

function VisualMode({ mood, platform, catId, brief, onOpenKey, seed, setSeed, onStatus, copy, setCopy, blocked }) {
  const startFmt = platform === 'Google' ? 'google-land' : 'meta-feed-45';
  const [fmtId, setFmtId] = React.useState(() => lsGet('ci_ads_fmt', startFmt));
  React.useEffect(() => { lsSet('ci_ads_fmt', fmtId); }, [fmtId]);
  const f = formatById(fmtId);
  const [brand, setBrand] = React.useState(loadBrandKitAds);
  React.useEffect(() => { const t = setTimeout(() => lsSet(LS_BRANDKIT, brand), 300); return () => clearTimeout(t); }, [brand]);
  const [nVar, setNVar] = React.useState(() => lsGet('ci_ads_nvar', '3'));
  React.useEffect(() => { lsSet('ci_ads_nvar', nVar); }, [nVar]);
  const [textMode, setTextMode] = React.useState(() => lsGet('ci_ads_textmode', 'auto'));
  React.useEffect(() => { lsSet('ci_ads_textmode', textMode); }, [textMode]);
  const isVideo = f.kind === 'video';
  const googleImage = f.platform === 'Google' && f.kind === 'image';
  const withText = !isVideo && (textMode === 'auto' ? !googleImage : textMode === 'text');
  const [subject, setSubject] = React.useState(() => suggestSubject(brief));
  const [subjEdited, setSubjEdited] = React.useState(false);
  React.useEffect(() => { if (!subjEdited) setSubject(suggestSubject(brief)); }, [brief.product, subjEdited]); // eslint-disable-line
  const [never, setNever] = React.useState('');
  const [photo, setPhoto] = React.useState(null);
  const R = useAdRun('ci_ads_visual_v4', normVisual);
  useReportStatus(onStatus, R);
  const [gen, setGen] = React.useState({});
  const [pick, setPick] = React.useState(0);
  React.useEffect(() => { setPick(0); setGen({}); }, [R.report]);
  const canGenGoogle = !!(window.getGoogleKey?.() || window.getProxyUrl?.());
  const canGenOpenAI = !!window.getOpenAIKey?.() && !photo;
  const specLabel = `${f.ratio} · ${f.w} × ${f.h} px · ${f.kind}`;
  const n = Number(nVar) || 1;
  const imgDisclaimer = brief.discOnImage === false ? '' : String(brief.disclaimer || '').trim();
  const s = sys(catId, visualTask(f, n));
  const concept = seed.trim() || [copy.headline, brief.product, brief.offer].filter(Boolean).join('. ');
  const userText = `Category: ${catById(catId).label}\nAudience: ${brief.audience || '(not given)'} (${brief.temp})\nSUBJECT (the product exactly as it must appear): ${subject || '(as sold)'}\n${never ? 'NEVER show: ' + never + '\n' : ''}${brandBlock(brand, brief.brand) || `Brand: ${brief.brand || '(not given)'}`}\n\nAd concept / copy to design around:\n${concept}\n\nWrite ${n} direction${n > 1 ? 's' : ''} for this exact placement.`;
  const ready = concept.trim().length >= 12 && !blocked;
  const allText = [copy.headline, copy.sub, copy.cta, copy.badge, imgDisclaimer].join(' ');
  const nonLatin = NON_LATIN.test(allText);
  const words = (copy.headline || '').trim().split(/\s+/).filter(Boolean).length;
  const warns = [];
  if (withText && !(copy.headline || '').trim()) warns.push({ level: 'red', rule: 'No headline', fix: 'Add the headline to put on the image, or switch to "Scene only".' });
  if (withText && words > 8) warns.push({ level: 'yellow', rule: 'Long headline', fix: `${words} words. Image models misspell long text and viewers skim it. Aim for 3 to 8 words (a rule of thumb).` });
  if (withText && nonLatin) warns.push({ level: 'yellow', rule: 'Non-Latin script', fix: 'Image models often misspell Hindi and other non-Latin scripts. Use the Claude layout for exact text, or Scene only and add the text in an editor.' });
  if (googleImage && withText) warns.push({ level: 'yellow', rule: 'Google image assets', fix: 'Demand Gen and Display image assets should not carry text overlays. Performance Max allows them if each ratio also has one image without text.' });
  if (withText && imgDisclaimer && f.ratio === '9:16') warns.push({ level: 'yellow', rule: 'Disclaimer position', fix: 'On Stories and Reels the app UI covers the bottom of the frame, so the small print is placed above the bottom 40%.' });
  async function generateOne(key, prompt, usePhoto) {
    setGen(g => ({ ...g, [key]: { state: 'loading' } }));
    try {
      const raw = (usePhoto && photo && window.getGoogleKey?.() && window.editThumbnailInApp) ? await window.editThumbnailInApp(prompt, photo, f.ratio) : await window.generateImageInApp(prompt, f.ratio);
      const url = await resizeToSpec(raw, f.w, f.h).catch(() => raw);
      setGen(g => ({ ...g, [key]: { state: 'done', url } }));
    } catch (e) {
      const msg = String(e?.message || '');
      setGen(g => ({ ...g, [key]: { state: 'error', err: /NO_IMAGE_KEY|NO_GOOGLE_KEY|NO_NV_KEY|NO_OPENAI/.test(msg) ? 'Add a Google (Gemini) or OpenAI image key in Settings → Image Generation to generate here. Or copy the prompt into the tool.' : (msg || 'Generation failed. Try again.') } }));
    }
  }
  const d = R.data;
  const vi = d ? Math.min(pick, d.variations.length - 1) : 0;
  const v = d ? d.variations[vi] : null;
  const prompts = v ? buildVisualPrompts({ f, brand, brandName: brief.brand, copy, disclaimer: imgDisclaimer, withText, subject, never, hasPhoto: !!photo, v }) : null;
  const vk = (k) => `${vi}-${k}`;
  const setC = (k) => (e) => setCopy({ ...copy, [k]: e.target.value });
  const paired = pairHint(brief.product);
  return (
    <div>
      <div style={{ fontSize: 12.5, color: 'var(--text-3)', lineHeight: 1.6, marginBottom: 12 }}>
        <b style={{ color: 'var(--text-1)' }}>Which tool for what.</b> Gemini and ChatGPT make the picture (with your exact text on it, or scene only). Claude draws the finished on-brand ad with code and gives you a downloadable PNG at the exact size, with your colours, fonts, logo and copy. Use them together: generate the scene, then drop it into the Claude layout when the text must be perfect.
      </div>
      <BrandKitCard brand={brand} setBrand={setBrand} brandName={brief.brand} />
      <div style={{ marginBottom: 12 }}>
        <label className="ci-label">Placement (sets the exact ratio, size and safe zone)</label>
        <select className="ci-input" value={fmtId} onChange={e => setFmtId(e.target.value)}>
          {['Meta', 'Google'].map(p => ['image', 'video'].map(k => (
            <optgroup key={p + k} label={`${p} · ${k}`}>
              {AD_FORMATS.filter(x => x.platform === p && x.kind === k).map(x => <option key={x.id} value={x.id}>{x.place} · {x.ratio} · {x.w}×{x.h}</option>)}
            </optgroup>
          )))}
        </select>
        <div style={{ marginTop: 8 }}><FormatSpecCard f={f} /></div>
      </div>

      <div style={{ padding: 14, borderRadius: 14, border: '1px solid var(--stroke-1)', background: 'var(--surface-1)', marginBottom: 12, display: 'flex', flexDirection: 'column', gap: 12 }}>
        <div style={{ fontSize: 14, fontWeight: 650 }}>What the ad shows</div>
        <div>
          <label className="ci-label">Show exactly this (the product, quantity and arrangement)</label>
          <textarea className="ci-textarea" style={{ minHeight: 60 }} value={subject} onChange={e => { setSubject(e.target.value); setSubjEdited(true); }} placeholder="e.g. A matching pair of running shoes (left and right), side by side, laces tied" />
          <div style={{ fontSize: 11.5, color: paired ? '#5BD49B' : 'var(--text-4)', marginTop: 5, lineHeight: 1.5 }}>
            {paired ? `Detected a product that comes as a set. Written into every prompt: ${paired}.` : 'Be exact about quantity (one, a pair, a set of 3), colour and which parts must be visible. This line overrides the AI\'s ideas.'}
            {subjEdited && <> <button className="ci-copybtn" style={btn({ height: 22, fontSize: 11, padding: '0 8px', marginLeft: 6 })} onClick={() => setSubjEdited(false)}>↺ Auto-fill from brief</button></>}
          </div>
        </div>
        <div>
          <label className="ci-label">Product photo (optional, keeps the product exact)</label>
          <div style={{ display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap' }}>
            {photo && <img src={photo.preview} alt="Product" style={{ height: 52, borderRadius: 8, objectFit: 'cover' }} />}
            <label className="ci-copybtn" style={btn({ display: 'inline-flex', alignItems: 'center', cursor: 'pointer' })}>
              {photo ? 'Replace photo' : '⬆ Upload product photo'}
              <input type="file" accept="image/*" style={{ display: 'none' }} onChange={e => readImage(e.target.files[0], setPhoto)} />
            </label>
            {photo && <button className="ci-copybtn" style={btn()} onClick={() => setPhoto(null)}>Remove</button>}
          </div>
          <div style={{ fontSize: 11.5, color: 'var(--text-4)', marginTop: 5, lineHeight: 1.5 }}>{photo ? 'Prompts now say "use the attached product photo". Attach this same photo in Gemini, ChatGPT or Claude. With a Google key, "Generate here" uses it automatically.' : 'Without a photo, image models invent the product. Upload your real one whenever you can.'}</div>
        </div>
        <div><label className="ci-label">Never show</label><input className="ci-input" value={never} onChange={e => setNever(e.target.value)} placeholder="e.g. people, competitor logos, a single shoe, text on the sole" /></div>
        {!isVideo && (
          <div>
            <TCG label="Text" options={['Auto', 'Text on the image', 'Scene only (no text)']} value={textMode === 'text' ? 'Text on the image' : textMode === 'scene' ? 'Scene only (no text)' : 'Auto'} onChange={(x) => setTextMode(x === 'Text on the image' ? 'text' : x === 'Scene only (no text)' ? 'scene' : 'auto')} />
            <div style={{ fontSize: 11.5, color: 'var(--text-4)', marginTop: 5, lineHeight: 1.5 }}>{withText ? 'The exact text below is written into every prompt, with position, font style and colour.' : googleImage && textMode === 'auto' ? 'Auto: scene only, because Google image assets should not carry text overlays.' : 'Scene only: prompts forbid any text so you can add it yourself.'}</div>
          </div>
        )}
        {isVideo && <div style={{ fontSize: 11.5, color: 'var(--text-4)', lineHeight: 1.5 }}>Video models mangle text, so the footage is generated without it. The Claude prompt makes the end-card image (CTA, offer, small print) and you add captions in editing.</div>}
        {(withText || isVideo) && (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: 12 }}>
            <div><label className="ci-label">Headline{isVideo ? ' (end card)' : ''}</label><input className="ci-input" value={copy.headline} onChange={setC('headline')} placeholder="3 to 8 words" /></div>
            <div><label className="ci-label">Subhead (optional)</label><input className="ci-input" value={copy.sub} onChange={setC('sub')} /></div>
            <div><label className="ci-label">CTA button</label><input className="ci-input" value={copy.cta} onChange={setC('cta')} placeholder="Shop now" /></div>
            <div><label className="ci-label">Offer badge (optional)</label><input className="ci-input" value={copy.badge} onChange={setC('badge')} placeholder="30-day free returns" /></div>
          </div>
        )}
        {imgDisclaimer && <div style={{ fontSize: 12, color: 'var(--text-3)', lineHeight: 1.5 }}>Small print from the Compliance card will be added: <i>"{imgDisclaimer}"</i></div>}
        <LintList items={warns} />
      </div>

      <div style={{ marginBottom: 12 }}>
        <label className="ci-label">Extra direction (optional; empty = use the brief and the headline)</label>
        <textarea className="ci-textarea" style={{ minHeight: 56 }} value={seed} onChange={e => setSeed(e.target.value)} placeholder="Mood, setting, who it is for… or send an idea here from Ideas." />
      </div>
      <div style={{ marginBottom: 12 }}><TCG label="Directions" options={['1', '3', '5']} value={nVar} onChange={setNVar} /></div>
      <window.AnalyzeButton mood={mood} onClick={() => ready && R.go({ userText, maxTokens: n >= 5 ? 6000 : n >= 3 ? 4400 : 2400, system: s, tool: visualTool(isVideo) })} loading={R.state === 'loading'}
        estIn={window.estTokens(s, userText)} estOut={n >= 5 ? 6000 : n >= 3 ? 4400 : 2400} label={isVideo ? `Write ${n} video direction${n > 1 ? 's' : ''}` : `Write ${n} image direction${n > 1 ? 's' : ''}`} disabled={!ready} disabledHint={blocked || 'Add the brief, a headline or a concept first.'} />
      {R.state === 'loading' && <div style={{ marginTop: 14 }}><TLR rows={3} /></div>}
      <RunError err={R.state === 'error' ? R.err : ''} incomplete={R.incomplete} onOpenKey={onOpenKey} onRetry={R.canRetry ? R.retry : null} />
      {d && v && prompts && (
        <div style={{ marginTop: 16, display: 'flex', flexDirection: 'column', gap: 12 }}>
          <window.UsageBadge usage={R.usage} />
          {d.variations.length > 1 && (
            <div className="ci-chiprow" style={{ flexWrap: 'wrap' }}>
              <span className="ci-chip-label">Direction</span>
              {d.variations.map((x, i) => <button key={i} className={'pill' + (i === vi ? ' active' : '')} style={{ height: 30, fontSize: 12.5 }} onClick={() => setPick(i)}>{String.fromCharCode(65 + i)} · {x.name}</button>)}
            </div>
          )}
          {v.concept && <div style={{ fontSize: 14, lineHeight: 1.5 }}><b>{String.fromCharCode(65 + vi)} · {v.name}:</b> {v.concept}</div>}
          {v.storyboard.length > 0 && (
            <TB title="Storyboard (sound-off friendly)" mood={mood}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {v.storyboard.map((b, i) => (
                  <div key={i} style={{ padding: 10, borderRadius: 10, background: 'var(--inset)', fontSize: 13, lineHeight: 1.5 }}>
                    <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10.5, color: 'var(--text-4)' }}>{b.time}</div>
                    <div>{b.shot}</div>
                    {b.onScreenText && <div style={{ color: 'var(--text-2)' }}><b>On screen:</b> {b.onScreenText}</div>}
                    {b.voiceover && <div style={{ color: 'var(--text-3)' }}><b>VO:</b> {b.voiceover}</div>}
                  </div>
                ))}
              </div>
            </TB>
          )}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 12 }}>
            <PromptCard title={isVideo ? 'Google video (Veo in Gemini)' : 'Google (Gemini / Imagen)'} sub={isVideo ? 'Paste into Gemini or Flow. Captions are added afterwards.' : withText ? 'Finished ad image with your exact text.' : 'Scene only, no text.'} prompt={prompts.google} specLabel={specLabel}
              canGen={!isVideo && canGenGoogle} gen={gen[vk('google')]} onGenerate={(cur) => generateOne(vk('google'), cur, true)}
              extra={(cur) => <button className="ci-copybtn" style={btn()} onClick={() => window.openInGemini(cur)}>✨ Open Gemini</button>} />
            <PromptCard title={isVideo ? 'OpenAI video (Sora)' : 'ChatGPT (image generation)'} sub={isVideo ? 'Paste into Sora. Captions are added afterwards.' : withText ? 'Finished ad image with your exact text.' : 'Scene only, no text.'} prompt={prompts.openai} specLabel={specLabel}
              canGen={!isVideo && canGenOpenAI} gen={gen[vk('openai')]} onGenerate={(cur) => generateOne(vk('openai'), cur, false)}
              extra={(cur) => !isVideo ? <button className="ci-copybtn" style={btn()} onClick={() => window.openInChatGPT(cur)}>🎨 Open ChatGPT</button> : null} />
            <PromptCard title={isVideo ? 'Claude (end-card image)' : 'Claude (finished ad image, PNG)'} sub={`Paste into Claude${brand.logo ? ' and attach logo.png' : ''}. You get the finished ad image at ${f.w} × ${f.h}, with a Download PNG button. It is drawn with code, so the text, colours and fonts are exact. Refine by chat.`} prompt={prompts.claude} specLabel={specLabel} canGen={false}
              extra={(cur) => <button className="ci-copybtn" style={btn()} onClick={() => { window.copyText && window.copyText(cur); try { window.open('https://claude.ai/new', '_blank', 'noopener'); } catch (e) {} }}>✳ Copy & open Claude</button>} />
          </div>
          <VisualQC isVideo={isVideo} withText={withText} subject={subject} nonLatin={withText && nonLatin} />
          {d.tips.length > 0 && <TB title="Tips for this placement" mood={mood}><div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>{d.tips.map((t, i) => <TIs key={i} level="green">{t}</TIs>)}</div></TB>}
        </div>
      )}
    </div>
  );
}

// ── 4 · Check & fix ─────────────────────────────────────────────────────────
const LS_CHECK = 'ci_ads_check_fields_v2';
const CHECK_DEFAULT = {
  primary: 'Tired of trainers that fall apart in 3 months? The Atlas Mach lasts 800km, guaranteed, or your money back.',
  headline: 'Built to Outlast Your PR', desc: '', cta: 'Shop now',
  gHeads: 'Atlas Mach Running Shoe\nLasts 800km Guaranteed\nFree Returns, 30 Days', gDescs: 'The $90 trainer that beat the $200 ones in a real half-marathon. Try risk-free.',
  gKeys: 'running shoes, marathon trainer, cushioned running shoe', path1: '', path2: '',
};
function CheckMode({ mood, plat, catId, brief, onOpenKey, prefill, clearPrefill, onStatus }) {
  const [F, setF] = React.useState(() => ({ ...CHECK_DEFAULT, ...lsGet(LS_CHECK, {}) }));
  React.useEffect(() => { if (prefill) { setF(x => ({ ...x, ...prefill })); clearPrefill(); } }, [prefill]); // eslint-disable-line
  React.useEffect(() => { lsSet(LS_CHECK, F); }, [F]);
  const set = (k) => (e) => setF(x => ({ ...x, [k]: e && e.target ? e.target.value : e }));
  const R = useAdRun('ci_ads_check_v2', normCheck);
  useReportStatus(onStatus, R);
  const hs = linesOf(F.gHeads), ds = linesOf(F.gDescs);
  const cov = adRsaCoverage(hs, ds);
  const metaLint = [
    ...adLintField(F.primary, null).map(x => ({ ...x, rule: 'Primary: ' + x.rule })),
    ...(F.primary.length < AD_SPEC.meta.primaryMin && F.primary.trim() ? [{ level: 'yellow', rule: 'Primary: short', fix: `Meta recommends ${AD_SPEC.meta.primaryMin}-${AD_SPEC.meta.primaryMax} characters.` }] : []),
    ...adLintField(F.headline, AD_SPEC.meta.headline).map(x => ({ ...x, rule: 'Headline: ' + x.rule })),
    ...(F.desc.trim() ? adLintField(F.desc, AD_SPEC.meta.description).map(x => ({ ...x, rule: 'Description: ' + x.rule })) : []),
  ];
  const gLint = [
    ...cov.issues,
    ...hs.flatMap((h, i) => adLintField(h, AD_SPEC.google.headline).map(x => ({ ...x, rule: `Headline ${i + 1}: ${x.rule}` }))),
    ...ds.flatMap((d, i) => adLintField(d, AD_SPEC.google.description).map(x => ({ ...x, rule: `Description ${i + 1}: ${x.rule}` }))),
    ...[F.path1, F.path2].flatMap((p, i) => p && p.length > AD_SPEC.google.path ? [{ level: 'red', rule: `Path ${i + 1}`, fix: `${p.length}/${AD_SPEC.google.path} characters.` }] : []),
  ];
  const dChk = String(brief.disclaimer || '').trim();
  const compChk = complianceCheck(catId, brief.market || 'India', plat === 'Meta' ? [F.primary, F.headline, F.desc] : [...hs, ...ds], dChk);
  const craftChk = plat === 'Meta' ? craftLint('Meta', { primary: F.primary, headline: F.headline, temp: brief.temp, brand: brief.brand }) : craftLint('Google', { heads: hs, descs: ds, keys: F.gKeys });
  const lint = [...compChk, ...(plat === 'Meta' ? metaLint : gLint), ...craftChk];
  const ready = plat === 'Meta' ? F.primary.trim().length >= 12 : hs.length >= 1 && ds.length >= 1;
  const ad = plat === 'Meta'
    ? `Platform: Meta\nCTA button: ${F.cta}\n\nPrimary text (${F.primary.length} chars):\n${F.primary}\n\nHeadline (${F.headline.length} chars): ${F.headline}${F.desc.trim() ? `\nDescription: ${F.desc.trim()}` : ''}`
    : `Platform: Google Ads (Responsive Search Ad)\nHeadlines:\n${hs.map(h => `- ${h}`).join('\n')}\nDescriptions:\n${ds.map(d => `- ${d}`).join('\n')}\nKeywords: ${F.gKeys}`;
  const userText = `Category: ${catById(catId).label}\n\n${briefReady(brief) ? briefText(brief) : 'Brief: (not given; judge the ad on its own)'}\n\nAD TO REVIEW:\n${ad}\n\nReview it now.`;
  const s = sys(catId, checkTask());
  const d = R.data, rw = d ? d.rewrites : null;
  const verdictLevel = d && /ready/i.test(d.verdict) ? 'green' : d && /rewrite/i.test(d.verdict) ? 'red' : 'yellow';
  const useGoogle = (kind, t) => setF(x => kind === 'h' ? { ...x, gHeads: [t, ...linesOf(x.gHeads).filter(l => l !== t)].slice(0, 15).join('\n') } : { ...x, gDescs: [t, ...linesOf(x.gDescs).filter(l => l !== t)].slice(0, 4).join('\n') });

  return (
    <div>
      {plat === 'Meta' ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 8 }}>
              <label className="ci-label">Primary text (above the image)</label>
              <span className={'ci-counter ' + (F.primary.length > AD_SPEC.meta.primary ? 'over' : 'ok')}>{Math.min(F.primary.length, AD_SPEC.meta.primary)}/{AD_SPEC.meta.primary} before "See more"</span>
            </div>
            <textarea className="ci-textarea" style={{ minHeight: 96 }} value={F.primary} onChange={set('primary')} />
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 14 }}>
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 8 }}>
                <label className="ci-label">Headline</label>
                <span className={'ci-counter ' + (F.headline.length > AD_SPEC.meta.headline ? 'over' : 'ok')}>{F.headline.length}/{AD_SPEC.meta.headline}</span>
              </div>
              <input className="ci-input" value={F.headline} onChange={set('headline')} />
            </div>
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 8 }}>
                <label className="ci-label">Description (optional)</label>
                <span className={'ci-counter ' + (F.desc.length > AD_SPEC.meta.description ? 'over' : 'ok')}>{F.desc.length}/{AD_SPEC.meta.description}</span>
              </div>
              <input className="ci-input" value={F.desc} onChange={set('desc')} placeholder="Often hidden on mobile" />
            </div>
          </div>
          <div>
            <label className="ci-label">CTA button</label>
            <select className="ci-input" value={F.cta} onChange={set('cta')}>{META_CTAS.map(c => <option key={c}>{c}</option>)}</select>
          </div>
          <Section title="Live preview · mobile feed"><MetaPreview brand={brief.brand} primary={F.primary} headline={F.headline} description={F.desc} cta={F.cta} url={brief.url} /></Section>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 8 }}>
              <label className="ci-label">Headlines (one per line, max {AD_SPEC.google.headline})</label>
              <span className="ci-counter ok">{cov.uniqH}/{AD_SPEC.google.headlineMax} distinct</span>
            </div>
            <textarea className="ci-textarea" style={{ minHeight: 110 }} value={F.gHeads} onChange={set('gHeads')} />
          </div>
          <div>
            <label className="ci-label">Descriptions (one per line, max {AD_SPEC.google.description})</label>
            <textarea className="ci-textarea" style={{ minHeight: 72 }} value={F.gDescs} onChange={set('gDescs')} />
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: 14 }}>
            <div><label className="ci-label">Path 1 (≤15)</label><input className="ci-input" value={F.path1} onChange={set('path1')} placeholder="running-shoes" /></div>
            <div><label className="ci-label">Path 2 (≤15)</label><input className="ci-input" value={F.path2} onChange={set('path2')} placeholder="atlas-mach" /></div>
          </div>
          <div><label className="ci-label">Keywords you're targeting</label><input className="ci-input" value={F.gKeys} onChange={set('gKeys')} /></div>
          <Section title="Live preview · Google search"><SerpPreview brand={brief.brand} url={brief.url} paths={[F.path1, F.path2]} headlines={hs} descriptions={ds} /></Section>
        </div>
      )}

      <div style={{ marginTop: 14 }}>
        {plat === 'Meta' && dChk && !F.primary.includes(dChk) && <div style={{ marginBottom: 8 }}><button className="ci-copybtn" style={btn()} onClick={() => setF(x => ({ ...x, primary: x.primary.trimEnd() + '\n\n' + dChk }))}>+ Add my disclaimer to the primary text</button></div>}
        <Section title="Instant check · no AI · updates as you type">
          {lint.length ? <LintList items={lint} /> : <TIs level="green">No limit or risky-phrase flags. Run the AI review for hook, proof, offer and policy depth.</TIs>}
        </Section>
      </div>

      <div style={{ marginTop: 16 }}>
        <window.AnalyzeButton mood={mood} onClick={() => ready && R.go({ userText, maxTokens: 2400, system: s, tool: CHECK_TOOL })} loading={R.state === 'loading'}
          estIn={window.estTokens(s, userText)} estOut={2400} label="Review with AI" disabled={!ready}
          disabledHint={plat === 'Meta' ? 'Write your primary text first.' : 'Add at least one headline and one description.'} />
      </div>
      {R.state === 'loading' && <div style={{ marginTop: 14 }}><TLR rows={3} /></div>}
      <RunError err={R.state === 'error' ? R.err : ''} incomplete={R.incomplete} onOpenKey={onOpenKey} onRetry={R.canRetry ? R.retry : null} />

      {d && (
        <div style={{ marginTop: 16, display: 'flex', flexDirection: 'column', gap: 14 }}>
          <window.UsageBadge usage={R.usage} />
          {(d.verdict || d.bottomLine) && <TB mood={mood}><TIs level={verdictLevel}><b>{d.verdict ? d.verdict.toUpperCase() + '. ' : ''}</b>{d.bottomLine}</TIs></TB>}
          {d.scores.length > 0 && <TB title="Scores" mood={mood}>{d.scores.map((sc, i) => <TSI key={i} mood={mood} name={sc.name} score={sc.score} why={sc.why} />)}</TB>}
          {d.issues.length > 0 && <TB title="What to fix" mood={mood}><div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>{d.issues.map((it, i) => <TIs key={i} level={it.level}>{it.text}{it.fix ? <> <b>Fix:</b> {it.fix}</> : null}</TIs>)}</div></TB>}
          {d.policyFlags.length > 0 && (
            <TB title="Policy flags" mood={mood}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>{d.policyFlags.map((f, i) => <TIs key={i} level={f.severity === 'high' ? 'red' : f.severity === 'low' ? 'green' : 'yellow'}><b>{f.rule}.</b> {f.why}</TIs>)}</div>
              <div style={{ fontSize: 11.5, color: 'var(--text-4)', marginTop: 10 }}>A pre-check, not an approval. Confirm against the live policy pages before you spend.</div>
            </TB>
          )}
          {(rw.primary.length + rw.headline.length + rw.headlines.length + rw.descriptions.length) > 0 && (
            <TB title="Stronger versions · tap “Use this” to put one in the editor" mood={mood}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {rw.primary.map((t, i) => <CharLine key={'p' + i} text={t} label="Primary" onUse={() => setF(x => ({ ...x, primary: t }))} />)}
                {rw.headline.map((t, i) => <CharLine key={'h' + i} text={t} limit={AD_SPEC.meta.headline} label="Headline" onUse={() => setF(x => ({ ...x, headline: t }))} />)}
                {rw.headlines.map((t, i) => <CharLine key={'gh' + i} text={t} limit={AD_SPEC.google.headline} label="Headline" onUse={() => useGoogle('h', t)} />)}
                {rw.descriptions.map((t, i) => <CharLine key={'gd' + i} text={t} limit={AD_SPEC.google.description} label="Description" onUse={() => useGoogle('d', t)} />)}
              </div>
            </TB>
          )}
        </div>
      )}
    </div>
  );
}

// ── 5 · Launch plan (no AI) ─────────────────────────────────────────────────
// Official facts: Meta ad sets exit learning after ~50 results in the week after
// the last significant edit (facebook.com/business/help/112167992830700).
// Everything else here is labelled as an operator rule of thumb.
const LS_PLAN = 'ci_ads_plan_v1';
const LAUNCH_CHECKS = [
  ['track', 'Conversion tracking live and tested (Meta Pixel + Conversions API; Google tag + enhanced conversions)'],
  ['event', 'Optimising for the right event (purchase / lead), with a value where possible'],
  ['utm', 'UTM parameters on every URL (templates below)'],
  ['lp', 'Landing page loads fast on mobile and repeats the ad\'s promise above the fold'],
  ['policy', 'Every ad passed Check & fix (no red flags), category rules followed'],
  ['formats', 'Each concept exported in the placements it needs (see the ratio table)'],
  ['neg', 'Google: negative keywords, sitelinks and callouts added; brand terms separated'],
  ['budget', 'Budget is enough to exit learning (see the plan above), or you accept the trade-off'],
];
function LaunchMode({ mood, platform, brief }) {
  const [P, setP] = React.useState(() => ({ daily: 2000, cpa: 400, cur: '₹', checks: {}, ...lsGet(LS_PLAN, {}) }));
  React.useEffect(() => { lsSet(LS_PLAN, P); }, [P]);
  const daily = Math.max(0, Number(P.daily) || 0), cpa = Math.max(0, Number(P.cpa) || 0), c = P.cur;
  const fmt = (n) => c + Math.round(n).toLocaleString();
  const weekly = daily * 7, resultsWeek = cpa ? weekly / cpa : 0;
  const needDaily = cpa ? Math.ceil(50 * cpa / 7) : 0;
  const adSets = cpa ? Math.floor(resultsWeek / 50) : 0;
  const convMonth = cpa ? daily * 30 / cpa : 0;
  const goal = brief.goal || 'Conversions';
  const camp = slug(brief.brand || brief.product || 'campaign');
  const metaUtm = `utm_source=facebook&utm_medium=paid_social&utm_campaign={{campaign.name}}&utm_content={{ad.name}}&utm_term={{adset.name}}`;
  const googleUtm = `{lpurl}?utm_source=google&utm_medium=cpc&utm_campaign=${camp}&utm_content={creative}&utm_term={keyword}`;
  const showMeta = platform !== 'Google', showGoogle = platform !== 'Meta';
  const done = LAUNCH_CHECKS.filter(([k]) => P.checks[k]).length;
  const num = (k) => (e) => setP(x => ({ ...x, [k]: e.target.value }));
  const Row = ({ k, v, warn }) => (
    <div style={{ display: 'grid', gridTemplateColumns: 'minmax(140px, 42%) 1fr', gap: 10, fontSize: 13, lineHeight: 1.5, padding: '5px 0', borderTop: '1px solid var(--stroke-1)' }}>
      <span style={{ color: 'var(--text-3)' }}>{k}</span><span style={{ color: warn ? '#F06A7E' : 'var(--text-1)' }}>{v}</span>
    </div>
  );
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      <TB mood={mood}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: 14 }}>
          <div><label className="ci-label">Currency</label><select className="ci-input" value={c} onChange={e => setP(x => ({ ...x, cur: e.target.value }))}>{['₹', '$', '€', '£', 'A$', 'AED '].map(x => <option key={x} value={x}>{x.trim()}</option>)}</select></div>
          <div><label className="ci-label">Daily budget (per platform)</label><input className="ci-input" type="number" min="0" value={P.daily} onChange={num('daily')} /></div>
          <div><label className="ci-label">Target cost per {goal === 'Leads' ? 'lead' : goal === 'Traffic' ? 'click' : goal === 'App installs' ? 'install' : 'result'}</label><input className="ci-input" type="number" min="0" value={P.cpa} onChange={num('cpa')} /></div>
        </div>
        <div style={{ fontSize: 11.5, color: 'var(--text-4)', marginTop: 10, lineHeight: 1.5 }}>Use your real numbers: what one {goal === 'Leads' ? 'lead' : 'sale'} is worth to you decides the target. Saved on this device.</div>
      </TB>

      {showMeta && (
        <TB title="Meta plan" mood={mood}>
          <Row k="Structure" v={`1 campaign (${goal === 'Leads' ? 'Leads' : goal === 'Traffic' ? 'Traffic' : goal === 'Awareness' ? 'Awareness' : goal === 'App installs' ? 'App promotion' : 'Sales'} objective), broad / Advantage+ audience, Advantage+ placements. 1 testing ad set with 3-6 genuinely different concepts from Ideas.`} />
          <Row k="Expected results / week" v={cpa ? `≈ ${resultsWeek.toFixed(1)} at ${fmt(cpa)} each (${fmt(weekly)}/week)` : 'Enter a target cost'} />
          <Row k="To exit learning" v={cpa ? `~50 results per ad set per week → about ${fmt(needDaily)}/day per ad set (Meta official threshold)` : '—'} warn={cpa && daily < needDaily} />
          <Row k="Ad sets this budget supports" v={cpa ? (adSets >= 1 ? `${adSets} ad set${adSets > 1 ? 's' : ''}. Keep it to ${Math.min(adSets, 3)} and let concepts compete inside.` : `0 at this target. Expect "Learning limited". Options: optimise for an earlier event (add to cart, lead), raise budget to ${fmt(needDaily)}/day, or run one ad set and judge on cost, not learning status.`) : '—'} warn={cpa && adSets < 1} />
          <Row k="Kill rule (rule of thumb)" v={cpa ? `Pause an ad after ${fmt(cpa * 2)} spend with 0 results, or CPA above ${fmt(cpa * 1.5)} after ${fmt(cpa * 3)} spend.` : '—'} />
          <Row k="Scale rule (rule of thumb)" v="Raise budget about 20% every 2-3 days on winners. Big jumps and edits count as significant edits and can restart learning." />
          <Row k="Read metrics in this order" v="Hook rate (3-s views ÷ impressions, video), link CTR, landing-page conversion rate, CPA. Fix the first weak link, not the last." />
          <Row k="Refresh" v="Add 2-3 new concepts every 1-2 weeks; frequency rising with CPA rising means creative fatigue." />
        </TB>
      )}

      {showGoogle && (
        <TB title="Google plan" mood={mood}>
          <Row k="Structure" v="Search campaign. Tight ad groups by intent theme; 1 RSA with 10-15 distinct headlines per ad group; keep brand terms in their own campaign." />
          <Row k="Keywords" v="Exact and phrase match for high-intent terms first. Broad match only with Smart Bidding and working conversion tracking. Add negatives on day one; review the search-terms report weekly." />
          <Row k="Expected conversions / month" v={cpa ? `≈ ${convMonth.toFixed(1)} at ${fmt(cpa)} each` : 'Enter a target cost'} />
          <Row k="Bidding (rule of thumb)" v={cpa ? (convMonth >= 30 ? `Volume supports Maximize conversions with a target CPA of about ${fmt(cpa)}.` : `Start with Maximize conversions (no target) or Maximize clicks; add a ${fmt(cpa)} target CPA after about 30 conversions in 30 days.`) : '—'} warn={cpa && convMonth < 30} />
          <Row k="Assets" v="4+ sitelinks, 4+ callouts, structured snippets, image assets (1.91:1 and 1:1). They raise CTR and Ad Strength." />
          <Row k="Read metrics in this order" v="Search terms quality, impression share lost to budget/rank, CTR, conversion rate, CPA." />
        </TB>
      )}

      <TB title="Tracking (UTM templates)" mood={mood}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {showMeta && <div><div style={{ fontSize: 12, color: 'var(--text-3)', marginBottom: 6 }}>Meta → Ad → Tracking → URL parameters (Meta fills the {'{{…}}'} values)</div><TCB text={metaUtm} label="Copy" /></div>}
          {showGoogle && <div><div style={{ fontSize: 12, color: 'var(--text-3)', marginBottom: 6 }}>Google → Campaign settings → Tracking template (keep auto-tagging on)</div><TCB text={googleUtm} label="Copy" /></div>}
        </div>
      </TB>

      <TB title={`Pre-launch checklist · ${done}/${LAUNCH_CHECKS.length}`} mood={mood}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {LAUNCH_CHECKS.map(([k, label]) => (
            <label key={k} style={{ display: 'flex', gap: 10, alignItems: 'flex-start', fontSize: 13.5, lineHeight: 1.5, cursor: 'pointer' }}>
              <input type="checkbox" checked={!!P.checks[k]} onChange={e => setP(x => ({ ...x, checks: { ...x.checks, [k]: e.target.checked } }))} style={{ marginTop: 3 }} />
              <span style={{ color: P.checks[k] ? 'var(--text-3)' : 'var(--text-1)', textDecoration: P.checks[k] ? 'line-through' : 'none' }}>{label}</span>
            </label>
          ))}
        </div>
      </TB>
    </div>
  );
}

// ── Every ratio & size (image and video) ────────────────────────────────────
function FormatReference({ mood }) {
  const [plat, setPlat] = React.useState('All');
  const [kind, setKind] = React.useState('All');
  const rows = AD_FORMATS.filter(f => (plat === 'All' || f.platform === plat) && (kind === 'All' || f.kind === kind.toLowerCase()));
  return (
    <TB title="Every ratio and size (image + video)" mood={mood}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap' }}>
          <TCG label="Platform" options={['All', 'Meta', 'Google']} value={plat} onChange={setPlat} />
          <TCG label="Type" options={['All', 'Image', 'Video']} value={kind} onChange={setKind} />
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
          {rows.map(f => (
            <div key={f.id} style={{ padding: '9px 0', borderTop: '1px solid var(--stroke-1)', display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) auto', gap: 10 }}>
              <div style={{ minWidth: 0, fontSize: 12.5, lineHeight: 1.45 }}>
                <b>{f.platform}</b> · {f.place}
                <div style={{ color: 'var(--text-3)', marginTop: 2 }}>{f.safe}</div>
                <div style={{ color: 'var(--text-4)', marginTop: 2, fontSize: 11.5 }}>min {f.min} · max {f.maxFile} · <span style={{ color: f.conf === 'official' ? 'var(--text-4)' : '#E8B34A' }}>{f.conf === 'official' ? 'official' : 'third-party'}</span></div>
              </div>
              <div style={{ textAlign: 'right', fontFamily: 'var(--font-mono)', fontSize: 12, whiteSpace: 'nowrap' }}>
                <div style={{ color: 'var(--text-1)', fontWeight: 600 }}>{f.ratio} {f.kind}</div>
                <div style={{ color: 'var(--text-3)' }}>{f.w}×{f.h}</div>
              </div>
            </div>
          ))}
        </div>
        <div style={{ fontSize: 11.5, color: 'var(--text-4)', lineHeight: 1.5 }}>
          Starting kit. Meta: 4:5 image + 9:16 video (+1:1 for carousels). Google: 1.91:1, 1:1 and 4:5 images + 16:9 and 9:16 video. Every other row is an option. Third-party rows: confirm on the platform page before a big spend.
        </div>
      </div>
    </TB>
  );
}

// ── Tab shell ───────────────────────────────────────────────────────────────
const MODES = [
  { id: 'ideas',  num: 1, label: 'Ideas' },
  { id: 'write',  num: 2, label: 'Write ads' },
  { id: 'visual', num: 3, label: 'Visuals & video' },
  { id: 'check',  num: 4, label: 'Check & fix' },
  { id: 'launch', num: 5, label: 'Launch plan' },
];
const MODE_HELP = {
  ideas: 'Six different concepts, ranked for your platform. Pick the top 3-6 to test together.',
  write: 'Launch-ready copy: Meta text options, a 9:16 video script, and a full Google RSA with sitelinks, callouts and keywords. Export to Google Ads Editor.',
  visual: 'Exact-size prompts for Gemini, ChatGPT and Claude, for any image or video placement.',
  check: 'Paste an existing ad. Instant limit and policy flags as you type, a live preview, and AI rewrites you can drop in with one tap.',
  launch: 'Budget maths, structure, kill and scale rules, UTM templates and a pre-launch checklist. No AI, no cost.',
};
const STATUS_MARK = { loading: '⏳', done: '✓', error: '!' };
const STATUS_TITLE = { loading: 'Working… you can switch steps, it keeps running', done: 'Has results', error: 'Needs a retry' };

// Step bar: jump freely; every step keeps its work and keeps running in the
// background, and the bar shows which steps are running, done or failed.
function StepNav({ mode, setMode, status }) {
  return (
    <div className="ci-chiprow" role="tablist" aria-label="Ad workflow steps" style={{ flexWrap: 'wrap' }}>
      <span className="ci-chip-label">Step</span>
      {MODES.map(x => {
        const st = status[x.id];
        return (
          <button key={x.id} role="tab" aria-selected={mode === x.id} title={STATUS_TITLE[st] || ''}
            className={'pill' + (mode === x.id ? ' active' : '')} onClick={() => setMode(x.id)}
            style={{ height: 30, fontSize: 12.5, display: 'inline-flex', alignItems: 'center', gap: 6 }}>
            {x.num} · {x.label}
            {st && st !== 'idle' && (
              <span aria-label={STATUS_TITLE[st]} style={{ fontSize: 11, fontWeight: 700, color: st === 'error' ? '#F06A7E' : st === 'done' ? '#5BD49B' : 'inherit' }}>
                {st === 'loading' ? <span className="spin" style={{ display: 'inline-block' }}>⏳</span> : STATUS_MARK[st]}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}

function AdsTab({ onOpenKey }) {
  const mood = 'violet';
  const m = TM[mood];
  const [mode, setModeRaw] = React.useState(() => { const v = lsGet('ci_ads_mode', 'ideas'); return MODES.some(x => x.id === v) ? v : 'ideas'; });
  const [platform, setPlatform] = React.useState(() => lsGet('ci_ads_platform', 'Meta'));
  const [brief, setBriefRaw] = React.useState(() => ({ ...BRIEF_EMPTY, ...lsGet(LS_BRIEF, BRIEF_EXAMPLE) }));
  const [catPick, setCatPick] = React.useState(() => lsGet('ci_ads_cat', 'auto'));
  const [aiDetected, setAiDetected] = React.useState(null);
  const [detecting, setDetecting] = React.useState(false);
  const [detectErr, setDetectErr] = React.useState('');
  const [idea, setIdea] = React.useState(null);
  const [visualSeed, setVisualSeed] = React.useState('');
  const [adCopy, setAdCopy] = React.useState({ headline: '', sub: '', cta: '', badge: '' });
  const [checkPrefill, setCheckPrefill] = React.useState(null);
  const [status, setStatus] = React.useState({});
  const topRef = React.useRef(null);
  // Stable per-step status setters (one function per step id).
  const reporters = React.useMemo(() => Object.fromEntries(MODES.map(x => [x.id, (st) => setStatus(s => s[x.id] === st ? s : { ...s, [x.id]: st })])), []);

  function setMode(id, scroll) {
    setModeRaw(id);
    if (scroll && topRef.current) { try { topRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' }); } catch (e) {} }
  }
  React.useEffect(() => { lsSet('ci_ads_mode', mode); }, [mode]);
  React.useEffect(() => { lsSet('ci_ads_platform', platform); }, [platform]);
  React.useEffect(() => { lsSet('ci_ads_cat', catPick); }, [catPick]);
  React.useEffect(() => { const t = setTimeout(() => lsSet(LS_BRIEF, brief), 300); return () => clearTimeout(t); }, [brief]);
  function setBrief(b) { setBriefRaw(b); setAiDetected(null); }
  const setBriefField = (k, v) => setBriefRaw(b => ({ ...b, [k]: v }));

  const briefAll = [brief.product, brief.offer, brief.audience, brief.brand].join(' ');
  const instant = React.useMemo(() => detectLocal(briefAll), [briefAll]);
  const detected = aiDetected || (briefAll.trim() ? instant : null);
  const catId = catPick === 'auto' ? (detected ? detected.id : 'other') : catPick;
  // Hard stop for categories that are prohibited in the chosen market (e.g. real-money gaming in India).
  const blockRule = (COMPLIANCE_RULES[catId] || []).find(r => r.re.source === '.' && (!r.market || r.market === (brief.market || 'India')));
  const blocked = blockRule ? `${blockRule.rule}: ${blockRule.fix}` : '';

  async function runDetect() {
    if (!briefReady(brief)) { setDetectErr('Describe what you\'re advertising first.'); return; }
    setDetecting(true); setDetectErr('');
    try { setAiDetected(await detectCategoryAI(briefText(brief))); setCatPick('auto'); }
    catch (e) { setDetectErr(String(e?.message) === 'NO_KEY' ? 'AI detection needs your API key. The instant detection above still works.' : 'AI detection failed. The instant detection above still applies.'); }
    finally { setDetecting(false); }
  }
  function useIdea(i, next) {
    setIdea(i);
    if (next === 'write') setMode('write', true);
    if (next === 'visual') { setVisualSeed(`${i.name}\nAngle: ${i.angle}${i.persona ? ' · for ' + i.persona : ''}`); setAdCopy(c => ({ ...c, headline: c.headline || i.hook.replace(/[.!]+$/, '').split(/\s+/).slice(0, 8).join(' ') })); setMode('visual', true); }
  }
  function sendToCheck(fields) { setCheckPrefill(fields); if (platform === 'Both') setPlatform('Meta'); setMode('check', true); }
  function sendToVisual(copyObj, seed) { setAdCopy(c => ({ ...c, ...copyObj })); setVisualSeed(seed || ''); setMode('visual', true); }

  // Check & fix reviews one platform at a time; the other steps also allow Both.
  const checkPlat = platform === 'Google' ? 'Google' : 'Meta';
  const platOptions = mode === 'check' ? ['Meta', 'Google'] : ['Meta', 'Google', 'Both'];
  const platValue = mode === 'check' ? checkPlat : (platOptions.includes(platform) ? platform : 'Meta');
  const idx = MODES.findIndex(x => x.id === mode);
  const next = MODES[idx + 1];
  const running = MODES.filter(x => x.id !== mode && status[x.id] === 'loading');
  // Every step stays mounted (hidden when not active) so switching never
  // discards typed input, results, or a generation that is still running.
  const show = (id) => ({ display: mode === id ? 'block' : 'none' });

  return (
    <div className="ci-work" style={{ '--ci-accent': m.accentFrom, '--ci-glow': m.accentGlow }}>
      <TWH mood={mood} eyebrow="Ads" title="Plan, write & launch ads"
        sub="Meta and Google, from idea to launch. Limits, previews, exports and budget maths run in your browser; the AI ranks, writes and reviews." />

      <div ref={topRef} style={{ marginBottom: 8, scrollMarginTop: 72 }}><StepNav mode={mode} setMode={(id) => setMode(id)} status={status} /></div>
      <div style={{ fontSize: 12.5, color: 'var(--text-3)', marginBottom: 14, lineHeight: 1.5 }}>
        {MODE_HELP[mode]} {running.length > 0 && <b style={{ color: 'var(--text-1)' }}>Still working in the background: {running.map(x => `${x.num} · ${x.label}`).join(', ')}.</b>}
      </div>

      <BriefCard brief={brief} setBrief={setBrief} platform={platValue} setPlatform={setPlatform} platOptions={platOptions}
        catPick={catPick} setCatPick={setCatPick} detected={detected} detecting={detecting} onDetect={runDetect} detectErr={detectErr}
        compact={mode === 'check' || mode === 'launch'} />
      <ComplianceCard brief={brief} setField={setBriefField} catId={catId} />

      <div style={{ marginTop: 16 }}>
        <div style={show('ideas')}><IdeasMode mood={mood} platform={platform} catId={catId} brief={brief} onOpenKey={onOpenKey} onUseIdea={useIdea} onStatus={reporters.ideas} blocked={blocked} /></div>
        <div style={show('write')}><WriteMode mood={mood} platform={platform} catId={catId} brief={brief} onOpenKey={onOpenKey} idea={idea} clearIdea={() => setIdea(null)} onCheck={sendToCheck} onVisual={sendToVisual} onStatus={reporters.write} blocked={blocked} /></div>
        <div style={show('visual')}><VisualMode mood={mood} platform={platform} catId={catId} brief={brief} onOpenKey={onOpenKey} seed={visualSeed} setSeed={setVisualSeed} onStatus={reporters.visual} copy={adCopy} setCopy={setAdCopy} blocked={blocked} /></div>
        <div style={show('check')}><CheckMode key={'check-' + checkPlat} mood={mood} plat={checkPlat} catId={catId} brief={brief} onOpenKey={onOpenKey} prefill={checkPrefill} clearPrefill={() => setCheckPrefill(null)} onStatus={reporters.check} /></div>
        <div style={show('launch')}><LaunchMode mood={mood} platform={platform} brief={brief} /></div>
      </div>

      {next && (
        <div style={{ marginTop: 18, display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap', padding: '12px 14px', borderRadius: 12, border: '1px solid var(--stroke-1)', background: 'var(--surface-1)' }}>
          <span style={{ fontSize: 12.5, color: 'var(--text-3)' }}>{status[mode] === 'done' ? 'Done here?' : 'When you\'re ready:'}</span>
          <button className="ci-copybtn" style={btn({ height: 34, fontWeight: 650 })} onClick={() => setMode(next.id, true)}>Next: {next.num} · {next.label} →</button>
          <span style={{ fontSize: 11.5, color: 'var(--text-4)' }}>Your work in this step is kept.</span>
        </div>
      )}
      {(mode === 'visual' || mode === 'launch') && <div style={{ marginTop: 16 }}><FormatReference mood={mood} /></div>}
    </div>
  );
}
window.AdsTab = AdsTab;
})();
