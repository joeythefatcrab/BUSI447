/* BUSI 447 final-exam content, units 16-20: risk management, governance & pay, M&A (process/evidence, valuation), restructuring. */
window.UNITS = window.UNITS || [];
window.EXTRA = window.EXTRA || {};
var fig = window.fig;

window.UNITS.push({
  id: "u16",
  num: 16,
  title: "Risk management",
  blurb: "Why hedge if investors can diversify, who gains, and how to design a partial hedge.",
  source: "Risk Management deck · National Nickel · Delta · Practice final 1D",
  lesson: [
    { h: "The puzzle", html: `
<p>Think of a stock's return as market-wide factors plus firm-specific noise. Investors <b>diversify the firm-specific part away</b> at no cost. So lowering a firm's volatility, by itself, does nothing for a diversified investor.</p>
<p>Worse, lower volatility mostly helps the <b>debtholders</b>. Equity is a call option on the firm's assets, and calls lose value when volatility falls. So a hedge that cuts risk without raising expected cash flow just moves value from equity to debt.</p>
<div class="f">Hedging adds value only if it raises expected cash flows, by avoiding a real cost.</div>` },
    { h: "Five ways hedging creates value", html: `
<ol>
<li><b>Taxes (convexity).</b> Losses don't fully offset gains (carryforwards lose time value), so volatile income pays more tax on average. <i>Class:</i> pre-tax 100 or −20, t = 40%, no credit for losses → expected after-tax 20. Hedged at 35 → 35 × 0.6 = 21. Hedge.</li>
<li><b>Financial distress costs.</b> Remove the states where the firm can't pay its debt. That also lets the firm carry more debt (more tax shield) for the same distress risk. <i>Microtonics:</i> debt 100; only the weak-yen + weak-US state (95) defaults; hedged, every state is ≥ 110.</li>
<li><b>Capital planning.</b> Firms prefer internal cash, and changing investment plans is costly, so hedging keeps money available for good projects.</li>
<li><b>Compensation and evaluation.</b> Hedging removes noise managers can't control.</li>
<li><b>Better decisions.</b></li>
</ol>
<p><b>Evidence:</b> Allayannis &amp; Weston (2001): firms with foreign sales that hedge currency risk have <b>4–5% higher Tobin's Q</b>.</p>
<p><b>Who gains when the hedge is set up after the debt is issued?</b> Debt. That's why firms must <b>commit to hedge before borrowing</b> (a covenant or board policy), so lenders charge less and shareholders get the gain.</p>` },
    { h: "Designing the hedge: partial, not full", html: `
<p>When cash flows and investment opportunities move together (an oil firm has more cash <i>and</i> more drilling projects when oil is high), a full hedge strips cash out of exactly the states where you need it. Hedge the <b>costly tail</b> and keep the upside.</p>
<p><b>National Nickel:</b> 1M lb a year for 3 years, cost $6/lb, interest $11M/yr, restart exploration ($20M) if nickel tops $35. A full forward hedge at $24 locks in $18M a year, leaving only $7M after interest, too little to restart if nickel hits $40. Buying <b>$20 puts at $2</b> floors cash at (20 − 6 − 2) × 1M = $12M > $11M interest, and keeps the upside.</p>
<p><b>Delta (2026):</b> fuel is ~30% of costs. A move from $2.00 to $2.50 a gallon cuts EBITDA from $4.65B to $2.65B (margin 15% → 8.5%) and interest coverage from 4.65× to 2.65×, right at a 2.6× covenant. But a full hedge hurts if fuel falls and unhedged rivals cut fares. Answer: a <b>collar on ~60%</b> of fuel (buy $2.25 calls, sell $1.75 puts) or swaps on 60%.</p>
<p><b>Metallgesellschaft (1993):</b> sold heating oil at fixed prices for 10 years and "hedged" with rolling short-term futures. When oil fell, margin calls drained cash: losses over $1.3B. Lesson: mismatched maturities and ignored liquidity risk.</p>
<div class="tblwrap"><table class="mini"><tr><th>You are…</th><th>Lock in</th><th>Insure</th></tr>
<tr><td>A producer (sell the commodity)</td><td>Sell forwards</td><td>Buy puts (price floor)</td></tr>
<tr><td>A buyer (use it as an input)</td><td>Buy forwards / swaps</td><td>Buy calls (price cap)</td></tr>
<tr><td>Either, cheaper</td><td colspan="2">Collar: a price band (buyer: long call + short put)</td></tr></table></div>` }
  ],
  cards: [
    { q: "Why doesn't lowering volatility alone create value?", a: "Investors diversify firm-specific risk for free, and lower volatility mainly transfers value to debt (equity is a call)." },
    { q: "When does hedging create value?", a: "Only when it raises expected cash flow by avoiding real costs: distress, convex taxes, underinvestment, noisy pay." },
    { q: "Convex taxes", a: "Losses don't fully offset gains, so volatile income pays more tax on average. Smoothing income lowers expected taxes." },
    { q: "Who gains from a hedge put on after debt is issued?", a: "Debtholders. Equity can lose. So commit to hedging before borrowing (covenant)." },
    { q: "Practice final 1D answer", a: "Unhedged 0.5(150) + 0.5(90 − 20) = 110; hedged 120 (+10 = avoided distress). D 85 → 100, E 25 → 20." },
    { q: "Why partially hedge?", a: "Cash flows and investment opportunities move together, or competitors don't hedge. Hedge the tail, keep the upside." },
    { q: "National Nickel solution", a: "Buy $20 puts at $2: floor (20 − 6 − 2) = $12M > $11M interest, upside kept. Full forward hedge left too little to restart." },
    { q: "Delta's recommended hedge", a: "Collar on ~60% of fuel (buy $2.25 calls, sell $1.75 puts) or swaps on 60%." },
    { q: "Metallgesellschaft lesson", a: "Rolling short-term futures against 10-year fixed-price sales: maturity mismatch + margin calls → >$1.3B loss." },
    { q: "Allayannis & Weston (2001)", a: "Currency hedgers have 4–5% higher Tobin's Q." },
    { q: "Producer vs buyer insurance", a: "Producer buys puts (floor). Buyer buys calls (cap). Collar = cheaper band." }
  ],
  quiz: [
    { q: "Debt face 100. Assets will be 150 or 90 (½ each); default costs 20. A free hedge locks assets at 120. Value created by hedging?", c: ["0", "10", "20", "30"], a: 1, why: "Unhedged 0.5(150) + 0.5(70) = 110; hedged 120; gain = expected distress cost 0.5 × 20." },
    { q: "Debt face 100. Assets will be 150 or 90 (½ each); default costs 20. A free hedge locks assets at 120. What happens to equity value when it hedges?", c: ["Rises from 20 to 25", "Falls from 25 to 20", "Unchanged", "Falls to 0"], a: 1, why: "Unhedged E = 0.5 × 50 = 25; hedged E = 120 − 100 = 20. Debt goes from 85 to 100." },
    { q: "Pre-tax income 100 or −20 (½ each), t = 40%, losses get no tax credit. Hedged income 35. Expected after-tax income unhedged vs hedged?", c: ["24 vs 21", "20 vs 21", "40 vs 35", "12 vs 21"], a: 1, why: "Unhedged: 0.5 × 60 + 0.5 × (−20) = 20. Hedged: 35 × 0.6 = 21." },
    { q: "An airline wants protection against rising fuel prices but wants to benefit if they fall, at low cost. Best fit?", c: ["Sell fuel futures", "Buy puts on fuel", "A collar: buy calls, sell puts", "Do nothing"], a: 2, why: "Calls cap the cost; selling puts pays for the calls." },
    { q: "Why might an oil producer deliberately hedge only part of its output?", c: ["Hedging is illegal above 50%", "Its investment opportunities rise with oil prices, so it wants cash in high-price states", "Futures are always overpriced", "It wants more volatility for debtholders"], a: 1, why: "Cash flows and opportunities are positively correlated." },
    { q: "What was the core mistake at Metallgesellschaft?", c: ["Not hedging at all", "Hedging long-term commitments with short-term futures, then facing margin calls it couldn't fund", "Hedging with options", "Over-hedging currency risk"], a: 1, why: "Maturity mismatch plus ignored liquidity risk." }
  ]
});

