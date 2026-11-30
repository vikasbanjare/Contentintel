# Policy and compliance

**This is a drafting aid, NOT legal advice.** Rules differ by country and change. Every disclaimer below is "suggested, confirm with a lawyer or your compliance team". Say so whenever you hand one over.

Confidence tags: **official** (platform or regulator page read), **practitioner**, **from prior knowledge, confirm before relying**, **not verified**.

## Contents
1. Platform policy that affects copy (Meta, Google)
2. Special ad categories
3. Category table (20 categories, regulated flag, notes)
4. Disclaimer suggestions by category
5. Compliance notes by category
6. General compliance rules
7. Verified vs unverified split (India, US)
8. Risky-phrase patterns the lint script applies
9. How to apply this in the workflow
10. SIP, mutual fund and investment-app ads (India)

## 1. Platform policy that affects copy

**Meta**
- Personal attributes: ads must not assert or imply race, religion, age, sexual orientation, health or medical condition, vulnerable financial status, criminal record and similar (transparency.meta.com/policies/ad-standards, official). "Are you struggling with debt?" implies a financial status: high risk. Meta does not name the phrasing itself, so "Are you..." is risky by inference. Describe the product, not the viewer.
- No shocking, sensational or excessively violent content.
- Health and wellness (updated 2026-07-22): before/after images allowed for general cosmetic procedures only, with 18+ targeting. Prohibited: statements of inferiority about appearance, pinching-fat imagery, and timeframe promises without a disclaimer.
- AI labels: an "AI info" label is applied to images generated or substantially edited with AI tools, including background generation. Resizing and colour correction are not labelled. Photorealistic AI images may be labelled.
- Meta has no text-percentage rule for images any more (placement guidance only).
- Advantage+ text variations can generate up to 5 text variants from your input, so the original must be self-contained and compliant. The claim that Advantage+ also rewrites text inside images came from one practitioner source: **unverified**, do not rely on it.

**Google**
- Editorial: capitalisation, punctuation and symbols, repetition, spacing, spelling, phone numbers in ad text, illegible image text (support.google.com/adspolicy/answer/6021546, official). No numeric thresholds are published. Avoid ALL-CAPS words, "!!", emoji-led headlines, gimmicky spelling.
- Personalised-ad restrictions: health, negative financial status, relationship hardship, abuse/trauma, sexual orientation cannot be targeted and copy should not assume them. Housing, employment and consumer finance are restricted in the US and Canada (support.google.com/adspolicy/answer/143465).
- Gambling: certification, approved countries and responsible-gambling messaging required; policy updated August 2026.
- Financial services, healthcare/medicines and alcohol need extra checks or certification by country.
- Google pages NOT read: alcohol, healthcare, political, trademark, misrepresentation, unacceptable business practices, capitalisation/punctuation sub-pages. Confirm per market before writing claims.

## 2. Special ad categories (Meta)

Financial products and services (absorbed Credit; mandatory in the US since 2025-01-21), Employment, Housing, Social issues/elections/politics. Audience limits apply (no age, gender or ZIP targeting for housing; limited targeting for employment and financial). No social-issue or political ads in the EU (facebook.com/business/help/298000447747885). Official.

## 3. Category table

`regulated = yes` means follow the notes strictly and require a disclaimer (except gaming, alcohol, jobs where the answer is a block or a special category, not a disclaimer).

