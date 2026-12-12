/* BUSI 447 final-exam content, units 11-15: WACC/APV, debt maturity, leasing, convertibles & warrants, payout.
   Same shape as data1/data2. Extras (intro, walkthroughs, confusions) are in window.EXTRA at the bottom. */
window.UNITS = window.UNITS || [];
window.EXTRA = window.EXTRA || {};
var fig = window.fig;

window.UNITS.push({
  id: "u11",
  num: 11,
  title: "WACC with taxes and APV",
  blurb: "Two ways to count the interest tax shield, and when each one is right.",
  source: "Investment & Financing / APV deck · Practice final 1A",
  lesson: [
    { h: "Why financing changes value at all", html: `
<p>Under MM with no taxes, how you finance a project doesn't change its value. Debt is cheaper than equity, but adding debt makes equity riskier, and the two effects cancel: WACC stays at r<sub>A</sub>, the all-equity rate.</p>
<p>Taxes break that tie. Interest is <b>tax-deductible</b>; dividends aren't. Every dollar of interest saves t<sub>C</sub> dollars of tax, so more of the firm's cash reaches investors and less reaches the government. That saving is the <b>interest tax shield</b>, and it's the <i>only</i> reason the deck gives for financing to change a project's value.</p>
<div class="f">Annual tax shield = t<sub>C</sub> × r<sub>D</sub> × D</div>
<p>There are two ways to put that shield into a valuation. <b>WACC</b> hides it in the discount rate. <b>APV</b> adds it as a separate cash flow.</p>` },
    { h: "Method 1: WACC", html: `
<div class="f">WACC = (E/V) r<sub>E</sub> + (D/V) r<sub>D</sub>(1 − t<sub>C</sub>) &nbsp;=&nbsp; r<sub>A</sub> − t<sub>C</sub> r<sub>D</sub> D/V</div>
<p>The (1 − t<sub>C</sub>) on the debt term is the tax shield. Discount the project's <b>unlevered</b> free cash flows at this one rate.</p>
<p>To get r<sub>E</sub> for a new line of business, use a comparable firm:</p>
<ol class="steps">
<li><b>Unlever</b> the comparable's equity beta at <i>its own</i> D/E. Risk-free debt, no taxes: β<sub>A</sub> = β<sub>E</sub> × E/V. With taxes (β<sub>D</sub> = 0): β<sub>A</sub> = β<sub>E</sub> / [1 + (1 − t)D/E].</li>
<li><b>r<sub>A</sub></b> = r<sub>f</sub> + β<sub>A</sub> × MRP. This is the all-equity rate.</li>
<li><b>Relever</b> at <i>your</i> target D/E: β<sub>E</sub> = β<sub>A</sub>(1 + D/E), or β<sub>A</sub>[1 + (1 − t)D/E] with taxes. Then r<sub>E</sub> by CAPM.</li>
<li><b>Plug into WACC.</b></li>
</ol>
<p><b>Good for:</b> a constant debt ratio, decentralized capital budgeting (one rate for every division), easy communication. <b>Bad for:</b> leverage that changes over time; it hides how much value the financing adds.</p>` },
    { h: "Method 2: APV", html: `
<div class="f">APV = NPV(all-equity, discounted at r<sub>A</sub>) + PV(tax shields) + PV(other financing effects)</div>
<ol class="steps">
<li><b>Base case:</b> value the project as if it were all-equity. Unlevered FCF discounted at r<sub>A</sub>.</li>
<li><b>Tax shields:</b> t<sub>C</sub> × r<sub>D</sub> × D<sub>t</sub> in each year the debt exists. Discount at <b>r<sub>D</sub></b> if the debt amounts are fixed and you're confident the firm will be profitable; at <b>r<sub>A</sub></b> if the debt is rebalanced or the shield is as risky as profits.</li>
<li><b>Other effects</b> (if given): expected distress costs (subtract), issue costs (subtract), subsidized loans (add).</li>
</ol>
<p><b>Use APV when</b> leverage changes over time (an LBO: borrow a lot, pay it down), the debt is tied to one project, or only part of the shield can be used. That's the Manchester United story: the Glazers bought the club in 2005 for about £800M with mostly debt (including about £220M of PIK notes), so the leverage changed every year and a single "project WACC" would be wrong.</p>
<p><b>TCJA (2017)</b> capped interest deductions at about 30% of EBIT(DA): shield ≈ t × min(interest, 0.3 EBIT). The shield is no longer proportional to debt, which breaks WACC's assumption and makes APV more useful. Firms still use WACC as a baseline because it's simple.</p>` }
  ],
  cards: [
    { q: "Why does financing change a project's value (per the APV deck)?", a: "Taxes. Interest is deductible, so debt creates a tax shield. Not because debt and equity differ in risk." },
    { q: "WACC formula with taxes", a: "(E/V)r_E + (D/V)r_D(1 − t). Shortcut: r_A − t·r_D·D/V." },
    { q: "APV formula", a: "NPV at r_A (all-equity) + PV(interest tax shields) + PV(other financing effects)." },
    { q: "Annual interest tax shield", a: "t_C × r_D × D_t, only in years the debt is outstanding." },
    { q: "Discount rate for tax shields", a: "r_D if the debt amount is fixed (and profits are reliable); r_A if debt is rebalanced or the shield is as risky as profits." },
    { q: "Unlever: comparable's D/E or the project's?", a: "The comparable's own D/E. Relever at the project's target D/E." },
    { q: "Why is WACC below r_A?", a: "Only because of the interest tax shield. Pre-tax WACC = r_A under MM." },
    { q: "When is APV better than WACC?", a: "Leverage changes over time (LBO), project-specific or subsidized debt, partly usable tax shield, TCJA interest cap." },
    { q: "TCJA effect on the tax shield", a: "Interest deductions capped at ~30% of EBIT(DA), so shield ≈ t × min(interest, 0.3 EBIT). Nonlinear, so APV handles it better." },
    { q: "Man U / Glazers lesson", a: "Debt-heavy LBO with leverage changing over time, so a single WACC is wrong; use APV." },
    { q: "Pros of WACC", a: "Easy inputs, constant capital structure, one rate for decentralized budgeting, easy to communicate." },
    { q: "Practice final 1A answer", a: "β_A = 1.5 × 200/400 = 0.75 → r_A = 10%; β_E = 1.125 → r_E = 13%; WACC = ⅔(13%) + ⅓(4%)(0.75) = 9.67%." }
  ],
  quiz: [
    { q: "A comparable has β_E = 1.5 with D = E (risk-free debt). r_f = 4%, MRP = 8%. What is r_A?", c: ["16%", "10%", "12%", "8%"], a: 1, why: "β_A = 1.5 × ½ = 0.75; r_A = 4% + 0.75 × 8% = 10%." },
    { q: "Same r_A = 10%. The project uses D/E = 0.5, r_D = 4%, t = 25%. What is WACC?", c: ["10%", "9.67%", "13%", "8.67%"], a: 1, why: "β_E = 0.75 × 1.5 = 1.125 → r_E = 13%. WACC = ⅔(13%) + ⅓(4%)(0.75) = 8.67% + 1% = 9.67%." },
    { q: "Without taxes, what would that project's WACC be?", c: ["9.67%", "10%", "13%", "4%"], a: 1, why: "MM: pre-tax WACC = r_A = 10%. Cheaper debt is offset by riskier equity." },
    { q: "A firm borrows $1,500 at 8% for years 3–4 only, t = 34%. What is the annual tax shield in years 3 and 4?", c: ["$120", "$40.80", "$510", "$27"], a: 1, why: "0.34 × 0.08 × 1,500 = 40.8." },
    { q: "Which situation most calls for APV instead of WACC?", c: ["A firm with a stable 30% debt ratio", "An LBO that borrows heavily and pays the debt down over 5 years", "An all-equity project", "A firm that rebalances to a fixed D/V every year"], a: 1, why: "Leverage that changes over time is exactly what WACC can't handle." },
    { q: "Debt is fixed at $100 and the firm is very likely to be profitable. Discount the tax shields at…", c: ["r_A", "r_E", "r_D", "WACC"], a: 2, why: "Fixed debt makes the shields about as risky as the interest payments themselves." },
    { q: "In the 10-year class example, NPV with WACC was 18.80 but APV was 8.46. Why lower?", c: ["APV is always lower", "The debt became risky (r_D 7%) and only 50% of the shield was usable", "The base case used WACC", "Tax rates rose"], a: 1, why: "Smaller shield (1.2/yr) discounted at 7% is worth 8.43, plus a base NPV of 0.04." },
    { q: "The TCJA interest cap matters for valuation because…", c: ["It raises corporate tax rates", "It makes the tax shield nonlinear in debt, which WACC assumes away", "It bans debt-financed buybacks", "It removes the tax on dividends"], a: 1, why: "Shield ≈ t × min(interest, 0.3 EBIT), not t × r_D × D." }
  ]
});