window.UNITS.push({
  id: "u17",
  num: 17,
  title: "Corporate governance and executive pay",
  blurb: "Manager–shareholder conflicts, governance mechanisms and why they fail, and how to design pay.",
  source: "Governance & Executive Compensation deck · Edmans–Gosling–Jenter · Practice final 1E",
  lesson: [
    { h: "The conflict and the failures", html: `
<p>Managers don't always maximize value: they <b>over-invest</b> and build empires, focus on the <b>short term</b>, are more <b>risk-averse</b> than diversified shareholders (they can lose their jobs), and may <b>shirk</b>. Governance is the system that aligns them with shareholders.</p>
<p><b>Failures:</b> Enron (no board oversight of off-balance-sheet entities; auditor Arthur Andersen not independent), Tyco (Kozlowski charged the firm for half of a $2M party; the $6,000 shower curtain), Monster Worldwide (option <b>backdating</b>), FTX ("never… such a complete failure of corporate controls").</p>
<p><b>Responses:</b> <b>Sarbanes-Oxley (2002)</b>: auditor independence, CEO/CFO certification of financials, more SEC power. <b>Dodd-Frank (2010)</b>: Say-on-Pay votes, independent compensation committees, clawbacks, proxy access.</p>` },
    { h: "Mechanisms, and why each can fail", html: `
<div class="tblwrap"><table class="mini">
<tr><th>Mechanism</th><th>Why it can work</th><th>Why it can fail</th></tr>
<tr><td><b>Board</b> (internal)</td><td>Outside directors fire bad CEOs more (Weisbach 1988)</td><td>CEOs pick "independent" directors; only 62% of boards are socially independent (Hwang &amp; Kim 2009)</td></tr>
<tr><td><b>Pay</b> (internal)</td><td>Ties wealth to value</td><td>Rewards luck; can be gamed (backdating)</td></tr>
<tr><td><b>Institutions</b> (external)</td><td>Top 10 own ~50% of the market</td><td>Big 3 index funds have unclear preferences and little incentive to monitor each firm</td></tr>
<tr><td><b>Takeover threat</b> (external)</td><td>Bad managers get bought out</td><td>Antitakeover defenses; big firms are hard to buy</td></tr>
<tr><td><b>Say-on-Pay</b> (external)</td><td>Barry (2024): pay −6.6%, firm value +2.4%</td><td>Advisory only; &gt;90% average support, only ~7% of votes fail</td></tr>
</table></div>
<p>Barry's key point: Say-on-Pay works through the <b>threat</b> of failing. Boards set pay knowing a failed vote costs directors their seats, so the high pass rate doesn't mean it's toothless.</p>` },
    { h: "Designing pay, and why it's so high", html: `
<p>The question is <b>how</b> to pay, not how much. A simple contract W = a + bR: a fixed salary alone doesn't stop over-investment; all stock with a risk-averse CEO makes them under-invest. The salary insures; the stake aligns.</p>
<p><b>Restricted stock vs options:</b> for a <b>mature, cash-rich</b> firm, use restricted stock. The risk is wasted cash and empire building, and stock keeps value in bad states, so it gives a risk-averse CEO more incentive per dollar without rewarding gambling. For a <b>young biotech</b>, options: you <i>want</i> risk-taking, and options conserve cash.</p>
<p><b>Why is CEO pay so high?</b> (Edmans, Gosling &amp; Jenter)</p>
<ul>
<li><b>Efficient view:</b> talent is scarce and firms are huge. 1% of a $10bn firm is $100M. Pay rose about 6× from 1980 to 2000, as firm size did.</li>
<li><b>Rent-extraction view:</b> CEOs control boards (Bebchuk). But governance got <i>stronger</i> while pay rose, so this explains individual cases, not the trend.</li>
<li><b>Their survey:</b> boards care most about attracting and retaining the right CEO; investors care most about incentives. Boards think cutting pay by ⅓ would get a worse, less motivated CEO; investors largely disagree. CEOs are motivated mainly by <b>intrinsic motivation, reputation, fairness and recognition</b>, not marginal dollars. The authors call it a genuine disagreement, not just an agency problem.</li>
</ul>` }
  ],
  cards: [
    { q: "Four manager–shareholder conflicts", a: "Over-investment/empire building, short-termism, risk aversion, moral hazard (shirking)." },
    { q: "Sarbanes-Oxley (2002)", a: "Auditor oversight and independence, CEO/CFO certification, more SEC power, stricter listing rules." },
    { q: "Dodd-Frank (2010)", a: "Say-on-Pay, independent comp committees, clawbacks, proxy access." },
    { q: "Why boards can fail", a: "CEOs influence director selection; only 62% of boards are conventionally and socially independent (Hwang & Kim)." },
    { q: "Why institutional investors may fail to monitor", a: "The Big 3 index funds have unclear governance preferences and weak incentives to monitor each firm." },
    { q: "Barry (2024) on Say-on-Pay", a: "Lowers CEO pay 6.6% and raises firm value 2.4%, through the ex-ante threat of a failed vote." },
    { q: "Restricted stock vs options", a: "Mature cash-rich firm → restricted stock (no reward for gambling, keeps value in bad states). Risky biotech → options (want risk-taking)." },
    { q: "Efficient explanation for high CEO pay", a: "Scarce talent × huge firms: 1% of $10bn = $100M." },
    { q: "Problem with the rent-extraction explanation", a: "Governance got stronger over 40 years while pay rose." },
    { q: "Edmans–Gosling–Jenter: what motivates CEOs?", a: "Intrinsic motivation, reputation, fairness and recognition more than marginal incentives." },
    { q: "Practice final 1E iii: why do boards and investors disagree on cutting pay?", a: "Fairness/intrinsic motivation; attraction/retention vs incentives (75% of CEOs promoted internally); different information." }
  ],
  quiz: [
    { q: "Which is an EXTERNAL governance mechanism?", c: ["The board of directors", "Executive compensation", "The threat of a takeover", "The CFO"], a: 2, why: "Market for corporate control comes from outside the firm." },
    { q: "Say-on-Pay votes pass about 93% of the time. Barry (2024) concludes Say-on-Pay is…", c: ["Useless", "Effective, because boards set pay to avoid the cost of a failed vote", "Binding by law", "Only symbolic"], a: 1, why: "Pay falls 6.6% and value rises 2.4% from the ex-ante threat." },
    { q: "A mature, cash-rich consumer firm with a risk-averse CEO should grant…", c: ["Deep out-of-the-money options", "Restricted stock", "Only salary", "Only cash bonuses"], a: 1, why: "Addresses empire building without encouraging gambling." },
    { q: "Why doesn't 'captured boards' explain the 40-year rise in CEO pay?", c: ["Boards are always independent", "Governance strengthened over that period while pay kept rising", "Pay actually fell", "Shareholders set pay directly"], a: 1, why: "Takeovers, activists, independence, Say-on-Pay all grew." },
    { q: "Monster Worldwide's founder admitted to…", c: ["Off-balance-sheet entities", "Backdating option grants to low-price dates", "Insider trading", "Fake revenue"], a: 1, why: "Classic pay-design gaming." },
    { q: "In the Edmans–Gosling–Jenter survey, directors' top goal for CEO pay is…", c: ["Keeping pay low", "Attracting and retaining the right CEO", "Maximizing options", "Matching peer pay exactly"], a: 1, why: "65% rank attraction/retention first; investors prioritize incentives." }
  ]
});