| Category | Regulated | Keywords that signal it | Notes |
|---|---|---|---|
| ecom: E-commerce / products | no | shop, buy, shipping, delivery, returns, product, store, cart, shoe, bag, gadget | Prices, shipping and returns must be accurate. Avoid "lowest price" or "#1" without proof. |
| fashion: Fashion & apparel | no | dress, shirt, apparel, jeans, saree, kurta, jewel, sneaker | Never imply a body flaw ("hide your belly"). No before/after body framing. |
| beauty: Beauty & skincare | no | skin, serum, cream, makeup, hair, glow, acne, spf | No guaranteed results or timeframes ("erases wrinkles in 7 days"). No medical-condition implication. Before/after only for cosmetic procedures with 18+ targeting. |
| health: Health, fitness & supplements | yes | weight, fitness, gym, supplement, protein, diet, clinic, doctor, therapy, yoga, vitamin | No cure/treat/guaranteed weight-loss claims, no pinching-fat imagery, no personal-attribute copy ("Struggling with belly fat?"). Some health products need Google certification. |
| food: Food, drink & restaurants | no | restaurant, cafe, coffee, meal, pizza, bakery, snack | Alcohol is restricted on both platforms (age gating, country rules). Promotions must be accurate and dated. |
| education: Courses & education | no | course, learn, class, coaching institute, exam, tuition, certification, bootcamp | No income or job guarantees. Accreditation and placement claims need proof. |
| finance: Investing, funds & trading | yes | invest, trading, stock, mutual fund, sip, portfolio, demat, advisory, wealth, pms, etf | Tightly regulated (India: SEBI rules; Meta financial products special ad category; Google financial-services verification by country). No guaranteed, assured or risk-free returns, no cherry-picked performance; a risk disclaimer is expected. |
| loans: Loans, credit cards & BNPL | yes | loan, credit card, emi, bnpl, borrow, lending, nbfc | Name the lender and its regulator status; disclose cost (APR, tenure, fees) where required. No "guaranteed approval" or "no credit check". Meta financial-products category and Google personal-loans policy apply. |
| insurance: Insurance | yes | insurance, policy, premium, term plan, life cover, ulip, claim settlement | Show insurer and registration details; no guaranteed bonuses or returns (especially unit-linked plans); claim-settlement figures need a source and year. |
| crypto: Crypto & digital assets | yes | crypto, bitcoin, ethereum, nft, token, blockchain, web3, defi | Heavily restricted on both platforms (licences by country). Never promise profit; always show the risk warning. India: the ad-standards body requires a specific risk disclaimer for virtual digital assets. |
| gaming: Gaming, betting & fantasy | yes | betting, casino, poker, rummy, fantasy, real money, lottery | Restricted or banned by country. India: advertising online money games is prohibited (Online Gaming Act 2025). Do not generate such ads for India. |
| alcohol: Alcohol & tobacco | yes | whisky, vodka, beer, wine, liquor, cigarette, vape, tobacco | Restricted by country with age gating. India: direct alcohol/tobacco advertising prohibited; surrogate advertising is policed. |
| realestate: Real estate & housing | yes | apartment, flat, villa, property, rent, bhk, plot, home loan | Meta housing special ad category: no age, gender or ZIP targeting. No discriminatory or exclusionary language. |
| jobs: Jobs & hiring | yes | hiring, job, vacancy, career, recruit | Meta employment special ad category: limited targeting. No age, gender or other discriminatory preferences in copy. |
| saas: SaaS, apps & software | no | app, software, saas, platform, tool, dashboard, free trial | Free-trial and pricing terms must be visible. "#1" or "best" needs a named source. |
| b2b: B2B services & agencies | no | agency, consulting, leads, enterprise | Case-study numbers need a source. No "guaranteed leads" or "guaranteed ROI". |
| local: Local business & services | no | salon, plumber, repair, near, clinic, cleaning, dentist, spa | Location, hours and availability claims must be accurate. |
| travel: Travel & hospitality | no | hotel, trip, tour, flight, resort, holiday, booking | Price, availability and dates must be accurate and current. |
| creator: Creator, coaching & info products | no | coach, mentor, ebook, masterclass, webinar, cohort | Income claims and "secret system" framing get disapproved unless provable. Use real, typical outcomes only. |
| other | no | - | Apply the universal platform rules only. |

Detecting the category: match the brief against the keyword column; the most hits wins. If nothing matches, use `other` and ask the user to confirm. When two categories fit (a supplement for a gym), apply BOTH sets of notes.

## 4. Disclaimer suggestions (suggested, confirm with a lawyer)

Offer these as editable starting points, each with its note. Never present them as approved wording. Fill every [bracket] before use; an unfilled bracket is a red flag.

| Category | Suggested wording | Note |
|---|---|---|
| finance | "Mutual fund investments are subject to market risks, read all scheme related documents carefully." | Standard SEBI-style mutual fund wording (India). Practitioner-confirmed; older SEBI circulars use different wording. |
| finance | "Investments in securities market are subject to market risks. Read all related documents carefully before investing." | Common wording for securities (India). |
| finance | "Past performance is not indicative of future returns." | Widely used; also expected by US regulators. |
| loans | "Loan approval is at the lender's sole discretion. Terms and conditions apply." | Generic. Add lender name, APR, tenure and fees where required. |
| loans | "Lender: [name], RBI-regulated. APR [x]%, tenure [a-b] months, processing fee [x]%. T&C apply." | Template: fill every bracket. |
| insurance | "Insurance is the subject matter of solicitation." | Standard India insurance line (from prior knowledge, confirm). |
| insurance | "Unit-linked plans do not offer guaranteed or assured returns; investment risk is borne by the policyholder." | For unit-linked products. |
| crypto | "Crypto products and NFTs are unregulated and can be highly risky. There may be no regulatory recourse for any loss from such transactions." | India ad-standards wording for virtual digital assets; confirm the current text and size/duration rules. |
| health | "Results may vary. Consult your doctor before use." | Generic safe line. |
| health | "These statements have not been evaluated by the Food and Drug Administration. This product is not intended to diagnose, treat, cure, or prevent any disease." | US dietary-supplement structure/function wording only. |
| beauty | "Results may vary from person to person." | Generic. |
| education | "Results are not guaranteed. Individual results vary." | Generic. In India coaching ads must also disclose rank, name, course and duration next to student photos. |
| creator | "Results are not guaranteed. Individual results vary and are not typical." | Generic income/outcome disclaimer. |
| realestate | "RERA Reg. No. [add number]. Visit [state RERA website]. Images are for representation only. T&C apply." | Template: India requires the project's RERA registration number in ads. |
| ecom | "T&C apply. Offer valid till [date] or while stocks last." | For offers and discounts. |
| food | "Images are for representation only." | Generic. |
| saas | "Cancel anytime. Free trial terms apply." | Replace with your real trial/cancellation terms. |