window.UNITS.push({
  id: "u12",
  num: 12,
  title: "Debt maturity and capital structure in practice",
  blurb: "Short-term vs long-term debt, rollover risk, and why SVB and Lehman failed.",
  source: "Debt Maturity deck",
  lesson: [
    { h: "Capital structure in practice", html: `
<p>Real capital structures are messy. Leverage is very <b>persistent</b> (a firm's leverage at its IPO predicts its leverage decades later), many firms have only a flexible target or none at all, and the reasons CFOs give vary widely. So the "optimal capital structure" from trade-off theory is a benchmark, not a rule.</p>
<p>The <i>maturity</i> of the debt matters too. With perfect markets, short-term and long-term debt are equivalent. With frictions, they aren't.</p>` },
    { h: "Six reasons maturity matters", html: `
<div class="tblwrap"><table class="mini">
<tr><th>Friction</th><th>What it implies</th></tr>
<tr><td><b>Asymmetric information</b></td><td>Firms with good private news borrow <b>short</b> (they expect lower spreads later). Firms with bad news lock in <b>long</b>. Prediction: better prospects → shorter maturity.</td></tr>
<tr><td><b>Rollover risk</b></td><td>Short-term debt may not be refinanced after a downgrade or a market shock.</td></tr>
<tr><td><b>Debt overhang</b></td><td>Short debt matures before the growth option arrives, so new investment isn't captured by old debt. Short debt reduces underinvestment.</td></tr>
<tr><td><b>Risk shifting</b></td><td>Short debt is repriced often, so lenders can react before equity shifts risk.</td></tr>
<tr><td><b>Maturity mismatch</b></td><td>Match the debt's maturity to the assets'. Long assets funded short is dangerous.</td></tr>
<tr><td><b>Aggregate refinancing</b></td><td>Avoid "maturity walls" when the whole market must refinance at once.</td></tr>
</table></div>` },
    { h: "Two collapses", html: `
<p><b>Lehman Brothers (Sept 15, 2008).</b> About <b>$200B of overnight repo</b> funded long-dated, hard-to-value mortgage securities. Every morning lenders could refuse to roll the repo or demand more collateral (in effect, a margin call). They did, and Lehman filed for Chapter 11. That's rollover risk plus maturity mismatch.</p>
<p><b>Silicon Valley Bank (March 10, 2023).</b> Deposits surged in 2020–21 ($173.1B by year-end 2022, about <b>94% uninsured</b>) and were invested in long-duration Treasuries and agency bonds. Credit risk was low, but when rates rose the bonds lost value. Uninsured depositors realized withdrawals would force losses, $42B left on March 9, and about $100B more was expected the next day. The run was a coordination failure (Diamond–Dybvig 1983), but the <b>root cause was the maturity mismatch</b>.</p>` }
  ],
  cards: [
    { q: "In perfect markets, does debt maturity matter?", a: "No. Only frictions make it matter." },
    { q: "Asymmetric information and maturity", a: "Good-news firms issue short-term debt (expect lower spreads later); bad-news firms lock in long-term." },
    { q: "Rollover risk", a: "The risk that maturing short-term debt can't be refinanced (downgrade, market shock). Lehman's overnight repo." },
    { q: "How does short-term debt help with debt overhang?", a: "It matures before the growth opportunity, so the new project's value isn't automatically captured by old debt." },
    { q: "How does short-term debt help with risk shifting?", a: "Frequent repricing: lenders can react before equity takes on more risk." },
    { q: "Maturity mismatch", a: "Funding long-lived assets with short-term debt. SVB and Lehman." },
    { q: "SVB's root cause", a: "Maturity mismatch: long-duration bonds funded by mostly uninsured (94%) deposits that could leave overnight. Rising rates created losses; the run followed." },
    { q: "Lehman's funding problem", a: "~$200B of overnight repo against illiquid MBS. Lenders refused to roll or demanded more collateral." },
    { q: "Diamond–Dybvig (1983)", a: "Bank runs are self-fulfilling coordination failures." },
    { q: "Leverage persistence", a: "Leverage at IPO predicts long-run leverage; many firms have no strict target." }
  ],
  quiz: [
    { q: "A biotech firm privately expects regulatory approval that the market doubts. Which debt does theory say it prefers?", c: ["Long-term, to lock in today's spread", "Short-term, to refinance at a lower spread after the news", "Convertible only", "None; it should issue equity"], a: 1, why: "Good private news → borrow short and refinance after the market catches up." },
    { q: "What made Lehman's overnight repo funding so dangerous?", c: ["It was too expensive", "A huge amount matured every day, and lenders could refuse to roll it or demand more collateral against illiquid assets", "It was long-term", "It was unsecured equity"], a: 1, why: "Rollover risk combined with long-dated, hard-to-value assets." },
    { q: "SVB had low credit risk. What was the underlying problem?", c: ["Bad loans", "Maturity mismatch: long-duration bonds funded by mostly uninsured deposits", "Too much equity", "Fraud"], a: 1, why: "Rising rates cut bond values; depositors could leave at once." },
    { q: "Short-term debt reduces debt overhang because…", c: ["It has a lower interest rate", "It is paid off or refinanced before the growth project, so old lenders don't capture its gains", "It is senior", "It has no covenants"], a: 1, why: "Once refinanced at fair terms, the new project's value isn't handed to existing debt." },
    { q: "Which is NOT a reason to prefer long-term debt?", c: ["Avoiding rollover risk", "Matching long-lived assets", "Avoiding a market-wide maturity wall", "Having good private news about the firm"], a: 3, why: "Good private news favors short-term debt." }
  ]
});