window.UNITS.push({
  id: "u18",
  num: 18,
  title: "M&A: process, theories and evidence",
  blurb: "Deal terms and phases, why mergers create or destroy value, and who actually wins.",
  source: "M&A Introduction and M&A Theories decks",
  lesson: [
    { h: "Terms and process", html: `
<ul>
<li><b>Merger:</b> two firms combine. Statutory (acquirer takes on all assets and liabilities), subsidiary (target becomes a subsidiary), consolidation (both dissolve into a new company).</li>
<li><b>Acquisition:</b> buying control, usually by a <b>tender offer</b> made directly to shareholders. <b>Hostile</b> if the target's board opposes it.</li>
<li><b>Horizontal</b> (same industry, most common), <b>vertical</b> (along the supply chain), <b>conglomerate</b> (unrelated).</li>
<li><b>SPAC:</b> a blank-check company IPOs, then merges with a private firm.</li>
</ul>
<p><b>Ten phases:</b> business plan → acquisition plan (incl. cash vs stock) → search → screen → first contact (confidentiality agreement, term sheet, letter of intent) → negotiation (<b>due diligence</b>) → integration plan → closing (reps &amp; warranties, covenants, indemnification) → <b>integration (most crucial)</b> → evaluation.</p>
<p><b>Due diligence failure:</b> HP paid $10.3B for Autonomy (≈60% premium) in 2011, then took an $8.8B write-down a year later, over $5B tied to accounting fraud.</p>` },
    { h: "Three families of theory", html: `
<div class="tblwrap"><table class="mini">
<tr><th>Theory</th><th>Result</th><th>Examples</th></tr>
<tr><td>Value-increasing</td><td>V<sub>AB</sub> &gt; V<sub>A</sub> + V<sub>B</sub></td><td>Economies of scale and scope, new technology, cross-selling, financial synergies, better management, cutting duplication, market power</td></tr>
<tr><td>Value-decreasing</td><td>V<sub>AB</sub> &lt; V<sub>A</sub> + V<sub>B</sub></td><td>Lost focus, conglomerate opacity, bureaucracy, culture clash, empire building</td></tr>
<tr><td>Value-neutral</td><td>V<sub>AB</sub> = V<sub>A</sub> + V<sub>B</sub>, a transfer</td><td>Hubris: the acquirer overpays, so wealth moves from bidder to target</td></tr>
</table></div>
<p><b>Scale example:</b> price $4, variable cost $2.75, fixed cost $1M. At 1M units, profit is $0.25M. Buy a rival making 0.5M units and run them through your half-empty plant: 1.5M × $1.25 − $1M = $0.875M.</p>` },
    { h: "Who wins? Event-study evidence", html: `
<p>If markets are efficient, the announcement return measures the deal's value. AR = actual − expected return; <b>CAR</b> = the sum over a window like [−1, +1].</p>
<ul>
<li><b>Targets win:</b> +18.5% (1990s), +25.1% (2000s); premiums ≈ <b>45%</b>, higher in cash deals (taxable). Prices run up before announcements (leaks).</li>
<li><b>Bidders ≈ 0</b>, rarely very positive. Better when the target is <b>private</b> or a subsidiary, the bidder is small, the target is small, the deal is in <b>cash</b>, early in a merger wave, or the bidder is cash-rich.</li>
<li><b>Combined:</b> +1–2% on average.</li>
<li><b>Large stock deals destroy value:</b> paying with stock signals management thinks its shares are overvalued, and overpaying in stock dilutes existing holders. <b>AOL–Time Warner</b> (2000, $165B all stock) lost about $200B.</li>
<li><b>Moeller, Schlingemann &amp; Stulz:</b> acquirers lost $216B in 1991–2001, driven by the largest deals.</li>
<li><b>Hubris:</b> winners of close bidding contests underperform losers by 50% over 3 years (Malmendier, Moretti &amp; Peters 2012).</li>
<li><b>SPACs:</b> lose ~20% in 6 months after merging; only $5.70 of net cash per $10 share.</li>
</ul>
<p><b>Examples:</b> Marathon −9% / Andeavor +18%; IBM −4.1% / Red Hat +45.4%; AbbVie −16.3% / Allergan +25.3%. <b>P&amp;G–Gillette (2005)</b>: $57B in stock at an 18% premium; Gillette +12.9%, P&amp;G −2.1%; a $22B buyback offset the dilution; combined value +$2.8B.</p>` }
  ],
  cards: [
    { q: "Merger vs acquisition", a: "Merger combines firms (statutory, subsidiary, consolidation). Acquisition buys control, usually by tender offer; hostile if the board opposes." },
    { q: "Most crucial M&A phase", a: "Post-closing integration: synergies are won or lost there." },
    { q: "HP–Autonomy lesson", a: "Due diligence failure: $10.3B purchase, $8.8B write-down a year later (>$5B fraud)." },
    { q: "Value-increasing theories", a: "Scale/scope, technology, cross-selling, financial synergies, better management, cutting redundancy, market power." },
    { q: "Hubris theory", a: "Value-neutral: overpaying transfers wealth from bidder to target." },
    { q: "CAR", a: "Cumulative abnormal return: sum of (actual − expected) returns over the event window." },
    { q: "Target announcement returns and premium", a: "+18.5% (90s), +25.1% (00s); premiums ≈ 45%." },
    { q: "When do bidders do better?", a: "Private/subsidiary targets, small bidders, small targets, cash deals, early in the wave, cash-rich bidders." },
    { q: "Why do large stock deals destroy value?", a: "Paying in stock signals the bidder's shares are overvalued (adverse selection), plus dilution from overpaying." },
    { q: "Malmendier, Moretti & Peters (2012)", a: "Winners of close bidding contests underperform losers by 50% over 3 years: hubris." },
    { q: "Moeller, Schlingemann & Stulz", a: "Acquirers lost $216B in 1991–2001, driven by the largest deals." },
    { q: "P&G–Gillette", a: "$57B stock deal, 18% premium; Gillette +12.9%, P&G −2.1%; $22B buyback offset dilution; combined +$2.8B." }
  ],
  quiz: [
    { q: "On average, around merger announcements…", c: ["Bidders gain 20%, targets lose", "Targets gain 20–25%, bidders roughly break even", "Both lose", "Both gain about 10%"], a: 1, why: "Premiums transfer most of the synergies to targets." },
    { q: "Which deal is most likely to earn a positive bidder return?", c: ["A large public target paid in stock", "A private target paid in cash by a small bidder", "A bidding war for a large public firm", "A merger of equals at the peak of a wave"], a: 1, why: "Private targets, cash, small bidders all help." },
    { q: "Paying for an acquisition in stock tends to lower the bidder's price because…", c: ["Stock deals are taxable", "It signals management thinks its shares are overvalued", "Stock deals take longer", "Stock is more expensive to issue than debt"], a: 1, why: "Adverse selection: managers know more." },
    { q: "Under the hubris theory, a merger…", c: ["Creates value", "Destroys value", "Leaves combined value unchanged but transfers wealth from bidder to target", "Has no effect on anyone"], a: 2, why: "Overpayment is a transfer." },
    { q: "Target prices often rise before the announcement. Most likely reason?", c: ["Random noise", "Information leakage", "Index rebalancing", "Short covering"], a: 1, why: "The run-up suggests the news leaks." },
    { q: "Why might cash-deal premiums be higher than stock-deal premiums?", c: ["Cash is riskier", "Cash deals are taxable to target holders at closing", "Cash deals have no synergies", "Regulators require it"], a: 1, why: "Target shareholders want compensation for capital-gains tax." }
  ]
});