Where to put it: Meta primary text (so it shows before "See more" when required) and/or as small print on the image. On 9:16 placements, put image small print above the bottom 40% of the frame. Same language as the claim, as prominent as the claim it qualifies, never contradicting the claim.

## 5. Compliance notes by category (shown with the category rules)

- finance: Disclaimer expected in the ad itself, as prominent as the claim. Registered intermediaries should show their registration number. Meta: financial products special category (limited targeting). Google: financial-services verification by country.
- loans: Name the lender and show regulator status. Disclose APR, tenure and fees where required. Google personal-loans policy and Meta special category apply.
- insurance: Show insurer and registration details. Claim-settlement or ranking claims need a source and a year.
- crypto: Meta and Google need prior approval or licences by country. Show the risk warning; never promise profit.
- health: Meta: no before/after body imagery, no unrealistic weight-loss results, no implied health conditions. Google: healthcare and medicines policy; prescription-drug ads barred in most countries. India: remedies for certain listed conditions restricted; supplements and Ayurvedic claims need approvals.
- beauty: Before/after only for cosmetic procedures with 18+ targeting on Meta. No guaranteed timeframes.
- education: India coaching-ad rules (2024): no guaranteed selection, job or rank; disclose rank, name, course and duration next to student photos; written consent for testimonials; disclaimers as prominent as the claim.
- realestate: India: RERA registration number and state RERA website. Meta housing category: no age, gender or ZIP targeting.
- jobs: Meta employment category: limited targeting. No upfront fees; no fake or guaranteed jobs.
- gaming: India: advertising online money games prohibited (Online Gaming Act 2025). Non-money games need ASCI-style responsible-play messaging.
- alcohol: India: direct alcohol/tobacco advertising prohibited; surrogate advertising policed.
- ecom: "Free", "guaranteed", "best" and strike-through prices need a real basis and conditions on the ad or landing page.

## 6. General compliance rules

- Disclaimers must be inside the ad, in the same language, and as prominent as the claim they qualify.
- Meta: keep required info visible without tapping "See more"; keep the bottom of Reels and Stories free of text when the ad carries disclaimers.
- Google: required disclosures must be in the ad text or easy to find on the landing page. Descriptions are 90 characters, so the full text usually lives on the landing page.
- Influencer, creator and testimonial ads must disclose the paid relationship. Photorealistic AI-generated images may be labelled "AI info" by Meta.
- Never invent proof, reviews, prices, awards or guarantees.

## 7. Verified vs unverified split

**Verified on official or regulator sources**
- India coaching ads (CCPA 2024 guidelines): no guaranteed selection, job or rank claims; no false urgency; rank, name, course and duration disclosed beside student photos; written consent for testimonials; disclaimers prominent and in the same font as the claim. Source: ccpa.doca.gov.in, PIB PRID=2073013.
- India online money gaming: Promotion and Regulation of Online Gaming Act 2025, s.6 prohibits advertising online money games (meity.gov.in). The workflow refuses to generate gaming ads when the market is India.
- Meta special ad categories (financial products and services, employment, housing, social issues/politics); financial category mandatory for US advertisers from 2025-01-21.
- Standard Indian mutual fund line (practitioner-confirmed; older SEBI circulars differ).

**From prior knowledge, confirm before relying**
- RERA number in real-estate ads.
- Insurance line "Insurance is the subject matter of solicitation."
- ASCI risk disclaimer for crypto / virtual digital assets.
- RBI digital-lending ad content (lender name, APR, fees).
- FSSAI, AYUSH and Drugs and Magic Remedies Act limits on health claims (54 listed conditions).
- ASCI/CCPA influencer disclosure rules and Consumer Protection Act 2019 penalties.
- FTC endorsement and earnings-claim rules (US).
- Meta/Google placement of disclosures (visible without "See more"; Google needs disclosures in the ad or an easy-to-find landing page).