window.UNITS.push({
  id: "u13",
  num: 13,
  title: "Leasing vs. buying",
  blurb: "Break-even lease payments, the lessor's side, and when leasing really creates value.",
  source: "Leasing deck · Texan Bus · Rocket Leasing · Practice final 1B",
  lesson: [
    { h: "Two kinds of lease", html: `
<div class="tblwrap"><table class="mini">
<tr><th></th><th>Operating lease</th><th>Financial (capital) lease</th></tr>
<tr><td>Cancel?</td><td>Yes (protects against obsolescence)</td><td>No. It's basically a long-term loan</td></tr>
<tr><td>Owner for tax</td><td>Lessor gets the depreciation shield</td><td>Lessee (depreciation + interest)</td></tr>
<tr><td>Risk</td><td>Stays with the lessor</td><td>Moves to the lessee</td></tr>
<tr><td>Tests</td><td>—</td><td>Term ≥ 75% of life, bargain purchase option, or PV(payments) ≥ 90% of value</td></tr>
</table></div>
<p><b>ASC 842</b> (fully in force by 2021) put operating leases on the balance sheet: the PV of payments becomes a right-of-use asset and a lease liability. Exceptions: leases under a year and variable leases (like airport gates). The income statement and tax treatment didn't change. Before ASC 842, off-balance-sheet leases inflated book ROA and ROIC. Leases are everywhere: Graham, Lemmon &amp; Schallheim (1999) found 99.9% of firms use operating leases, 41.5% of their fixed claims.</p>` },
    { h: "The decision: compare incremental cash flows", html: `
<p>Leasing vs buying is a comparison, so value the <b>difference</b>. From the lessee's view, leasing instead of buying means:</p>
<ul>
<li><b>+ Price</b> at t = 0 (you don't buy the asset)</li>
<li><b>− Depreciation tax shields</b> t × Dep<sub>t</sub> each year (you don't own it, so you can't depreciate it)</li>
<li><b>− After-tax salvage</b> (you don't get to sell it at the end)</li>
<li><b>− L(1 − t)</b> each year (the lease payment, which is deductible)</li>
</ul>
<div class="f">Discount at the after-tax cost of debt r<sub>D</sub>(1 − t)</div>
<p>Why that rate? A lease is a substitute for borrowing: it uses up debt capacity, and its payments are as safe as debt payments. The after-tax rate also captures the interest tax shield you'd have had by borrowing.</p>
<div class="f">Break-even L = [Price − PV(t·Dep) − PV(after-tax salvage)] ÷ [annuity factor × (1 − t)]</div>
<p>Lease if the quoted payment is <b>below</b> the break-even. Always report the break-even <b>pre-tax</b> (divide by 1 − t).</p>` },
    { h: "The lessor's side, and gains from trade", html: `
<p>The lessor buys the asset, pays any costs, gets the depreciation shields, and receives L(1 − t<sub>lessor</sub>). Its <b>minimum</b> payment solves:</p>
<div class="f">L(1 − t<sub>L</sub>) × annuity = Price − PV(t<sub>L</sub>·Dep) + PV(after-tax costs)</div>
<p>Leasing creates value when the two sides <b>value the tax attributes differently</b>. A profitable, high-tax lessor gets the full value of the depreciation shields; a lessee with losses or low taxes gets little from them. Lessors also tend to have lower discount rates. Any payment between the lessor's minimum and the lessee's maximum leaves both better off.</p>
<p><b>Good reasons to lease:</b> tax-shield transfer, valuable cancellation options, maintenance included, short-term convenience, low transaction costs. <b>Dubious reasons:</b> dodging capital-budget approvals (common in the public sector), "100% financing preserves cash" (borrowing does that too).</p>` }
  ],
  cards: [
    { q: "Operating vs financial lease", a: "Operating: cancelable, lessor keeps risk and the depreciation shield. Financial: non-cancelable, risk to lessee, basically a loan." },
    { q: "ASC 842", a: "Operating leases go on the balance sheet (right-of-use asset + lease liability), except leases under 1 year and variable leases. Income statement and tax treatment unchanged." },
    { q: "Discount rate for lease vs buy", a: "After-tax cost of debt r_D(1 − t): a lease replaces borrowing." },
    { q: "What does the lessee give up by leasing?", a: "The depreciation tax shields and the salvage value (and it pays L(1 − t) each year)." },
    { q: "Break-even lease payment", a: "[Price − PV(t·Dep) − PV(AT salvage)] ÷ [AF × (1 − t)]. Report it pre-tax." },
    { q: "When does leasing create value?", a: "When lessee and lessor value the tax shields differently (profitable lessor, low-tax lessee) or have different discount rates: gains from trade." },
    { q: "Good reasons to lease", a: "Tax-shield transfer, cancellation option, maintenance, convenience, low transaction costs." },
    { q: "Dubious reasons to lease", a: "Skipping approval controls; 'preserving cash' (borrowing does that too)." },
    { q: "Practice final 1B answer", a: "Shield 12,000/yr × 2.7232 = 32,678. (120,000 − 32,678)/2.7232 = 32,066 after tax → ÷ 0.7 = $45,808 pre-tax. At $44,000, lease." },
    { q: "Rocket Leasing (lessor) zero-NPV rent", a: "PV(buying, excl. rent) = −70.89. L(0.7)(5.786) = 70.89 → L = $17,500." },
    { q: "Texan Bus result", a: "Lease vs buy at 15%(1 − 0.3) = 10.5%: NPV(lease) = +$2,990, so lease. Rocket earned zero NPV: Texan had the bargaining power." }
  ],
  quiz: [
    { q: "A machine costs $120,000, straight-line over 3 years to zero, t = 30%, discount at 5% (annuity 2.7232). What is the PV of the depreciation tax shields the lessee gives up?", c: ["$12,000", "$32,678", "$36,000", "$40,000"], a: 1, why: "Dep 40,000/yr × 0.3 = 12,000/yr × 2.7232 = 32,678." },
    { q: "Continuing: what is the break-even pre-tax lease payment?", c: ["$32,066", "$44,066", "$45,808", "$40,000"], a: 2, why: "(120,000 − 32,678)/2.7232 = 32,066 after tax; ÷ 0.7 = 45,808." },
    { q: "The lessor quotes $44,000 a year. The lessee should…", c: ["Buy", "Lease", "Be indifferent", "Need more information"], a: 1, why: "Below the 45,808 break-even, so leasing is cheaper (NPV +3,447)." },
    { q: "Why discount lease cash flows at r_D(1 − t) rather than WACC?", c: ["Leases are riskier than the firm", "A lease is a substitute for debt: its payments are debt-like and it uses up borrowing capacity", "Because the lessor's rate is lower", "Because leases are tax-free"], a: 1, why: "Lease flows have debt-like risk; the after-tax rate captures the interest shield." },
    { q: "Which pairing creates the biggest gains from leasing?", c: ["Low-tax lessor, high-tax lessee", "High-tax lessor, lessee with tax losses", "Same tax rates on both sides", "Two all-equity firms"], a: 1, why: "The lessor uses the depreciation shields the lessee can't." },
    { q: "Under ASC 842, which lease stays off the balance sheet?", c: ["A 5-year equipment lease", "A 10-month equipment lease", "A 20-year building lease", "A financial lease"], a: 1, why: "Leases under 1 year (and variable leases) are exempt." },
    { q: "\"Leasing preserves cash because it's 100% financing\" is…", c: ["A good reason", "A dubious reason: the firm could borrow to preserve cash too", "Required by ASC 842", "The main tax reason"], a: 1, why: "Borrowing also gives 100% financing." },
    { q: "If the lessee pays no taxes at all, its break-even lease payment compared with a taxpaying lessee is usually…", c: ["Lower", "Higher, because it loses no depreciation shields by leasing", "Identical", "Zero"], a: 1, why: "Leasing costs it nothing in shields, so it can pay more and still be indifferent." }
  ]
});