window.UNITS.push({
  id: "u19",
  num: 19,
  title: "M&A valuation",
  blurb: "Synergies and who captures them, cash vs stock deals, EPS accretion, and EV to equity.",
  source: "M&A Valuation deck · Practice final Q2",
  lesson: [
    { h: "The NPV of a merger", html: `
<div class="f">Synergies = V<sub>AB</sub> − V<sub>A</sub> − V<sub>B</sub> &nbsp;·&nbsp; Premium = price − V<sub>B</sub> &nbsp;·&nbsp; NPV<sub>bidder</sub> = synergies − premium</div>
<p>The synergies are the whole pie. The price decides how it's split: the target's holders get the premium, the bidder's holders get the rest. The <b>maximum</b> the bidder should pay is V<sub>B</sub> + synergies.</p>
<p><b>Class example:</b> A is worth 2,000 (100 shares at $20), B is worth 400 (40 shares at $10), V<sub>AB</sub> = 3,000, price 750. Synergies = 600; B's holders get 350; A's holders get 250, so A's price rises to 2,250/100 = <b>$22.50</b>.</p>` },
    { h: "Cash vs stock: counting the new shares", html: `
<p><b>Cash deal:</b> the bidder's price after the deal = (V<sub>A</sub> + NPV<sub>bidder</sub>)/n<sub>A</sub>.</p>
<p><b>Stock deal:</b> the target's holders must end up owning enough of the <i>combined</i> firm to be worth the price.</p>
<div class="f">x = price ÷ V<sub>AB</sub> &nbsp;→&nbsp; N = x · n<sub>A</sub>/(1 − x) &nbsp;→&nbsp; P = V<sub>AB</sub>/(n<sub>A</sub> + N)</div>
<p><b>Check:</b> N × P should equal the price. The naive count (price ÷ the bidder's <i>old</i> share price) issues too many shares, because the bidder's price rises once the synergies are counted.</p>
<p>Class example in stock: 750/22.50 = 33.33 shares, so A's holders own 75% and B's 25%. Same wealth as the cash deal.</p>` },
    { h: "EPS accretion is not value", html: `
<p>A deal is <b>accretive</b> if the bidder's EPS rises. That happens mechanically whenever you buy earnings at a lower P/E than the P/E at which you issue your shares, with or without synergies. The market just assigns the combined firm a lower P/E.</p>
<p><b>Practice final Q2(E):</b> EPS goes from $2.00 to 127/61.69 = $2.06, accretive only because Seller's P/E (11.1) is below Bidder's (15). The deal creates value because of its $40M NPV. <b>Rau &amp; Vermaelen (1998):</b> EPS effects don't predict long-run returns. <b>Andrade (1999):</b> accretive deals do only slightly better; spend the effort on paying a fair price and integration.</p>` },
    { h: "Valuation methods and EV to equity", html: `
<ul>
<li><b>Comparable companies:</b> MV<sub>T</sub> = VI<sub>T</sub> × (MV<sub>C</sub>/VI<sub>C</sub>). Equity multiples (P/E, P/B, P/S) or enterprise multiples (V/EBITDA, V/sales). Simple, but comparables differ.</li>
<li><b>Precedent transactions:</b> multiples from recent deal prices. Already include a control premium; truly comparable deals are rare.</li>
<li><b>Break-up, liquidation, replacement cost:</b> asset-based. Liquidation fits distressed deals; replacement cost fits tangible businesses (refineries).</li>
<li><b>DCF:</b> FCF = NOPAT + Dep − CapEx − ΔNWC; terminal value FCF<sub>T</sub>(1 + g)/(r − g).</li>
<li><b>Football field:</b> plot all the ranges and triangulate.</li>
</ul>
<div class="f">Equity = EV − debt + excess cash + non-operating assets − non-operating liabilities</div>
<p><b>Class:</b> EV 104 + cash 3 + unused licenses 4 − litigation 2.5 − debt 15 = 93.5 → ÷ 2M shares = <b>$46.75</b>.</p>` }
  ],
  cards: [
    { q: "Synergies", a: "V_AB − V_A − V_B." },
    { q: "NPV to the target and to the bidder", a: "Target: premium = price − V_B. Bidder: synergies − premium." },
    { q: "Maximum price the bidder should pay", a: "V_B + synergies." },
    { q: "Shares to issue in a stock deal", a: "x = price/V_AB, N = x·n_A/(1 − x); check N × post price = price." },
    { q: "Why does the naive share count overpay?", a: "It uses the bidder's old price; the price rises once the synergies are in, so fewer shares are needed." },
    { q: "When is a stock deal EPS-accretive?", a: "When the P/E paid for the target is below the P/E at which the bidder issues shares, regardless of synergies." },
    { q: "Is EPS accretion value creation?", a: "No. Value = synergies − premium. Rau & Vermaelen: EPS effects don't predict returns." },
    { q: "Practice final Q2 key numbers", a: "FCF 24 → V 300; at g = 4% → 400; synergies 100; cash 360 → NPV 40; stock N = 11.69M at $30.80; EPS 2.06." },
    { q: "EV to equity", a: "EV − debt + excess cash + non-operating assets − non-operating liabilities (pensions, litigation)." },
    { q: "Precedent transactions vs comps", a: "Precedents use deal prices, so they include a control premium; good comparable deals are rare." },
    { q: "Football field", a: "Chart of value ranges from comps, precedents, DCF and 52-week range, to triangulate." }
  ],
  quiz: [
    { q: "A is worth $2,000 (100 shares), B $400. Combined with synergies: $3,000. A pays $750 cash. What is A's NPV?", c: ["$600", "$350", "$250", "$100"], a: 2, why: "Synergies 600 − premium 350 = 250." },
    { q: "A is worth $2,000 (100 shares), B $400; combined with synergies $3,000. A pays $750 in stock. How many new shares does A issue?", c: ["37.5", "33.33", "25", "40"], a: 1, why: "A's post price = 2,250/100 = 22.50; 750/22.50 = 33.33 (or x = 0.25 → N = 33.33)." },
    { q: "Bidder: 50M shares at $30 ($1,500M). Combined value $1,900M. Offer $360M in stock. Shares issued?", c: ["12.00M", "11.69M", "10.00M", "18.95M"], a: 1, why: "x = 360/1,900 = 0.1895; N = 0.1895 × 50/0.8105 = 11.69M." },
    { q: "Seller's standalone FCF next year is 24, growing 2% forever, r = 10%. Its value?", c: ["240", "300", "400", "200"], a: 1, why: "24/(0.10 − 0.02) = 300." },
    { q: "Synergies raise Seller's growth to 4%. Value to Bidder and synergies?", c: ["400 and 100", "350 and 50", "600 and 300", "400 and 0"], a: 0, why: "24/0.06 = 400; 400 − 300 = 100." },
    { q: "A deal raises the bidder's EPS. This shows…", c: ["The deal creates value", "Nothing about value by itself; the bidder may simply have bought earnings at a lower P/E", "The bidder overpaid", "Synergies are large"], a: 1, why: "Accretion is arithmetic; value is synergies minus premium." },
    { q: "EV $104M, debt $15M, excess cash $3M, litigation PV $2.5M, unused licenses $4M, 2M shares. Price per share?", c: ["$44.50", "$46.75", "$52.00", "$41.25"], a: 1, why: "104 − 15 + 3 + 4 − 2.5 = 93.5 → $46.75." }
  ]
});