**Not verified at all**
- Google India financial and crypto certification specifics; Meta/Google 2026 healthcare changes.
- IRDAI 2026 advertisement regulation text.
- India synthetic-media labelling rule (final text and thresholds).
- Whether SEBI finfluencer rules bind non-regulated advertisers.

When the user's market is not India, say that the India-specific rules are not the governing ones and point to the regulator for their market (FTC/FDA in the US, ASA/FCA in the UK, etc.) without inventing specifics.

## 8. Risky-phrase patterns (what `scripts/ads_lint.py` flags)

General (any category): medical or miracle claim (cures/treats/heals/miracle/instant results) red; "lose N kg/lbs/inches" red; income claim "earn/make $N a day/week/month" red; personal attribute "your body/weight/skin/debt/bank/health/salary/income/age/finances/credit score" red; "are you / do you / have you / struggling with / tired of / suffering from" yellow; guarantee yellow; superlatives (best, #1, top-rated, cheapest, lowest price) yellow; before/after yellow; repeated punctuation yellow; all-caps word of 4+ letters yellow; "click here" yellow; sensational wording (shocking, you won't believe, doctors hate) yellow.

Category rules: finance (guaranteed/assured/risk-free/double your money red; "N% returns" yellow), loans (guaranteed approval, no credit check, no documents, instant loan red), insurance (guaranteed bonus/returns red), crypto (guaranteed, risk-free, get rich, can't lose, Nx, to the moon red), health (cure/prevent/treat/reverse/heal red; listed conditions, "100% safe", "no side effects", "doctor recommended" yellow), beauty (fairness, skin lightening, permanent removal, "anti-ageing in N days" yellow), education (guaranteed selection/placement/job/rank red; limited-seats urgency yellow), creator (income claims red), real estate (guaranteed appreciation/rental red), gaming and alcohol (red in India).

Missing-disclaimer yellow in regulated categories; unfilled [brackets] in a disclaimer red; missing RERA yellow.

## 9. How to apply this in the workflow

1. Detect or ask the category and market before writing. Block, not soften, banned category + market combinations (gaming/betting in India): explain and stop.
2. Write mechanism-led copy that needs no unprovable claim. A slightly weaker approvable concept beats a strong one that gets disapproved.
3. After writing, run `scripts/ads_lint.py` with `--category` and `--market` and fix every red item.
4. Add the disclaimer (editable suggestion, with the lawyer caveat) and keep it out of "See more".
5. In the report, label what is official versus suggested.

## 10. SIP, mutual fund and investment-app ads (India)

Most of this comes from prior knowledge, not from regulator pages read in this project. Treat it as a checklist of things to confirm with a lawyer or the platform's financial-services verification, not as settled rules. Confidence tags: [verified] read on a primary source, [practitioner] consistent in industry write-ups, [knowledge] prior knowledge, [unverified] not confirmed.

- **Disclaimer.** The standard mutual fund line, "Mutual fund investments are subject to market risks, read all scheme related documents carefully." [practitioner]. For securities more broadly a similar line is common [knowledge]. It must sit inside the ad, in the same language, and be as prominent as the claim it qualifies.
- **Return figures.** Never promise or imply assured, guaranteed or risk-free returns [knowledge; the app blocks them]. If you quote a past return, give the period and the source and add "past performance is not indicative of future returns" [practitioner]. Do not cherry-pick the best window.
- **Who may advertise what.** Distributing mutual funds, giving investment advice and running portfolio or algorithmic services each sit under different registrations in India (for example a distributor registration, a registered investment adviser or research analyst registration) [knowledge, unverified in detail]. Ask the user which applies and put the registration number in the ad where the rules require it. If they cannot say, do not write copy that implies advice.
- **Influencers.** Regulated entities should not use unregistered finfluencers to promote products, and paid relationships must be disclosed [knowledge].
- **Platforms.** Meta treats financial products and services as a special ad category with limited targeting [verified on Meta's help page]. Google requires financial-services verification by country [verified that it exists; India specifics not read].
- **Social proof.** "2 lakh investors" and similar counts are claims: use them only with a source and date from the user, and never as a performance signal.
- **Safe copy pattern.** Lead with the mechanism and the minimum ("Start a SIP from Rs 500 a month"), state the risk line, avoid outcome promises, and send the detail to the landing page.