window.UNITS.push({
  id: "u14",
  num: 14,
  title: "Warrants and convertible debt",
  blurb: "Valuing dilution, pricing a convertible as bond + option, and why firms issue them.",
  source: "Warrants & Convertibles deck · Virani · Wells Fargo · Practice final Q4",
  lesson: [
    { h: "Warrants: calls that create shares", html: `
<p>A warrant is a call option on the firm's own stock, <b>issued by the firm</b>, usually for several years. The key difference from a traded call: when a warrant is exercised, the firm receives the strike price and <b>issues new shares</b>. That dilutes everyone, including the warrant holder.</p>
<div class="f">Warrant = call × N/(N + N<sub>w</sub>) = call × 1/(1 + q), &nbsp; q = N<sub>w</sub>/N</div>
<p><b>Class example:</b> 100 shares at $10, plus 20 warrants with K = $8. On exercise the firm gets 20 × 8 = 160, so it's worth 1,160 spread over 120 shares = <b>$9.67</b>. The warrant holder gains $1.67, not the $2 a regular call would pay.</p>` },
    { h: "Convertibles: a bond plus a call", html: `
<p>A convertible bond lets the holder swap the bond for a fixed number of shares (the <b>conversion ratio</b>). Conversion price = face ÷ ratio, usually set above today's stock price. Almost all convertibles are <b>callable</b> by the issuer (after 1–3 years of protection), most pay a fixed coupon, and they're usually subordinated.</p>
<div class="f">Convertible = straight bond + ratio × call(K = conversion price) [− issuer's call]</div>
<ol class="steps">
<li><b>Straight-debt part:</b> discount coupons and face at the straight-debt yield (r<sub>f</sub> if told to treat it as risk-free).</li>
<li><b>Conversion decision</b> at maturity: convert if ratio × S<sub>T</sub> > what the bond pays. Payoff = max(ratio × S<sub>T</sub>, bond payoff).</li>
<li><b>Option value</b> with the binomial model (q = (1 + r<sub>f</sub> − d)/(u − d)) or Black-Scholes, adjusted for dilution.</li>
<li><b>Add them.</b> A call provision lowers the value, because the issuer can force conversion early.</li>
</ol>
<p>Issuance is <b>very pro-cyclical</b>: convertibles are "long volatility," so the embedded call is worth more (and terms are better for issuers) when prices and volatility are high.</p>` },
    { h: "Why issue them? The free lunch is wrong", html: `
<p><b>The free-lunch story:</b> if the stock stays low, you paid a lower coupon than straight debt; if it rises, you sold equity at a high price. Win-win?</p>
<p><b>The expensive-lunch reply:</b> in the bad state you'd rather have issued equity at today's high price; in the good state you gave away the upside. The lower coupon isn't free. It's the price of the call option you sold.</p>
<p><b>The real reasons:</b></p>
<ul>
<li><b>Young, risky firms</b> pay less cash interest now and dilute only later, when they can afford it.</li>
<li><b>Risk synergy:</b> a convertible's value barely depends on how risky the firm is, which helps hard-to-value firms (biotech, tech).</li>
<li><b>Fewer debt–equity conflicts:</b> lenders share the upside, so equity has less reason to shift risk.</li>
<li><b>Undervalued stock:</b> sell equity only if the price recovers.</li>
</ul>
<p><b>Wells Fargo (2003)</b> was investment-grade but issued a $3B convertible (stock ≈ $47, conversion at $120) because convertible-arbitrage demand was booming. Issuing a convertible = issuing debt + <b>selling a call = shorting volatility</b>. That makes sense if the CFO thinks the stock is undervalued and volatility is overpriced. <b>Arno Therapeutics</b>, a distressed biotech, sold $12.7M of convertibles at $0.30 plus warrants: investors had the bargaining power. <b>AMC (2021):</b> Silver Lake converted $600M of notes after the meme rally, cutting leverage and diluting other holders.</p>
<p>In the pecking order, convertibles sit <b>between risky debt and equity</b>.</p>` }
  ],
  cards: [
    { q: "Warrant vs call", a: "Warrant: issued by the firm, multi-year, exercise creates new shares (dilution). Call: written by investors, no new shares." },
    { q: "Warrant value formula", a: "Call × N/(N + N_w) = call × 1/(1 + q), q = new shares/old shares." },
    { q: "Post-exercise share price", a: "(E + K·N_w)/(N + N_w). Class: (1,000 + 160)/120 = $9.67." },
    { q: "Conversion price", a: "Face value ÷ conversion ratio." },
    { q: "Convertible value", a: "Straight bond + ratio × call on the stock (minus the issuer's call if callable)." },
    { q: "Practice final Q4 answer", a: "Straight 1,030 × 0.9524 = 980.95; q = 0.5; option 0.5 × 270 × 0.9524 = 128.57; total 1,109.52." },
    { q: "Virani example", a: "Straight bond 810.46 + 25 × (7.05/1.15) = 153.20 → 963.67." },
    { q: "Why is the free-lunch argument wrong?", a: "The lower coupon pays for the call you sold. Bad state: you'd rather have issued equity. Good state: you gave away upside." },
    { q: "Real reasons to issue convertibles", a: "Risky/young firms, risk synergy (hard to value), fewer asset-substitution problems, undervalued stock." },
    { q: "Why is convertible issuance pro-cyclical?", a: "The embedded call is worth more when prices and volatility are high, so terms are best in booms." },
    { q: "Wells Fargo 2003 lesson", a: "Issuing a convertible = debt + selling a call = shorting volatility. Good if stock undervalued and volatility overpriced." },
    { q: "Where do convertibles sit in the pecking order?", a: "Between risky debt and equity." }
  ],
  quiz: [
    { q: "A firm has 2M shares. It issues 500,000 warrants. A regular call on the stock is worth $3.33. What is each warrant worth?", c: ["$3.33", "$2.67", "$4.16", "$0.83"], a: 1, why: "q = 0.25 → 3.33 × 1/1.25 = 2.67." },
    { q: "A 1-year convertible pays $1,030 at maturity or converts into 25 shares. The stock will be $52 or $32. In which state do holders convert?", c: ["Both", "Up only ($1,300 > $1,030)", "Down only", "Neither"], a: 1, why: "Up: 25 × 52 = 1,300 > 1,030. Down: 800 < 1,030, keep the bond." },
    { q: "Stock $40 → $52 or $32, r_f = 5%. What is the risk-neutral q?", c: ["0.4", "0.5", "0.6", "0.55"], a: 1, why: "u = 1.3, d = 0.8; q = (1.05 − 0.8)/(1.3 − 0.8) = 0.5." },
    { q: "A convertible worth $1,109.52 is sold at par ($1,000). Who gains?", c: ["Existing shareholders", "The convertible buyers, about $109.52 per bond", "The firm's lenders", "Nobody"], a: 1, why: "Selling below fair value transfers that difference from existing shareholders to buyers." },
    { q: "Why is the 'free lunch' argument for convertibles wrong?", c: ["Convertibles are always more expensive than equity", "The lower coupon is the price of the call option sold to investors", "Convertibles can't be called", "Taxes make convertibles costly"], a: 1, why: "In each state, another security would have been better: an expensive lunch." },
    { q: "In what sense is issuing a convertible a short-volatility position?", c: ["The firm buys a call", "The firm sells a call on its own stock, which loses value for the firm when volatility is high", "It has no option component", "It shortens debt maturity"], a: 1, why: "Selling options = being short volatility." },
    { q: "Which firm is the most typical convertible issuer?", c: ["A mature utility", "A small, risky growth firm that's hard to value", "A AAA-rated bank with low volatility", "A firm with no debt capacity concerns and stable cash"], a: 1, why: "Risk synergy and low cash interest suit risky, hard-to-value firms." },
    { q: "A warrant is worth less than an otherwise identical traded call because…", c: ["It has a shorter life", "Exercise issues new shares, diluting the value of each share", "It pays dividends", "It's always out of the money"], a: 1, why: "The holder receives a share worth less than the pre-exercise price." }
  ]
});