window.UNITS.push({
  id: "u20",
  num: 20,
  title: "Divestiture and restructuring",
  blurb: "Spin-offs, carve-outs and sales, how to choose, and measuring the diversification discount.",
  source: "Divestiture & Restructuring deck · Practice final 1F",
  lesson: [
    { h: "Five ways to break up", html: `
<div class="tblwrap"><table class="mini">
<tr><th>Type</th><th>What happens</th><th>Cash to parent?</th></tr>
<tr><td><b>Divestiture</b></td><td>Sell the unit to an outside buyer. Most common.</td><td>Yes</td></tr>
<tr><td><b>Spin-off</b></td><td>New public company; shares handed pro rata to the parent's holders. Tax-free if structured right.</td><td>No</td></tr>
<tr><td><b>Equity carve-out</b></td><td>"Partial IPO": sell a minority stake (usually &lt;20%, to keep ≥80% for tax consolidation).</td><td>Yes</td></tr>
<tr><td><b>Split-off</b></td><td>Holders <i>exchange</i> parent shares for unit shares.</td><td>No</td></tr>
<tr><td><b>Tracking stock</b></td><td>A share class tied to the unit's results; the parent keeps control. Little or no voting power.</td><td>Yes</td></tr>
</table></div>
<p>Examples: GE Capital (divested after its "systemically important" label weighed on the rest of GE); Phillips 66 spun off from ConocoPhillips (2012); DuPont carved out 30% of Conoco (1998, DuPont +5%).</p>` },
    { h: "Choosing, and why it creates value", html: `
<p>The choice depends on three things: the parent's <b>need for cash</b>, the unit's <b>synergy</b> with the parent, and the unit's likely <b>selling price</b>.</p>
<ul>
<li>Needs cash, and a buyer would pay more than the unit is worth inside → <b>divest</b> or <b>carve out</b>.</li>
<li>Doesn't need cash, low selling price, low synergy → <b>spin off</b>.</li>
<li>Unit with strong growth → <b>carve out</b> (keep control, spin off later if wanted).</li>
</ul>
<p><b>Value comes from:</b> a better owner, more focus, transparency (analysts prefer pure plays), better incentives (unit managers paid in the unit's stock), less bureaucracy, and exposure to takeovers.</p>
<div class="tblwrap"><table class="mini"><tr><th>Announcement return (avg)</th><th></th></tr>
<tr><td>Divestitures</td><td>+1.4%</td></tr><tr><td>Spin-offs</td><td>+3.3%</td></tr><tr><td>Tracking stocks</td><td>+3.0%</td></tr><tr><td>Equity carve-outs</td><td>+3.9%</td></tr></table></div>
<p>Selling an <b>unrelated</b> unit earns more than selling a related one.</p>` },
    { h: "Measuring the diversification discount", html: `
<ol class="steps">
<li><b>Multiples from pure plays:</b> market value ÷ sales (or EBITDA) for single-segment firms in each industry.</li>
<li><b>Value each segment:</b> segment sales × its pure-play multiple.</li>
<li><b>Imputed value</b> = the sum of the segments.</li>
<li><b>Compare</b> with the conglomerate's market value. Actual &lt; imputed → <b>discount</b> (worth more broken up). Actual &gt; imputed → <b>premium</b> (real synergies, or bad comparables).</li>
</ol>
<p><b>Practice final 1F:</b> insurance 300 × 2.0 = 600; healthcare 100 × 5.0 = 500; imputed 1,100 vs market 1,200 → a <b>premium</b> of 100 (9.1%). Since there's no discount to unlock and the units share a sales force, keep the structure.</p>` }
  ],
  cards: [
    { q: "Divestiture", a: "Sell a unit to an outside party for cash. Most common restructuring." },
    { q: "Spin-off", a: "New public company; shares distributed pro rata to parent's holders; no cash; tax-free if structured right." },
    { q: "Equity carve-out", a: "Partial IPO of a subsidiary; parent gets cash and keeps control (≥80% for tax consolidation)." },
    { q: "Split-off", a: "Holders exchange parent shares for subsidiary shares." },
    { q: "Tracking stock", a: "Share class tied to a unit's performance; parent keeps control; holders have little say." },
    { q: "How to choose a restructuring", a: "By the parent's cash needs, the unit's synergy with the parent, and the unit's selling price." },
    { q: "Low cash need, low synergy, low selling price →", a: "Spin-off." },
    { q: "Announcement returns", a: "Divestiture +1.4%, spin-off +3.3%, tracking +3.0%, carve-out +3.9%; unrelated > related." },
    { q: "Imputed value", a: "Σ segment metric × pure-play multiple." },
    { q: "Discount vs premium", a: "Actual < imputed: discount (break-up candidate). Actual > imputed: premium (synergies or bad comparables)." },
    { q: "Practice final 1F answer", a: "600 + 500 = 1,100 vs 1,200 → premium 100 (9.1%); keep the structure." }
  ],
  quiz: [
    { q: "Which restructuring gives the parent NO cash?", c: ["Divestiture", "Equity carve-out", "Spin-off", "Sale to private equity"], a: 2, why: "Shares go to existing holders; nothing is sold." },
    { q: "A parent needs cash, but the unit has strong synergies with it. Best fit?", c: ["Spin-off", "Equity carve-out (raise cash, keep control and synergies)", "Liquidation", "Split-off"], a: 1, why: "Keeps control while raising money." },
    { q: "Firm XYZ (MV 1,100) has divisions with EBITDA 80, 90, 45; pure-play EV/EBITDA multiples 10, 3.75, 8. Imputed value?", c: ["1,100", "1,497.5", "1,215", "880"], a: 1, why: "800 + 337.5 + 360 = 1,497.5." },
    { q: "So XYZ trades at…", c: ["A premium of 397.5", "A discount of 397.5 (26.5%)", "Fair value", "A discount of 1,100"], a: 1, why: "Actual 1,100 < imputed 1,497.5." },
    { q: "A conglomerate trades at a premium to its imputed value. A likely reason?", c: ["Opacity", "Cross-subsidies to weak units", "Real synergies such as a shared sales force", "Empire building"], a: 2, why: "The others would cause a discount." },
    { q: "Which restructuring has the highest average announcement return in the deck?", c: ["Divestiture (1.4%)", "Spin-off (3.3%)", "Equity carve-out (3.9%)", "Tracking stock (3.0%)"], a: 2, why: "Carve-outs average +3.9%." }
  ]
});