window.UNITS.push({
  id: "u15",
  num: 15,
  title: "Payout policy",
  blurb: "Dividends vs buybacks, MM irrelevance, the frictions that make payout matter, and the EPS trap.",
  source: "Payout Policy deck · Practice final 1C",
  lesson: [
    { h: "Pay out last", html: `
<p>Free cash can be <b>reinvested</b> (including dry powder for M&amp;A), <b>held</b> as a liquidity cushion, used to <b>pay down debt</b>, or <b>paid out</b> (regular dividends, special dividends, buybacks). The deck's rule: <b>pay out last</b>. Don't pass up positive-NPV projects, raising outside capital is costly, and paying off high-yield debt can create value.</p>
<p>Markets care a lot: dividend <b>cuts</b> get about −3.5% three-day returns; increases get positive returns. Buyback announcements earn about +8.6% (tender offers), +5.2% (open market) and +2.7% (ASRs), with bigger programs getting bigger reactions.</p>
<p><b>Lintner:</b> firms have long-run target payout ratios, change dividends only when earnings change for good, hate cutting them, and adjust slowly, so dividends are <b>smooth</b>. Today buybacks exceed dividends (regular dividends were 95% of payout in 1950–64 and 40% in 2003–20); total payout is about 40% of earnings.</p>` },
    { h: "MM: payout doesn't matter in perfect markets", html: `
<p><b>Class example:</b> a firm has $1,000 cash and $11,000 of other assets, 1,000 shares at $12.</p>
<ul>
<li><b>$1,000 dividend:</b> the price falls to $11. Holders have $11,000 of stock + $1,000 cash = $12,000. No change.</li>
<li><b>$1,000 buyback:</b> repurchase 83 shares at $12. Holders keep 917 shares at $12 ($11,000) plus the $1,000 the sellers received. No change.</li>
</ul>
<div class="f">Ex-dividend price = (V − total dividend)/n</div>
<p>If a dividend is funded by issuing new shares, the new shares sell at the <b>ex-dividend</b> price. Practice final 1C: (100 − 4)/4 = $24, so raising $4M needs 166,667 new shares, and wealth stays at $100M.</p>` },
    { h: "Why payout matters in practice", html: `
<ol>
<li><b>Agency:</b> spare cash "burns a hole in managers' pockets." Committing to payout disciplines them. Strongest for mature, cash-rich firms.</li>
<li><b>Issuance costs:</b> paying out forces you to raise money sooner. A young firm that will need capital should pay less.</li>
<li><b>Signaling:</b> strong firms commit to payout; weak firms can't copy them.</li>
<li><b>Behavioral:</b> some retail investors like dividends (Shefrin–Statman: self-control, regret, mental accounting). Overconfident CEOs keep too much cash (Malmendier–Tate). Firms cater to dividend demand when sentiment favors it (Baker–Wurgler).</li>
<li><b>Taxes:</b> before 2003, dividends were taxed much more than capital gains (max 38.1%). The May 2003 Bush tax cut set both at 15%, and dividend initiations jumped. On Jan 1, 2013 both rose to 23.8%, so firms rushed special dividends into Q4 2012. Buybacks stay slightly tax-favored (you choose when to sell; step-up at death).</li>
</ol>
<p>With a dividend tax τ and no capital-gains tax, the price drops by about <b>D(1 − τ)</b> on the ex-date. A dividend funded by issuing shares then destroys value: holders pay tax on cash they could have made by selling shares.</p>
<p><b>Brav, Graham, Harvey &amp; Michaely (2005)</b>, 384 CFOs: avoid cutting dividends per share, smooth them, investment comes first (yet they'd raise outside money before cutting). Buybacks happen when managers think the stock is <b>undervalued</b>, and they're flexible, so they're used for temporary cash.</p>` }
  ],
  cards: [
    { q: "Where does payout rank among uses of cash?", a: "Last: after +NPV projects and liquidity needs. Paying down high-yield debt can create value." },
    { q: "Lintner's findings", a: "Target payout ratios; dividends follow sustainable earnings; reluctance to cut; slow adjustment → smoothing." },
    { q: "Ex-dividend price", a: "(V − total dividend)/n. Under MM the price falls by the full dividend." },
    { q: "MM payout irrelevance", a: "In perfect markets, dividends and buybacks don't change shareholder wealth: cash out = price down." },
    { q: "Price drop with dividend tax τ (no capital-gains tax)", a: "About D(1 − τ)." },
    { q: "Five frictions that make payout matter", a: "Agency, issuance costs, signaling, behavioral, taxes." },
    { q: "2003 and 2013 tax changes", a: "2003: dividends and capital gains both 15% → more dividends. 2013: both 23.8% → specials rushed into Q4 2012." },
    { q: "Brav et al. (2005)", a: "CFOs avoid DPS cuts, smooth dividends, put investment first, buy back when they think the stock is undervalued." },
    { q: "Dividends vs buybacks", a: "Buybacks are more flexible (no implied commitment), used for temporary cash, slightly tax-favored; dividends are sticky." },
    { q: "Market reaction to dividend cuts", a: "Strongly negative (~−3.5% 3-day CAR)." },
    { q: "Practice final 1C answer", a: "Ex-div $24 → 166,667 new shares; wealth unchanged; with 30% div tax, price drops ~$0.70." }
  ],
  quiz: [
    { q: "A firm worth $100M with 4M shares pays a $1 dividend funded by issuing new shares right after. At what price are the new shares sold?", c: ["$25", "$24", "$26", "$23"], a: 1, why: "Ex-dividend price = (100 − 4)/4 = $24." },
    { q: "How many new shares are needed to raise the $4M?", c: ["160,000", "166,667", "200,000", "4,000,000"], a: 1, why: "4,000,000/24 = 166,667." },
    { q: "Investors pay 30% tax on dividends and none on capital gains. A $1 dividend lowers the price by about…", c: ["$1.00", "$0.70", "$0.30", "$0"], a: 1, why: "Holders are indifferent when the drop equals the after-tax dividend." },
    { q: "Under MM, a $1,000 buyback in a firm with 1,000 shares at $12…", c: ["Raises the price", "Lowers the price to $11", "Leaves the price at $12 and holders' total wealth unchanged", "Destroys value"], a: 2, why: "83 shares bought at $12; 917 remain at $12; sellers have the cash." },
    { q: "For which firm is a payout commitment most likely to add value?", c: ["A young firm that will need to raise capital soon", "A mature, cash-rich firm with few growth options", "A distressed firm", "A firm with high issuance costs"], a: 1, why: "The agency channel: payout stops managers wasting free cash." },
    { q: "Why do firms prefer buybacks for temporary windfalls?", c: ["They're taxed more", "They carry no implied commitment to continue", "They raise EPS permanently", "They're required by law"], a: 1, why: "Dividends are sticky; cutting them is punished." },
    { q: "In May 2003, the US cut dividend and capital-gains taxes to 15%. What happened?", c: ["Fewer dividend initiations", "More dividend initiations", "No change", "Buybacks stopped"], a: 1, why: "Dividends became much less tax-disadvantaged." }
  ]
});

/* ---------- Extras: start-here intros, walkthroughs, confusions, more practice ---------- */
window.EXTRA.u11 = {
  intro: { h: "Start here: the shield goes in the rate or in the cash flows", html: `
<div class="bigidea"><b>Big idea.</b> Debt helps only because the government lets you deduct interest. WACC folds that tax saving into a lower discount rate. APV values the business as if it had no debt, then adds the tax saving as its own line. Same idea, two bookkeeping methods.</div>
${fig("u11_apv", "APV stacks the pieces: the all-equity value, plus the PV of the tax shields, plus anything else financing changes.")}
<p>Think of buying a rental house with a mortgage whose interest is deductible. You could value the house as if you paid cash, then add the value of the tax deductions (APV). Or you could use a blended, lower "cost of money" that already reflects the deduction (WACC).</p>` },
  insert: [
    { after: 2, h: "Walkthrough: APV Example 2 from class", html: `
<ol class="steps">
<li><b>Base case at r<sub>A</sub> = 12%:</b> unlevered CFs 400, 500, 2,000, 2,000 (net of the upfront cost) give PV 3,050.34.</li>
<li><b>Debt:</b> borrow 1,500 at 8% for years 3–4 only. Interest 120 a year.</li>
<li><b>Tax shield:</b> 0.34 × 120 = 40.8 in years 3 and 4. Zero in years 1–2: no debt yet.</li>
<li><b>Discount the shields at r<sub>D</sub> = 8%</b> (fixed debt): 40.8/1.08³ + 40.8/1.08⁴ = 62.38.</li>
<li><b>APV</b> = 3,050.34 + 62.38 = <b>3,112.71</b>.</li>
</ol>` }
  ],
  confusions: [
    { q: "\"Do I use the comparable's D/E or mine?\"", a: "Unlever at the comparable's D/E (strip out its financing). Relever at the project's target D/E." },
    { q: "\"WACC is lower than r_A, so debt is cheaper, so more debt is better?\"", a: "No. Without taxes, cheaper debt is exactly offset by riskier equity, so WACC = r_A. The only gain is the tax shield, and trade-off costs limit it." },
    { q: "\"Do I discount the base case at WACC in APV?\"", a: "Never. The base case is all-equity, so use r_A. Using WACC would count the tax shield twice." },
    { q: "\"Which unlevering formula?\"", a: "If the question doesn't mention taxes in the levering (like practice final 1A), use β_A = β_E × E/V. With taxes, use β_E/[1 + (1 − t)D/E]. Say which one you used." }
  ],
  quiz: [
    { q: "In APV, the base case cash flows are discounted at…", c: ["WACC", "r_A", "r_D", "r_E"], a: 1, why: "The base case is all-equity; the financing goes in separately." },
    { q: "Interest tax shield for D = $60M at 6%, t = 25%?", c: ["$3.6M", "$0.9M", "$15M", "$1.5M"], a: 1, why: "0.25 × 0.06 × 60 = 0.9." }
  ]
};