/* ---------- Extras ---------- */
window.EXTRA.u16 = {
  intro: { h: "Start here: hedging moves value, unless it avoids a real cost", html: `
<div class="bigidea"><b>Big idea.</b> Investors can diversify away a firm's random ups and downs for free, so smoothing them out isn't worth anything by itself. Hedging creates value only when bad outcomes carry an extra real cost: bankruptcy, extra taxes, or having to skip good projects.</div>
${fig("u16_hedge", "Practice final 1D: hedging raises firm value by the avoided distress cost, but debt captures more than all of it.")}` },
  confusions: [
    { q: "\"Hedging creates value because it limits downside.\"", a: "Not by itself. Limiting downside only helps when the downside comes with a real cost (distress, convex taxes, lost investment)." },
    { q: "\"Shareholders always want the firm to hedge.\"", a: "Once debt is in place, hedging can lower equity value (equity is a call). That's why firms commit to hedge before borrowing." },
    { q: "\"Full hedging is always safest.\"", a: "Not if cash flows and opportunities move together, or competitors stay unhedged. Hedge the dangerous tail." }
  ]
};

window.EXTRA.u17 = {
  intro: { h: "Start here: aligning the hired help", html: `
<div class="bigidea"><b>Big idea.</b> Shareholders own the firm but managers run it, and managers have their own goals: bigger empires, safer jobs, easier lives. Governance is the set of watchdogs (boards, big investors, takeover threats, votes) and carrots (pay) that keep them working for shareholders. Every watchdog has a weakness, and that's what the exam asks about.</div>` },
  confusions: [
    { q: "\"Say-on-Pay is advisory, so it doesn't matter.\"", a: "Barry (2024): the threat of a failed vote disciplines pay ex ante (−6.6% pay, +2.4% value)." },
    { q: "\"Options are always the best incentive.\"", a: "Options reward risk. Good for a biotech, bad for a mature firm where you want careful management: use restricted stock there." }
  ]
};