window.EXTRA.u12 = {
  intro: { h: "Start here: when the loan comes due matters", html: `
<div class="bigidea"><b>Big idea.</b> Short-term debt keeps lenders close: they reprice often, which disciplines the firm. But it has to be refinanced, and if the market won't refinance it, a solvent firm can still die.</div>
<p>It's like financing a 30-year house with a 1-year loan you must renew every year. Fine while banks are happy; fatal the year they aren't.</p>` },
  confusions: [
    { q: "\"Short-term debt is always riskier, right?\"", a: "It carries rollover risk, but it also reduces debt overhang and risk shifting, and good-news firms prefer it. The deck's point is matching maturities to assets." },
    { q: "\"SVB had bad loans?\"", a: "No. Credit risk was low. The problem was long bonds funded with uninsured deposits that could leave overnight: a maturity mismatch." }
  ]
};

window.EXTRA.u13 = {
  intro: { h: "Start here: leasing is borrowing in disguise", html: `
<div class="bigidea"><b>Big idea.</b> Leasing means you skip the purchase price today but give up the depreciation deductions and the salvage, and you pay rent. Compare those flows at the after-tax borrowing rate. Leasing only beats buying when someone else can use the tax breaks better than you.</div>
${fig("u13_lease", "Lease vs buy from the lessee's side: save the price today, give up shields and salvage, pay after-tax rent.")}` },
  insert: [
    { after: 1, h: "Walkthrough: practice final 1B", html: `
<ol class="steps">
<li><b>Lost shields:</b> depreciation 120,000/3 = 40,000 a year × 30% = 12,000 a year. PV at 5%: 12,000 × 2.7232 = 32,678.</li>
<li><b>What leasing must cost to break even:</b> 120,000 − 32,678 = 87,322 (no salvage here).</li>
<li><b>Spread it over 3 years:</b> 87,322 / 2.7232 = 32,066 a year <i>after tax</i>.</li>
<li><b>Pre-tax:</b> 32,066 / (1 − 0.3) = <b>45,808</b>.</li>
<li><b>Decision:</b> the quote of 44,000 is below 45,808, so lease. NPV = 120,000 − 32,678 − 44,000 × 0.7 × 2.7232 = +3,447.</li>
</ol>` }
  ],
  confusions: [
    { q: "\"Is the break-even payment pre-tax or after-tax?\"", a: "You solve for the after-tax amount, then divide by (1 − t). The exam asks for the pre-tax payment." },
    { q: "\"Why not include interest in the lease cash flows?\"", a: "The after-tax discount rate already accounts for the interest you'd pay if you borrowed to buy." },
    { q: "\"Who gets the depreciation in an operating lease?\"", a: "The lessor, which owns the asset for tax purposes. That's the tax benefit it can share through lower rent." }
  ]
};

window.EXTRA.u14 = {
  intro: { h: "Start here: a convertible is two things glued together", html: `
<div class="bigidea"><b>Big idea.</b> A convertible = a normal bond + the right to swap it for stock. Price each piece, then add. A warrant is a call the firm writes on itself, so exercising it creates new shares and dilutes the payoff.</div>
${fig("u14_conv", "Convertible payoff at maturity: the bond floor, plus the stock value once conversion beats the bond.")}` },
  insert: [
    { after: 1, h: "Walkthrough: practice final Q4", html: `
<ol class="steps">
<li><b>Straight debt:</b> $1,030 in a year × 0.9524 = <b>980.95</b>.</li>
<li><b>Up state:</b> 25 × $52 = 1,300 > 1,030, so convert. Option payoff = 270.</li>
<li><b>Down state:</b> 25 × $32 = 800 < 1,030, so keep the bond. Option payoff = 0.</li>
<li><b>q</b> = (1.05 − 0.8)/(1.3 − 0.8) = 0.5.</li>
<li><b>Option</b> = 0.5 × 270 × 0.9524 = 128.57. <b>Total</b> = 1,109.52. Check: [0.5 × 1,300 + 0.5 × 1,030] × 0.9524 = 1,109.52 ✓.</li>
<li><b>Warrants:</b> 500,000 new on 2M shares → q = 0.25. Call with K = 45: 0.5 × 7 × 0.9524 = 3.33. Warrant = 3.33/1.25 = <b>2.67</b>.</li>
</ol>` }
  ],
  confusions: [
    { q: "\"In the down state, is the convertible worth 0?\"", a: "No, the holder keeps the bond (face + coupon). Only the option part is worth 0." },
    { q: "\"The q in q = (1 + r_f − d)/(u − d) and the q in 1/(1 + q) are the same?\"", a: "No. The first is the risk-neutral probability; the second is new shares ÷ old shares for dilution. Label them differently on the exam." },
    { q: "\"Convertibles are cheap financing because the coupon is low?\"", a: "That's the free-lunch fallacy. The low coupon is payment for the option you sold." }
  ]
};

window.EXTRA.u15 = {
  intro: { h: "Start here: payout moves cash, it doesn't make it", html: `
<div class="bigidea"><b>Big idea.</b> Paying a dividend is moving money from the firm's pocket to the shareholder's pocket. In a perfect world that changes nothing. It matters only because of frictions: taxes, managers wasting cash, signals, and the cost of raising money again.</div>
<p>It's like taking $20 out of your left pocket and putting it in your right. You aren't richer, unless one pocket is taxed.</p>` },
  insert: [
    { after: 2, h: "Walkthrough: the EPS trap (a classic interview question)", html: `
${fig("u15_eps", "A debt-funded buyback raises EPS, but the P/E falls by the same proportion, so the price doesn't move.")}
<ol class="steps">
<li><b>All-equity:</b> EBIT 500, 100 shares, EPS $5. r<sub>E</sub> = r<sub>A</sub> = 20%, so P/E = 1/0.20 = 5 and the price is $25.</li>
<li><b>Borrow 1,250 at 10% and buy back 50 shares.</b> Net income = 500 − 125 = 375 over 50 shares: EPS <b>$7.50</b>.</li>
<li><b>Wrong:</b> keep P/E at 5 → $37.50. "EPS went up, so the price went up."</li>
<li><b>Right:</b> leverage makes equity riskier. r<sub>E</sub> = 20% + (1,250/1,250)(20% − 10%) = 30%, so P/E = 3.33 and the price = 7.50 × 3.33 = <b>$25</b>. Unchanged (no taxes).</li>
</ol>` }
  ],
  confusions: [
    { q: "\"Under MM is the dividend worthless?\"", a: "It's not worthless; it's just not extra. You get $1 of cash and your share falls by $1." },
    { q: "\"Do new shares to fund a dividend sell at the old price?\"", a: "No, at the ex-dividend price, after the cash has left the firm." },
    { q: "\"Higher EPS means a higher stock price?\"", a: "Not if risk rises too. A debt-funded buyback raises EPS and r_E together." }
  ],
  quiz: [
    { q: "All-equity firm: EBIT $600/yr forever, 200 shares, r_A = 12%, no taxes. It borrows $2,000 at 6% to buy back shares. What is the new share price?", c: ["$25", "$30", "$33.33", "$20"], a: 0, why: "V = 600/0.12 = 5,000 → $25; buy 80 shares; NI 480 over 120 shares; r_E = 12% + (2,000/3,000)(6%) = 16%; E = 480/0.16 = 3,000 → $25." }
  ]
};