window.EXTRA.u18 = {
  intro: { h: "Start here: mergers mostly make the target rich", html: `
<div class="bigidea"><b>Big idea.</b> A merger can create value (synergies), destroy it (empire building, culture clash) or just move it (overpaying). On average the target's shareholders capture almost all of the gain through the premium, and the bidder's shareholders break even, or lose when the deal is big and paid in stock.</div>` },
  confusions: [
    { q: "\"Targets gain because of synergies.\"", a: "They gain because of the premium. Synergies are the pie; the premium is the target's slice." },
    { q: "\"Stock deals are bad because stock is expensive.\"", a: "They're bad on announcement because choosing stock signals the bidder thinks its shares are overvalued." }
  ]
};

window.EXTRA.u19 = {
  intro: { h: "Start here: synergies are the pie, price is the knife", html: `
<div class="bigidea"><b>Big idea.</b> A merger's total gain is the synergies. The price only decides how that gain is split between the two sets of shareholders. In a stock deal, you have to give the target enough shares of the <i>combined</i> firm to be worth the price.</div>
${fig("u19_split", "Class example: 600 of synergies, split 350 to the target (premium) and 250 to the bidder.")}` },
  insert: [
    { after: 1, h: "Walkthrough: practice final Q2", html: `
<ol class="steps">
<li><b>FCF:</b> revenue 100 − costs 58 − depreciation 6 = EBIT 36; × 0.75 = NOPAT 27; + 6 − 8 capex − 1 NWC = <b>24</b>.</li>
<li><b>Standalone:</b> 24/(0.10 − 0.02) = <b>300</b> = market value.</li>
<li><b>With synergies</b> (g = 4%): 24/0.06 = 400. Synergies = <b>100</b>.</li>
<li><b>Cash offer 360:</b> Seller gains 60; Bidder's NPV = 40; max price 400.</li>
<li><b>Stock offer:</b> V<sub>AB</sub> = 1,500 + 400 = 1,900. x = 360/1,900 = 0.1895. N = 0.1895 × 50/0.8105 = <b>11.69M</b>. Price = 1,900/61.69 = <b>$30.80</b>. Check: 11.69 × 30.80 = 360 ✓.</li>
<li><b>EPS:</b> (100 + 27)/61.69 = $2.06 > $2.00, accretive, but only because 300/27 = 11.1× &lt; 15×. Value comes from the $40M NPV.</li>
</ol>` }
  ],
  confusions: [
    { q: "\"To pay $360M in stock, issue 360/30 = 12M shares.\"", a: "That overpays. The bidder's price rises to $30.80 once the synergies are counted, so 11.69M shares are enough." },
    { q: "\"Is the cash deal better for the bidder than the stock deal?\"", a: "With the same price and perfect information, wealth is the same. Stock deals differ because they share risk and send a signal." }
  ]
};

window.EXTRA.u20 = {
  intro: { h: "Start here: is the whole worth less than the parts?", html: `
<div class="bigidea"><b>Big idea.</b> Value each division as if it were a stand-alone company using pure-play multiples, add them up, and compare with what the market pays for the whole conglomerate. If the whole is worth less, breaking it up can unlock value. How you break it up depends on whether you need cash.</div>
${fig("u20_imputed", "Firm XYZ: the parts are worth 1,497.5, but the market values the whole at 1,100, a 26.5% discount.")}` },
  confusions: [
    { q: "\"A conglomerate worth more than its parts must be overvalued.\"", a: "Not necessarily. A premium can reflect real synergies, or comparables with lower margins or different risk." },
    { q: "\"Spin-offs raise cash.\"", a: "No. Shares go to existing holders. Divestitures and carve-outs raise cash." }
  ]
};
