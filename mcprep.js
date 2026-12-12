/* Finish Line · Management Control (AF01), sessions 1–5.
   Exercise types (generated numbers, course cases, banks), true/false drill, key-messages reference.
   Sources: AF01 syllabus 2025-26, key-message sheets S1a–S3/4, slides S2 and S3–5,
   Zarlowski et al. (2022) ch. 1, 3, 7, 8, Ecomove case + official solution, Air Utopia case. */
(function(){
var KEY = "mcprep1";
function L(){ try{ return JSON.parse(localStorage.getItem(KEY)) || {log:{}, cur:{}, tf:null, sh:{}}; }catch(e){ return {log:{}, cur:{}, tf:null, sh:{}}; } }
var S = L();
function save(){ try{ localStorage.setItem(KEY, JSON.stringify(S)); }catch(e){} }
function esc(t){ return String(t==null?"":t).replace(/[&<>"]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c];}); }
function rich(t){ return esc(t).replace(/\*\*(.+?)\*\*/g,"<b>$1</b>"); }
function today(){ var d = new Date(); return d.getFullYear()+"-"+(d.getMonth()+1)+"-"+d.getDate(); }
function rng(seed){ var s = seed>>>0; return function(){ s = (s + 0x6D2B79F5)>>>0; var t = s; t = Math.imul(t ^ t>>>15, t|1); t ^= t + Math.imul(t ^ t>>>7, t|61); return ((t ^ t>>>14)>>>0)/4294967296; }; }
function mk(R){ return {i:function(a,b){ return a + Math.floor(R()*(b-a+1)); }, p:function(a){ return a[Math.floor(R()*a.length)]; }, sh:function(a){ a = a.slice(); for(var i=a.length-1;i>0;i--){ var j = Math.floor(R()*(i+1)), x = a[i]; a[i] = a[j]; a[j] = x; } return a; }}; }
function f(x, d){ if(d===undefined) d = 1; var s = (Math.round(x*Math.pow(10,d))/Math.pow(10,d)).toFixed(d), p = s.split("."); p[0] = p[0].replace(/\B(?=(\d{3})+(?!\d))/g, ","); return p.join("."); }
function tb(h, rows){ return '<div class="dpt mcl"><table><thead><tr>'+h.map(function(x){return '<th>'+x+'</th>';}).join("")+'</tr></thead><tbody>'+rows.map(function(r){ return '<tr>'+r.map(function(c,i){ return i?'<td>'+c+'</td>':'<th>'+c+'</th>'; }).join("")+'</tr>'; }).join("")+'</tbody></table></div>'; }
function norm(v){ v = String(v==null?"":v).replace(/[€%\s]/g,"").replace(/[−–]/g,"-"); if(/^-?\d{1,3}(,\d{3})+(\.\d+)?$/.test(v)) v = v.replace(/,/g,""); else v = v.replace(",","."); return v; }

/* ---------- visuals ---------- */
var DIAG = {
 cycle:'<svg viewBox="0 0 340 135" class="mcsvg"><rect x="5" y="40" width="90" height="40" rx="8" class="mcb"/><text x="50" y="64" class="mct">Planning</text><rect x="125" y="40" width="90" height="40" rx="8" class="mcb"/><text x="170" y="64" class="mct">Action</text><rect x="245" y="40" width="90" height="40" rx="8" class="mcb"/><text x="290" y="58" class="mct">Results</text><text x="290" y="72" class="mct">analysis</text><path d="M95 60h28M215 60h28" class="mca"/><path d="M290 82 C290 115 50 115 50 82" class="mca" fill="none"/><text x="170" y="130" class="mcs">regulation (feedback) · learning (update the model)</text><text x="170" y="22" class="mcs">measurement systems (indicators) structure both phases</text></svg>',
 rc:'<div class="dpt mcl"><table><thead><tr><th>Centre</th><th>Costs</th><th>Revenues</th><th>Assets</th><th>Indicator</th></tr></thead><tbody><tr><th>Cost</th><td>✔</td><td>✘</td><td>✘</td><td>Costs vs budget</td></tr><tr><th>Revenue</th><td>✘*</td><td>✔</td><td>✘</td><td>Sales</td></tr><tr><th>Profit</th><td>✔</td><td>✔</td><td>✘</td><td>Profit</td></tr><tr><th>Investment</th><td>✔</td><td>✔</td><td>✔</td><td>ROCE, EVA</td></tr></tbody></table><p class="note">* not the cost of the products and services sold. Controllability principle: span of accountability = span of control.</p></div>',
 dupont:'<svg viewBox="0 0 340 130" class="mcsvg"><rect x="110" y="5" width="120" height="34" rx="8" class="mcb"/><text x="170" y="27" class="mct">ROCE</text><rect x="5" y="85" width="150" height="40" rx="8" class="mcb"/><text x="80" y="103" class="mct">Operating margin</text><text x="80" y="118" class="mcs">operating profit ÷ sales</text><rect x="185" y="85" width="150" height="40" rx="8" class="mcb"/><text x="260" y="103" class="mct">Asset turnover</text><text x="260" y="118" class="mcs">sales ÷ capital employed</text><path d="M150 39 L80 85 M190 39 L260 85" class="mca"/><text x="170" y="70" class="mct">×</text></svg>',
 ovar:'<div class="dpt mcl"><table><thead><tr><th></th><th>O1</th><th>O2</th><th>O3</th></tr></thead><tbody><tr><th>CPV 1</th><td>×</td><td>×</td><td></td></tr><tr><th>CPV 2</th><td>×</td><td></td><td></td></tr><tr><th>CPV 3</th><td></td><td>×</td><td>×</td></tr><tr><th>CPV 4</th><td></td><td></td><td>×</td></tr><tr><th>CPV 5</th><td>×</td><td></td><td>×</td></tr></tbody></table><p class="note">Objectives = where we want to go (goals). CPVs = how we get there (lines of action). A cross = a cause-and-effect link. Aim for 2–3 times as many CPVs as objectives.</p></div>',
 kpi:'<div class="mcq4"><div><b>Validity</b><span>measures what it claims to</span></div><div><b>Reliability</b><span>small margin of error</span></div><div><b>Ease of implementation</b><span>cheap, on time, easy to read</span></div><div><b>Relevance</b><span>fits the intended use</span></div></div>',
 use:'<div class="mcq4" style="grid-template-columns:1fr 1fr"><div><b>Performance boosting</b><span>few priorities · selective model · changes often · followed directly by managers</span></div><div><b>Monitoring</b><span>more indicators · balanced · recurrent · targets set in advance · only abnormal gaps reach managers · controllers involved</span></div></div>',
 model:'<svg viewBox="0 0 340 110" class="mcsvg"><rect x="5" y="10" width="100" height="36" rx="8" class="mcb"/><text x="55" y="32" class="mct">Stakeholders</text><rect x="120" y="10" width="100" height="36" rx="8" class="mcb"/><text x="170" y="32" class="mct">Goals</text><rect x="235" y="10" width="100" height="36" rx="8" class="mcb"/><text x="285" y="32" class="mct">Objectives</text><rect x="120" y="66" width="100" height="36" rx="8" class="mcb"/><text x="170" y="88" class="mct">Lines of action</text><rect x="235" y="66" width="100" height="36" rx="8" class="mcb"/><text x="285" y="88" class="mct">KPIs + targets</text><path d="M105 28h13M220 28h13M170 46v18M220 84h13M285 46v18" class="mca"/></svg>'
};

/* ---------- exercise types ---------- */
var T = {}, ORDER = [];
function def(id, o){ o.id = id; T[id] = o; ORDER.push(id); }

/* 1 · Responsibility centres (generated) */
var UNITS = [
 ["a regional sales agency of a machinery maker","sells","agency"],["a factory of a furniture group","produces","factory"],["the IT department of an insurer","runs systems for","department"],
 ["a hotel in a hotel chain","runs","hotel"],["a country subsidiary of a cosmetics group","manages","subsidiary"],["the maintenance workshop of a railway","repairs trains for","workshop"],
 ["a franchise store network unit of a sports retailer","sells","unit"],["the R&amp;D lab of a pharma group","develops products for","lab"]];
var LEV = {
 c:["decides staffing levels and spending on supplies","negotiates its own maintenance and energy contracts","chooses how to organise production shifts"],
 r:["sets local discounts within a range","chooses which customers to prospect and how hard","decides local promotions"],
 a:["decides on new equipment investments and inventory levels","can open or close sites and set customer payment terms","manages its own working capital and capital spending"]};
var NOT = {c:"Costs of products/services it sells are set centrally.", r:"Prices and customers are decided by headquarters.", a:"All investment and working-capital decisions are taken by headquarters."};
function rcGen(m){
 var U = m.p(UNITS), type = m.p(["cost","revenue","profit","investment"]), have = {cost:["c"], revenue:["r"], profit:["c","r"], investment:["c","r","a"]}[type];
 var txt = 'The manager of '+U[0]+' '+have.map(function(k){ return m.p(LEV[k]); }).join("; ")+'. '+["c","r","a"].filter(function(k){ return have.indexOf(k)<0; }).map(function(k){ return NOT[k]; }).join(" ");
 var ind = {cost:"Actual costs vs budgeted or standard costs", revenue:"Sales (revenue) vs target", profit:"Profit or contribution (revenues − controllable costs)", investment:"Return on investment (ROCE, ROI) or EVA"};
 var types = ["Cost centre","Revenue centre","Profit centre","Investment centre"], ti = ["cost","revenue","profit","investment"].indexOf(type);
 var opts = m.sh(["cost","revenue","profit","investment"]);
 return {story:txt, parts:[
  {q:"What type of responsibility centre is it?", ch:types, a:ti},
  {q:"Which performance indicator respects the controllability principle?", ch:opts.map(function(k){ return ind[k]; }), a:opts.indexOf(type)}],
  sol:'<p>The manager controls <b>'+have.map(function(k){ return {c:"costs",r:"revenues",a:"assets"}[k]; }).join(", ")+'</b> only → <b>'+types[ti]+'</b>. Controllability principle: the span of accountability (the indicator) must match the span of control, so the indicator is <b>'+ind[type].toLowerCase()+'</b>.</p><p class="note">In a real case, look for nuances: partial control (e.g. only some costs, or only receivables and inventory among assets) means adjusting the "typical" indicator, as in Ecomove.</p>'};
}
def("rc", {pts:"S1b · midterm and final staple", title:"Responsibility centre type and its indicator", diag:"rc", gen:rcGen});

/* 2 · Financial indicators (generated) */
function finGen(m){
 var S0 = m.i(40,160)*1e6, mg = m.i(6,15)/100, OP = S0*mg, t = m.p([0.25,0.3]), NFA = Math.round(S0*m.i(35,70)/100/1e5)*1e5, WCR = Math.round(S0*m.i(8,20)/100/1e5)*1e5, CE = NFA+WCR,
     eq = m.i(50,70)/100, E = Math.round(CE*eq/1e5)*1e5, D = CE-E, i = m.i(4,6)/100, ke = m.i(8,11)/100,
     NOPAT = OP*(1-t), NI = (OP - i*D)*(1-t), k = E/CE*ke + D/CE*i*(1-t), EVA = NOPAT - k*CE, M = function(x){ return f(x/1e6,2); };
 var data = tb(["Item","€m"],[["Sales",M(S0)],["Operating profit (EBIT)",M(OP)],["Net fixed assets",M(NFA)],["Working capital requirement",M(WCR)],["Equity",M(E)],["Net financial debt",M(D)],["Interest rate on debt (before tax)",f(i*100,1)+"%"],["Corporate tax rate",f(t*100,0)+"%"],["Cost of equity",f(ke*100,1)+"%"]]);
 return {story:'A business unit reports the following. Net income = (operating profit − interest) × (1 − tax rate).'+data, parts:[
  {q:"Operating profit margin (%)", a:OP/S0*100, tol:0.1},
  {q:"NOPAT (€m)", a:NOPAT/1e6, tol:0.02},
  {q:"Capital employed (€m)", a:CE/1e6, tol:0.02},
  {q:"ROCE = NOPAT ÷ capital employed (%)", a:NOPAT/CE*100, tol:0.1},
  {q:"Asset turnover = sales ÷ capital employed (×)", a:S0/CE, tol:0.02},
  {q:"ROE = net income ÷ equity (%)", a:NI/E*100, tol:0.1},
  {q:"Cost of capital k (WACC, debt after tax) (%)", a:k*100, tol:0.05},
  {q:"EVA = NOPAT − k × capital employed (€m)", a:EVA/1e6, tol:0.03}],
  sol:'<p>Margin = '+M(OP)+' ÷ '+M(S0)+' = <b>'+f(OP/S0*100,2)+'%</b> · NOPAT = '+M(OP)+' × (1 − '+t+') = <b>'+M(NOPAT)+'</b> · CE = NFA + WCR = '+M(NFA)+' + '+M(WCR)+' = <b>'+M(CE)+'</b> (= equity + net debt).</p>'+
   '<p>ROCE = '+M(NOPAT)+' ÷ '+M(CE)+' = <b>'+f(NOPAT/CE*100,2)+'%</b>. DuPont check: net operating margin '+f(NOPAT/S0*100,2)+'% × turnover '+f(S0/CE,2)+' = '+f(NOPAT/S0*S0/CE*100,2)+'%.</p>'+
   '<p>Net income = ('+M(OP)+' − '+f(i*100,1)+'% × '+M(D)+') × (1 − '+t+') = '+M(NI)+' → ROE = <b>'+f(NI/E*100,2)+'%</b>.</p>'+
   '<p>k = '+f(E/CE*100,1)+'% × '+f(ke*100,1)+'% + '+f(D/CE*100,1)+'% × '+f(i*100,1)+'% × (1 − '+t+') = <b>'+f(k*100,2)+'%</b> · EVA = '+M(NOPAT)+' − '+f(k*100,2)+'% × '+M(CE)+' = <b>'+M(EVA)+'</b> → '+(EVA>0?'value <b>created</b>: the unit earns more than the cost of all the capital it uses.':'value <b>destroyed</b>: profit does not cover the cost of the capital used, even though profit is positive.')+'</p>'};
}
def("fin", {pts:"S1c · calculation", title:"Financial indicators: margin, NOPAT, ROCE, DuPont, ROE, EVA", diag:"dupont", gen:finGen});

/* banks: multiple-choice items {q, ch, a, why} */
function bankGen(bank){ return function(m){ var it = m.p(bank); return {story:"", parts:[{q:it.q, ch:it.ch, a:it.a}], sol:'<p>'+rich(it.why)+'</p>'}; }; }

var FINLIM = [
 {q:"A business-unit manager is assessed on ROCE. She postpones replacing fully depreciated machines, so capital employed stays low and ROCE rises. Which limitation of financial indicators does this show?", ch:["Ratio formalism and asset valuation in the denominator bias decisions","They are expensive to compute","They are not reliable because they rest on accounting data","They cannot be aggregated"], a:0, why:"Old assets valued at low net book value make ROCE look better; managers have an incentive to keep capital employed low (sell or not replace assets) rather than improve operations (Ch. 3, KM 3.9)."},
 {q:"Sales fell 8% this quarter. The profit figure shows the fall but not why. Which limitation is this?", ch:["Financial indicators are too concise: they don't show the causes of gaps, so they guide corrective action poorly","They focus on long-term results","They are unreliable","They cover too many dimensions"], a:0, why:"Key message 2a.6: as concise measures, financial indicators don't explain causes, so they give little guidance on corrective actions."},
 {q:"A manager cuts training and maintenance to hit this year's profit target. Which limitation of financial indicators does this illustrate?", ch:["Short-term bias","Poor reliability","High cost","Lack of comparability"], a:0, why:"KM 2a.7: financial indicators risk focusing managers on short-term results at the expense of medium- and long-term performance."},
 {q:"A hospital measures its performance only with its operating surplus. Why is this problematic?", ch:["Financial indicators give a partial, possibly inappropriate view when goals are mainly non-financial","Operating surplus can't be computed for hospitals","Financial indicators are too expensive","They can't be compared over time"], a:0, why:"KM 2a.5: financial-only systems measure financial aspects alone, which is very partial for organisations whose main goals (patient care, access) are non-financial."},
 {q:"Which is an ADVANTAGE of financial indicators?", ch:["Concise, relatively reliable, easy to aggregate and compare, cheap to compute","They predict future performance well","They explain the causes of deviations","They reflect all stakeholders' expectations"], a:0, why:"KM 2a.1–4: concise, reliable (accounting-based), aggregable and comparable, inexpensive. The other options are their limitations."},
 {q:"Why are value-creation indicators like EVA more 'complete' than ROCE?", ch:["They take into account the cost of the capital (the risk borne by investors)","They use market values only","They are more reliable","They are simpler to compute"], a:0, why:"KM 1c.10: value-creation indicators compare performance with the return investors require for their risk. The trade-off (KM 1c.13): more validity, often less reliability."},
 {q:"A listed firm's MVA fell sharply in a market crash although its operations were unchanged. What does this show?", ch:["Market-based indicators also reflect investors' macro and sector expectations, not only the firm's performance","MVA is a cost indicator","MVA measures the cost of capital","The firm destroyed value through bad operations"], a:0, why:"KM 1c.11: market values depend on investors' expectations at macro and sector level, so market-based indicators must be interpreted with caution."}
];
def("finlim", {pts:"S2a · theory applied", title:"Advantages and limits of financial indicators (situations)", diag:"dupont", gen:bankGen(FINLIM)});

var FORM = [
 {q:"\"Passenger safety\" for a railway company is a…", ch:["Goal","Objective","Critical performance variable","Lag indicator"], a:0, why:"A goal is qualitative: an area management seeks to achieve. The objective translates it into a result to reach (e.g. zero serious accidents on the network in 2026)."},
 {q:"\"Achieve zero serious accidents on the high-speed network in 2026\" is a…", ch:["Objective","Goal","Lead indicator","Line of action"], a:0, why:"An objective is the operational translation of a goal into a result to achieve: targetable, with a date or value."},
 {q:"\"Renew by end-2026 50% of the tracks that needed more than 5 exceptional maintenance operations this year\" translates a…", ch:["Line of action (CPV)","Goal","Stakeholder expectation","Lag indicator"], a:0, why:"It translates a line of action (network maintenance) into an objective: how to reach the safety goal."},
 {q:"\"Be more innovative\" is a poor objective because…", ch:["It is not targetable or precise: no measure, date or progress","It has no verb","It is a CPV","It is a lag indicator"], a:0, why:"Objectives must be targetable, indicate a result with a verb, incorporate progress and be understood the same way by everyone. Better: \"Move up 5 places in the Forbes ranking of most innovative companies\"."},
 {q:"Objective: increase turnover. Which is a LEAD (action) indicator?", ch:["Number of customer visits by salespeople","Change in total turnover","Net income","Turnover per salesperson"], a:0, why:"Lead indicators measure the levers (visits, conversion rate); lag indicators measure the result (turnover). Turnover per salesperson is the result indicator for the sales-team CPV."},
 {q:"CPV: \"energise the sales teams\". Which is its RESULT (lag) indicator?", ch:["Turnover achieved per salesperson","Number of visits","Training hours","Customer satisfaction"], a:0, why:"Textbook example (Ch. 8, 2.4.2): result indicator = turnover per salesperson; action indicators = number of visits and conversion rate."},
 {q:"\"Increase the proportion of new products (released in the last 6 months) within the total range\" is a well-formulated…", ch:["Critical performance variable","Goal","Stakeholder","Lag indicator only"], a:0, why:"The slide's example of a CPV: it quantifies a line of action, contains a verb and is precise."},
 {q:"In a volume strategy (1,000 units × €10 margin) vs a differentiation strategy (100 units × €100) with the same €10,000 profit objective, the lines of action…", ch:["Differ: sales dynamism and cost cutting vs quality, delivery times and services","Are the same, since the objective is the same","Only concern costs","Only concern prices"], a:0, why:"Session 2 slide: lines of action depend on the strategic positioning chosen, even with the same profit objective."},
 {q:"Which statement about a performance model is TRUE?", ch:["It is a partly subjective representation that depends on the actors and evolves through learning","It is objective and identical for all firms in a sector","It lists financial indicators only","It is built after choosing the KPIs"], a:0, why:"Session 2: a performance model is a representation, a (partly subjective) choice that depends on the actors involved and involves learning dynamics. It comes before the KPIs."}
];
def("form", {pts:"S2b–S3 · definitions applied", title:"Goal, objective, CPV, lead or lag indicator?", diag:"model", gen:bankGen(FORM)});

/* O/CPV consistency test (generated grids) */
var DEF = [
 ["An objective with no CPV (empty column)","Sign of a vague, indecisive strategy: nobody knows how the objective will be reached.", function(g){ g.forEach(function(r){ r[1] = 0; }); }],
 ["A CPV linked to no objective (empty row)","The action doesn't serve any priority objective: irrelevant, drop it or find its objective.", function(g){ g[2] = g[2].map(function(){ return 0; }); }],
 ["An objective with a single cross","Confusion between objective and CPV: either the objective is really a CPV, or its other CPVs were forgotten.", function(g){ g.forEach(function(r,i){ r[0] = i===0 ? 1 : 0; }); }],
 ["Diagonal crosses only (each CPV serves one objective)","Too narrow a view of causal links: transversal CPVs that serve several objectives are missing.", function(g){ g.forEach(function(r,i){ r.forEach(function(c,j){ r[j] = (j===i%3) ? 1 : 0; }); }); }],
 ["Two objectives with identical crosses","The objectives aren't independent: reaching one automatically reaches the other; one may really be a CPV, or a specific CPV is missing.", function(g){ g.forEach(function(r){ r[2] = r[1]; }); g[0][1] = g[0][2] = 1; }]];
function ovarGen(m){
 var g = [[1,1,0],[1,0,1],[0,1,1],[1,0,0],[0,1,1],[1,0,1]].map(function(r){ return r.slice(); }), d = m.p(DEF); d[2](g);
 var grid = '<div class="dpt mcl"><table><thead><tr><th></th><th>O1</th><th>O2</th><th>O3</th></tr></thead><tbody>'+g.map(function(r,i){ return '<tr><th>CPV '+(i+1)+'</th>'+r.map(function(c){ return '<td>'+(c?'×':'')+'</td>'; }).join("")+'</tr>'; }).join("")+'</tbody></table></div>';
 var opts = m.sh(DEF.map(function(x){ return x[0]; }));
 return {story:'An O/CPV framework from a management committee:'+grid, parts:[{q:"Which pitfall does this framework show?", ch:opts, a:opts.indexOf(d[0])}], sol:'<p><b>'+d[0]+'.</b> '+d[1]+'</p><p class="note">Other rules: about 2–3 times as many CPVs as objectives; too many CPVs on one objective = the objective is too broad; an imbalance in CPVs between objectives = poor choice of objectives or CPVs.</p>'};
}
def("ovar", {pts:"S3–4 · consistency test", title:"O/CPV framework: spot the pitfall", diag:"ovar", gen:ovarGen});

var QUAL = [
 {q:"A hotel measures 'customer satisfaction' by the number of complaints received at reception. Many unhappy guests never complain. Which quality is weak?", ch:["Validity","Reliability","Ease of implementation","Relevance"], a:0, why:"Validity: the measure doesn't accurately reflect the phenomenon (satisfaction). Silent unhappy guests aren't captured."},
 {q:"Store managers count footfall by hand on random days, and counts vary a lot between staff. Which quality is weak?", ch:["Reliability","Validity","Relevance","Ease of implementation"], a:0, why:"Reliability: the measurement has a large margin of error (results depend on who counts)."},
 {q:"A carbon-footprint KPI is accurate but takes four months and an external audit to produce, so managers see it long after decisions are made. Which quality is weak?", ch:["Ease of implementation","Validity","Reliability","None: it is accurate"], a:0, why:"Ease of implementation covers cost, timely delivery and readability. A late, costly indicator doesn't help decisions."},
 {q:"A 60-indicator monthly report designed for the board is used as the sales team's weekly boosting dashboard. Which principle is broken?", ch:["Relevance","Reliability","Validity","Controllability"], a:0, why:"Relevance: a measurement system must fit its intended use. Boosting needs a few priority indicators, not a full reporting pack."},
 {q:"Ecomove's agencies are judged on total sales although they now set discounts and payment terms. In terms of indicator quality, what's the main problem?", ch:["Validity with respect to the objective (and controllability): sales don't reflect the profitable growth sought","Reliability: sales figures are inaccurate","Ease of implementation: sales are hard to compute","Nothing: sales are a good indicator"], a:0, why:"Sales don't capture what the agencies now control (discounts, receivables, inventory) or the goal (profitable growth in SMEs), so the indicator lacks validity and breaks the controllability principle."},
 {q:"Which pair is the classic trade-off for financial indicators?", ch:["More comprehensive (valid) indicators are often less reliable","Reliable indicators are always invalid","Cheap indicators are always valid","Relevant indicators are always reliable"], a:0, why:"KM 1c.13: more comprehensive indicators (e.g. EVA with restatements and cost of capital) have greater validity but often pose reliability problems, so a compromise is needed."}
];
def("qual", {pts:"S1a, S3–5 · indicator qualities", title:"Which quality of the KPI is weak?", diag:"kpi", gen:bankGen(QUAL)});

var USE = [
 {q:"A new CEO picks 5 indicators linked to this year's priorities, reviews them personally every week and will change them next year. This is…", ch:["Performance boosting use","Monitoring use","External reporting","Learning loop"], a:0, why:"Boosting: few priorities, followed directly and systematically by managers, changing as priorities change."},
 {q:"Controllers track 40 indicators against pre-set values and only flag abnormal deviations to the director. This is…", ch:["Monitoring use","Performance boosting use","Strategy map","Responsibility accounting"], a:0, why:"Monitoring: more, balanced, recurrent indicators with pre-established values; management by exception; controllers heavily involved."},
 {q:"Which statement is TRUE?", ch:["Any indicator can be used for boosting, monitoring or reporting; use, not the indicator, decides","Financial indicators can only be used for monitoring","Boosting dashboards should cover all goals exhaustively","Separate dashboards always exist for each use"], a:0, why:"KM: any indicator can potentially serve any use; in practice one dashboard often serves several uses (boosting + reporting, or monitoring + reporting)."},
 {q:"Why should a dashboard include indicators for the lines of action (CPVs), not only for goals?", ch:["It gives a more balanced, longer-term and more operational view and anticipates results","Because goals can't be measured","To reduce the number of indicators","Because CPVs are financial"], a:0, why:"KM 3–4: indicators for goals and lines of action give a balanced, long-term, operational representation of performance."},
 {q:"What must come before choosing a dashboard's indicators?", ch:["Clarify the intended use, then build the performance model","Pick the 20 most common KPIs in the sector","Ask controllers which data are available","Choose the visual format"], a:0, why:"Slides 3–5: prerequisites are 1) clarify the use, 2) construct the performance model, 3) choose KPIs matching the model. A dashboard can't be built by listing indicators."}
];
def("use", {pts:"S3–4 · dashboards", title:"Boosting or monitoring? Dashboard design rules", diag:"use", gen:bankGen(USE)});

/* course cases (open, self-marked) */
var CASES = {
 eco1:{title:"Ecomove Part 1: responsibility centres before and after decentralisation", src:"Course case (Ecomove, ex-Applix) · official solution",
  text:'<p><b>Ecomove</b> rents and leases fleets of small electric utility vehicles to professional clients. To win SMEs (where it is almost absent), top management decentralises its sales network and gives agency managers more autonomy.</p><p><b>Before:</b> agencies sold the catalogue range to large clients; sales volumes and direct costs were forecast annually; no price negotiation (only catalogue volume discounts); payment terms set by HQ by customer segment (30–60 days); sourcing controlled by HQ. Bonus: 5% of sales above a threshold.</p><p><b>After:</b> agencies set local discounts (5–22% of catalogue price), negotiate payment terms (up to 60 days), may add compatible third-party services, manage their own inventory, have a promotional budget and almost full control of direct costs (changes need HQ approval). Production costs stay unknown to them. Invoicing, cash collection and financing stay at HQ, which bears all financial costs. New indicator: <b>contribution = sales − agency direct costs − promotional costs</b>. Bonus: 6% of contribution.</p>',
  qs:["What is the context?","Before: what type of responsibility centre were the agencies? Was the indicator coherent?","After: what type are they now? Is the indicator coherent?","What is going to happen?"],
  sol:'<p><b>1 Context:</b> strategic aim to enter the SME market, through decentralisation of decisions to the agencies → their span of control grows.</p><p><b>2 Before:</b> commercial responsibility, control over sales but not prices, no levers on costs, none on assets → <b>revenue centres</b>. Indicator = total sales → <b>coherent</b>. Non-financial indicators (volumes, customers prospected) could capture their controllability better.</p><p><b>3 After:</b> prices/discounts, payment terms, offer extension, inventory, promotion, direct costs → control over revenues and selling costs → <b>profit centres</b>, with two nuances: no control over production costs, and control over some short-term assets (inventory and receivables). Contribution is coherent with a profit centre, <b>but too rough</b>: it ignores items the agencies now control.</p><p><b>4 What will happen:</b> agencies will boost sales with big discounts, long payment terms and high stock, since none of these costs hits their contribution, while HQ bears the financing costs (see Part 2).</p>'},
 eco2:{title:"Ecomove Part 2: analyse the results and improve the system", src:"Course case (Ecomove) · official solution",
  text:'<p>A few months later: <b>turnover +15%</b> over two semesters, <b>receivables +20%</b>, <b>finance costs rose sharply</b>, and gross income (before finance costs) is expected to be <b>lower</b> than in previous semesters. The sales director fears agencies use pricing not only to win SMEs. Agency managers are very happy with the new system.</p>',
  qs:["How do you analyse these results?","Should the management control system be improved? Your proposals."],
  sol:'<p><b>Sales +15%:</b> (+) decentralisation worked; (−) but how? How much from SMEs, how much from Ecomove\'s own solutions vs third-party add-ons?</p><p><b>Finance costs up:</b> (+) partly linked to higher sales (more working capital); (−) but were the new levers used well? Inventory levels? Payment terms granted?</p><p><b>Operating income down:</b> (+) agencies are unlikely to neglect direct costs (it would cut their bonus); (−) but what average discount was granted? Discounts cut margins, and the contribution doesn\'t show production costs.</p><p><b>Improvements:</b> 1) better contribution: count only sales actually paid, and charge agencies the <b>finance cost of their inventory and receivables</b>; 2) complementary indicators: sales by client segment and product range, <b>DSO</b>, stock rotation (average discount too); 3) negotiated objectives on these indicators; 4) rework the bonus, e.g. split between SME sales growth and market share with large clients.</p><p><b>Lesson:</b> the measurement system strongly shapes managers\' behaviour, and indicators must be coherent with the company\'s strategy.</p>'},
 air:{title:"Air Utopia: from priorities to a performance model and an O/CPV framework", src:"Course case (Air Utopia, Part 1) · no official key: my worked answer",
  text:'<p><b>Air Utopia</b>, a privatised former national airline (200 aircraft, a hub at the capital\'s airport), has recovered after Covid: traffic back to 90% of 2019, net margin about 3%. But it emits 24 MtCO₂ a year (90%+ from kerosene), is ranked among the worst airlines for CO₂ reduction, faces greenwashing accusations and a minister threatening to ban short-haul flights with rail alternatives. New chairman Mr Hope wants: <b>−10% kerosene CO₂</b> over about three years (in line with its 10-year EU commitment); to <b>improve profitability</b> now to <b>reduce debt</b> later (repay the State-guaranteed loan within 6 years); to make the <b>hub more efficient</b> rather than bigger (connections often over 45 minutes); to <b>develop social networks</b> (marketing, reputation, customer service, where it lags); and a <b>savings plan</b> in ground handling and on-board services, outsourcing as much as possible.</p>',
  qs:["List Mr Hope's priorities.","Identify the stakeholders and their expectations.","Clarify the components of the strategy (business model / key success factors, positioning).","Build an O/CPV framework (3–4 objectives, 6–9 CPVs with crosses) and propose one lag and one lead KPI for one objective and one CPV.","Which points would you discuss with Mr Hope?"],
  sol:'<p><b>Priorities:</b> decarbonise (−10% kerosene CO₂), profitability now → debt reduction later, efficient (not bigger) hub, social networks, cost savings via outsourcing.</p><p><b>Stakeholders:</b> shareholders and lenders incl. the State (profitability, debt repayment); passengers (price, punctuality, short connections, service); employees (jobs, conditions: affected by outsourcing); society, NGOs, government and EU (emissions, climate law); the airport (operational partner).</p><p><b>Strategy:</b> traditional (network) airline: KSFs = hub efficiency, load factor, fleet use, global connectivity; positioning: differentiation on network and service, not lowest cost.</p>'+
   tb(["CPV ↓ / Objective →","Cut kerosene CO₂ 10% in 3 yrs","Raise net margin from 3% to X%","Restore credibility (reputation)"],[["Renew fleet with fuel-efficient aircraft","×","×",""],["Increase share of sustainable aviation fuel","×","","×"],["Cut connection times at the hub below 45 min","","×",""],["Close unprofitable routes with rail alternatives","×","×","×"],["Raise load factor","×","×",""],["Outsource ground handling where cheaper at equal quality","","×",""],["Build a social-media customer-service team","","","×"],["Publish verified emission data","","","×"]])+
   '<p><b>KPIs:</b> objective CO₂ → lag: tonnes of kerosene CO₂ vs baseline; lead: share of SAF in fuel used. CPV hub → lag: share of connections over 45 min; lead: average walking distance between gates used.</p><p><b>To discuss with Mr Hope:</b> 1) outsourcing and on-board savings may hurt service quality and the differentiated positioning, and employees; 2) "reduce debt" and "invest in efficient aircraft" compete for cash; 3) social networks only build credibility if emissions really fall (otherwise more greenwashing risk); 4) "profitability" must be targetable (from X% to Y% by a date).</p>'}
};
Object.keys(CASES).forEach(function(k){ def(k, {pts:k==="air"?"S2–4 · full modelling case":"S1b–S2 · course case", title:CASES[k].title, diag:k==="air"?"ovar":"rc", cs:k}); });

/* ---------- T/F drill (key messages) ---------- */
var TF = [
 ["Management control is mainly the job of the management controller.",0,"It is the responsibility of managers; the controller supports them as a business partner (KM 1a).",1],
 ["Management control is useful only in large, profit-seeking companies.",0,"SMEs and not-for-profit organisations are concerned too, with simpler systems and wider performance objectives (KM 1a).",1],
 ["The control cycle has an upstream planning phase and a downstream monitoring and analysis phase.",1,"Analysis feeds back into planning, hence a 'cycle' (KM 1a).",1],
 ["The two functions of the control cycle within an entity are regulation and learning.",1,"Regulation updates plans and targets; learning updates the performance dimensions behind the measurement system (KM 1a).",1],
 ["Management by exception means managers intervene only when results are favourable.",0,"Only unfavourable gaps between objectives and results trigger special attention (definition, KM 1a).",1],
 ["The fundamental qualities of a measurement are validity, reliability and ease of implementation; it must also respect relevance.",1,"KM 1a.",1],
 ["Reliability means the measure accurately reflects the phenomenon it is meant to capture.",0,"That is validity. Reliability = a limited margin of error.",1],
 ["Measurement systems are tailor-made for each organisation.",1,"They depend on its performance dimensions, which must be made explicit first (KM 1a).",1],
 ["Management accounting is used to analyse performance by legal entity.",0,"Management accounting analyses by business segment; financial accounting breaks performance down by legal entity (KM 1a).",1],
 ["A revenue centre can act on revenues but not on the cost of the products and services it sells, nor on assets.",1,"Definition (KM 1b).",1],
 ["A profit centre can act on costs, revenues and assets.",0,"That is an investment centre. A profit centre acts on costs and revenues, not on assets.",1],
 ["The controllability principle says the span of accountability should be adjusted to the span of control.",1,"Definition (KM 1b).",1],
 ["The four-type typology of responsibility centres usually reflects real decision-making power precisely.",0,"It is generally too coarse; control may be partial and centres hybrid, so indicators must be tailor-made (KM 1b.8–9).",1],
 ["Responsibility accounting measures responsibility centres' performance with financial measures.",1,"KM 1b.1.",1],
 ["'Quantitative indicator' and 'financial indicator' mean the same thing.",0,"Financial indicators are quantitative, but there are quantitative non-financial indicators (defects, satisfaction rate, absenteeism) (KM 1c.2).",1],
 ["EBITDA can be both a profitability indicator and a cash-flow indicator.",1,"The course lists it in both categories (KM 1c.4).",1],
 ["ROE is the operating return assessed from the managers' point of view.",0,"ROE is the shareholders' view; ROCE is the operating return from the managers' view (definition KM 1c).",1],
 ["The DuPont formula splits ROCE into operating profit margin and asset turnover.",1,"KM 1c.8: margin × sales ÷ capital employed.",1],
 ["Return-on-investment indicators give a more complete view than profitability indicators because they combine turnover, profit and capital.",1,"KM 1c.7.",1],
 ["EVA = NOPAT − cost of capital × capital employed.",1,"Ch. 3: k = WACC, the weighted cost of equity and after-tax debt.",1],
 ["A company with a positive accounting profit always creates value.",0,"Only if profit exceeds the cost of capital (positive EVA).",1],
 ["Market-based indicators such as MVA and TSR reflect only the firm's own performance.",0,"They also reflect investors' macro and sector expectations (KM 1c.11).",1],
 ["More comprehensive financial indicators have greater validity but often less reliability.",1,"KM 1c.13: a compromise between reliability and validity is needed.",1],
 ["Financial indicators are good at predicting future performance.",0,"They measure the consequences of past actions, so they predict poorly (KM 2a.8).",2],
 ["Financial indicators help identify the causes of deviations.",0,"They are too concise to show causes (KM 2a.6).",2],
 ["A goal and an objective are the same thing.",0,"A goal is qualitative (where we want to go); an objective translates it into a result to achieve (Session 2).",2],
 ["Goals can be reduced to profit or shareholder value.",0,"Stakeholders' expectations are diverse and may conflict; goals cannot be reduced to profit (Session 2).",2],
 ["Lines of action can also be translated into objectives.",1,"E.g. network maintenance at SNCF → renew 50% of the problem tracks by end-2026 (Session 2).",2],
 ["Lines of action refer to a cost/value pair.",1,"Session 2 slide: management control looks at costs and customer value, not only expenses and revenues.",2],
 ["Lines of action are independent of the firm's strategic positioning.",0,"A volume strategy and a differentiation strategy need different lines of action for the same profit (Session 2).",2],
 ["A dashboard can be built by listing all available indicators and choosing among them.",0,"A performance model must come first (KM 3–4).",3],
 ["Indicators for performance boosting are few, change often and are followed directly by managers.",1,"KM 3–4.",3],
 ["Monitoring dashboards contain fewer indicators than boosting dashboards.",0,"Monitoring needs more, more balanced indicators (KM 3–4).",3],
 ["In the OVAR method, 'O' stands for objectives, 'VA' for critical performance variables and 'R' for responsibilities.",1,"Fiol and Jordan's method (KM 3–4).",3],
 ["The OVAR method imposes predefined perspectives like the Balanced Scorecard.",0,"OVAR is more open; the BSC's strategy map uses four predefined perspectives (KM 3–4).",3],
 ["In the O/CPV framework there should be about 2 to 3 times as many CPVs as objectives.",1,"Ch. 8, 2.2.5.",3],
 ["An objective with only one cross suggests confusion between objective and CPV.",1,"Either the objective is a CPV, or its other CPVs were forgotten (Ch. 8).",3],
 ["A CPV not linked to any objective shows a vague strategy.",0,"A CPV without an objective is irrelevant (actions don't serve priorities). An objective without CPV shows a vague strategy.",3],
 ["Each objective and each CPV should have at least one KPI, ideally both a lag and a lead indicator.",1,"Slides 3–5 and KM 3–4.",3],
 ["A lag indicator measures the levers used to reach a result.",0,"That's a lead (action) indicator. Lag = result indicator.",3],
 ["To support decisions, a dashboard must deliver indicators quickly and in an easily readable form.",1,"KM 3–4: effectiveness, graphs and colour codes.",3],
 ["In practice, firms usually keep one separate dashboard for each type of use.",0,"Usually one dashboard serves several uses (boosting + reporting, or monitoring + reporting) (KM 3–4).",3]
];

/* ---------- key messages reference (open book) ---------- */
function km(){
 return '<a class="back" href="#mc">← Management Control</a><div class="stack"><h1>Key messages and definitions</h1><p class="lead">Sessions 1–5 on one page, to print if the final is open book (check). Sessions 6–8 (budgets, variance analysis) will be added when you send them.</p></div>'+
 '<div class="card mckm">'+DIAG.cycle+
 '<h4>S1a · Management control</h4><ul><li>A performance-steering process; the <b>managers\'</b> job, controller = business partner. Also SMEs and non-profits.</li><li><b>Cycle:</b> planning (objectives, action plans, resources) → action → results analysis (variances, corrective decisions, re-forecasts). Functions: <b>regulation</b> and <b>learning</b>.</li><li><b>Measurement qualities:</b> validity, reliability, ease of implementation + <b>relevance</b> (fit to use).</li><li>Make performance dimensions explicit first → tailor-made systems. Management accounting = by segment; financial accounting = by legal entity.</li><li><b>Autonomous control</b> (within a centre) vs control by hierarchy. <b>Management by exception:</b> only unfavourable gaps trigger attention.</li></ul>'+
 '<h4>S1b · Responsibility centres</h4>'+DIAG.rc+'<ul><li>Responsibility accounting: financial measures by centre; clarifies expected contribution (span of accountability) and local boundaries.</li><li>Typology often too coarse: partial control and <b>hybrid</b> centres → adjust the indicator (tailor-made).</li></ul>'+
 '<h4>S1c · Financial indicators</h4><ul><li><b>Activity:</b> turnover, growth. <b>Profitability:</b> net income, operating income, NOPAT = (1 − t) × operating profit, EBIT, EBITDA, margins. <b>Return:</b> ROE = NI ÷ equity (shareholders), ROCE = NOPAT ÷ capital employed (managers). <b>Value creation:</b> MVA = market value − capital employed, TSR, EVA = NOPAT − k × CE. <b>Cash:</b> EBITDA, operating cash flow, NCF.</li><li>Capital employed = net fixed assets + WCR = equity + net financial debt. k = WACC with debt cost after tax (e.g. 0.6 × 8% + 0.4 × 5% × (1 − 35%) = 6.1%).</li><li>DuPont: ROCE = margin × asset turnover. Ratios more comparable than amounts. ROI ratios can bias decisions (old cheap assets, selling assets).</li><li>More complete = more valid but less reliable. Market values reflect macro and sector expectations.</li></ul>'+
 '<h4>S2a · Financial indicators: pros and cons</h4><ul><li><b>Pros:</b> concise, reliable (accounting), aggregable and comparable, cheap.</li><li><b>Cons:</b> partial (financial only, shareholder view), don\'t show causes, short-term bias, poor predictors.</li></ul>'+
 '<h4>S2b · Defining and modelling performance</h4>'+DIAG.model+'<ul><li><b>Performance model</b> = goals + lines of action + cause-and-effect links. Goal (qualitative) ≠ objective (operational, targetable).</li><li>Goals come from stakeholders\' expectations (shareholders, customers, employees, society…), which vary by organisation, sector, moment and managerial choice, and may conflict.</li><li>Lines of action = how to reach goals (cost/value pair); they depend on KSFs, strategic positioning (Porter) and cyclical priorities. The model is a partly subjective representation that evolves.</li></ul>'+
 '<h4>S3–5 · Dashboards and KPIs</h4>'+DIAG.use+'<ul><li>Dashboard = structured set of financial and non-financial KPIs. Expected: balanced, long-term, aligned with strategy, decision-friendly.</li><li>Steps: clarify use → build performance model (OVAR → O/CPV, or BSC strategy map) → choose KPIs.</li><li><b>Objectives:</b> targetable, verb + result, progress, precise. <b>CPVs:</b> lines of action, verb, precise.</li><li><b>Consistency test:</b> objective without CPV = vague strategy · CPV without objective = irrelevant · one cross = objective/CPV confusion · too many CPVs = objective too broad · diagonal = no transversal CPVs · identical columns = dependent objectives · 2–3× more CPVs than objectives.</li><li>≥ 1 KPI per objective and per CPV; lag (result) + lead (action) indicators; set targets. Strategy map vs O/CPV: both have two levels and causal links; BSC more structured (4 perspectives), OVAR more open.</li></ul>'+DIAG.kpi+'</div>';
}

/* ---------- views ---------- */
function status(id){ var L0 = S.log[id]||[], days = {}; L0.forEach(function(e){ if(e.ok) days[e.d] = 1; }); var n = Object.keys(days).length; return n>=2 ? "ready" : n===1 ? "one" : L0.length ? "tried" : "new"; }
var SLAB = {ready:"Exam-ready", one:"1 of 2 · do it again another day", tried:"Started", "new":"Not started"};
function cur(id){ var c = S.cur[id]; if(!c){ c = S.cur[id] = {seed:Math.floor(Math.random()*1e9), ans:{}, checked:false}; save(); } return c; }

function prep(){
 var rd = ORDER.filter(function(id){ return status(id)==="ready"; }).length;
 return '<a class="back" href="#mc">← Management Control</a><div class="stack"><h1>Exam prep · sessions 1–5</h1><p class="lead">'+rd+' of '+ORDER.length+' exercise types exam-ready (two correct answers on different days). Generated exercises give new numbers every time; course cases have the official solution.</p></div>'+
  ORDER.map(function(id){ var t = T[id], st = status(id); return '<a class="tile" href="#mc/x/'+id+'"><div class="row"><b>'+esc(t.title)+'</b><span class="pill'+(st==="ready"?' solid':'')+'">'+SLAB[st]+'</span></div><small>'+esc(t.pts)+(t.cs?' · '+esc(CASES[t.cs].src):'')+'</small></a>'; }).join("")+
  '<div class="card"><b>Not yet built:</b> sessions 6–8 (budgets, variance analysis with VMYP). Send the slides, cases and solutions to add them.</div>';
}
function exView(id){
 var t = T[id]; if(!t) return prep();
 var head = '<a class="back" href="#mc/prep">← Exam prep</a><div class="stack"><div class="lead" style="font-size:13px">'+esc(t.pts)+'</div><h1 style="font-size:22px">'+esc(t.title)+'</h1></div>'+(t.diag?'<div class="card">'+DIAG[t.diag]+'</div>':'');
 if(t.cs){ var C = CASES[t.cs], sh = S.sh[id];
  return head+'<div class="card"><div class="lead" style="font-size:13px">📎 '+esc(C.src)+'</div>'+C.text+'</div>'+
   C.qs.map(function(q,i){ return '<div class="card"><b>'+(i+1)+'. '+esc(q)+'</b><textarea class="kmta" rows="3" data-mct="'+id+'|'+i+'" placeholder="Your answer">'+esc((S.cur[id]&&S.cur[id].ans[i])||"")+'</textarea></div>'; }).join("")+
   (sh ? '<div class="card" style="border-color:var(--good)"><b>Solution</b>'+C.sol+'</div><div class="grid2"><button class="btn" data-mcself="'+id+'|1">I got the key points</button><button class="btn ghost" data-mcself="'+id+'|0">I missed some</button></div>'
       : '<button class="btn" data-mcshow="'+id+'">Show the solution</button>');
 }
 var c = cur(id), ex = t.gen(mk(rng(c.seed)));
 var body = (ex.story?'<div class="card">'+ex.story+'</div>':'')+ex.parts.map(function(p,k){
   var v = c.ans[k], ok = c.checked ? (p.ch ? +v===p.a : Math.abs(parseFloat(norm(v)) - p.a) <= (p.tol||0)+1e-9) : null;
   var inner = p.ch ? p.ch.map(function(o,i){ var st = ""; if(c.checked){ if(i===p.a) st=' style="border-color:var(--good);background:var(--good-bg)"'; else if(+v===i) st=' style="border-color:var(--warn);background:var(--warn-bg)"'; } else if(+v===i) st=' style="border-color:var(--ink)"';
       return '<button class="kmfbb"'+st+' data-mcc="'+id+'|'+k+'|'+i+'"'+(c.checked?' disabled':'')+'>'+String.fromCharCode(97+i)+') '+o+'</button>'; }).join("")
     : '<input class="kmta" inputmode="decimal" data-mci="'+id+'|'+k+'" value="'+esc(v||"")+'" placeholder="number"'+(c.checked?' readonly':'')+'>'+(c.checked?'<div class="note">'+(ok?'✔':'✘ answer: '+f(p.a,2))+'</div>':'');
   return '<div class="card"><b>'+(ex.parts.length>1?(k+1)+'. ':'')+esc(p.q)+'</b>'+inner+'</div>'; }).join("");
 var all = c.checked && ex.parts.every(function(p,k){ var v = c.ans[k]; return p.ch ? +v===p.a : Math.abs(parseFloat(norm(v)) - p.a) <= (p.tol||0)+1e-9; });
 return head+body+(c.checked ? '<div class="card" style="border-color:'+(all?'var(--good)':'var(--warn)')+'"><b>'+(all?'✔ All correct':'Not quite')+'</b>'+ex.sol+'</div><button class="btn" data-mcnew="'+id+'">New exercise</button>' : '<button class="btn" data-mccheck="'+id+'">Check</button>');
}
function tfView(){
 if(!S.tf || S.tf.i>=S.tf.order.length){ var miss = S.tf && S.tf.miss ? S.tf.miss : []; S.tf = {order:miss.concat(TF.map(function(x,k){return k;}).filter(function(k){ return miss.indexOf(k)<0; }).sort(function(){ return Math.random()-0.5; })), i:0, ok:0, n:0, miss:[]}; save(); }
 var x = TF[S.tf.order[S.tf.i]], a = S.tf.a;
 return '<a class="back" href="#mc">← Management Control</a><div class="stack"><h1>True or false · key messages</h1><p class="lead">'+(S.tf.i+1)+' of '+TF.length+' · '+S.tf.ok+' correct so far · missed ones come back first next round.</p></div>'+DIAG.cycle+
  '<div class="card"><div class="lead" style="font-size:12px">Session '+(x[3]===1?'1':x[3]===2?'2':'3–5')+'</div><p style="font-size:18px">'+esc(x[0])+'</p></div>'+
  (a===undefined ? '<div class="grid2"><button class="btn" data-mctf="1">True</button><button class="btn" data-mctf="0">False</button></div>'
   : '<div class="card" style="border-color:'+(a===x[1]?'var(--good)':'var(--warn)')+'"><b>'+(a===x[1]?'✔ Right':'✘ It\'s '+(x[1]?'true':'false'))+'.</b> '+esc(x[2])+'</div><button class="btn" data-mctfnext="1">Next</button>');
}
function overview(){
 return '<a class="back" href="#home">← All subjects</a><div class="stack"><h1>Management Control</h1><p class="lead">Final Thu 17 Dec, 10:00 (+30 min). The syllabus and course intro say the final is <b>open book</b> (documents and calculator; no phone or computer). Check this, since you noted closed book.</p></div>'+
  DIAG.cycle+'<a class="btn" href="#mc/prep">Exam prep · sessions 1–5</a><a class="btn ghost" href="#mc/tf">True/false on the key messages</a><a class="btn ghost" href="#mc/km">Key messages and definitions (print)</a>'+
  '<div class="card"><b>Still missing:</b> sessions 6–8 (budgets, VMYP variance analysis), the midterm and any past final.</div>';
}
function view(r){
 S = L(); var m;
 if(r==="mc/prep") return prep();
 if(r==="mc/tf") return tfView();
 if(r==="mc/km") return km();
 if((m = r.match(/^mc\/x\/([a-z0-9]+)$/))) return exView(m[1]);
 return overview();
}
var bound = false, last = "";
function after(r){
 if(r!==last){ window.scrollTo(0,0); last = r; }
 if(bound) return; bound = true;
 var app = document.getElementById("app");
 function re(){ save(); window.mcRender && window.mcRender(); }
 app.addEventListener("click", function(e){ var b = e.target.closest("[data-mcc],[data-mccheck],[data-mcnew],[data-mcshow],[data-mcself],[data-mctf],[data-mctfnext]"); if(!b) return; var d = b.dataset, p, c;
  if(d.mcc){ p = d.mcc.split("|"); cur(p[0]).ans[p[1]] = +p[2]; }
  else if(d.mccheck){ c = cur(d.mccheck); [].slice.call(document.querySelectorAll('[data-mci^="'+d.mccheck+'|"]')).forEach(function(i){ c.ans[i.dataset.mci.split("|")[1]] = i.value; });
   var t = T[d.mccheck], ex = t.gen(mk(rng(c.seed))), ok = ex.parts.every(function(pp,k){ var v = c.ans[k]; return pp.ch ? +v===pp.a : Math.abs(parseFloat(norm(v)) - pp.a) <= (pp.tol||0)+1e-9; });
   c.checked = true; (S.log[d.mccheck] = S.log[d.mccheck]||[]).push({d:today(), ok:ok}); }
  else if(d.mcnew){ S.cur[d.mcnew] = {seed:Math.floor(Math.random()*1e9), ans:{}, checked:false}; window.scrollTo(0,0); }
  else if(d.mcshow){ S.sh[d.mcshow] = 1; }
  else if(d.mcself){ p = d.mcself.split("|"); (S.log[p[0]] = S.log[p[0]]||[]).push({d:today(), ok:p[1]==="1"}); delete S.sh[p[0]]; }
  else if(d.mctf){ S.tf.a = +d.mctf; var x = TF[S.tf.order[S.tf.i]]; if(+d.mctf===x[1]) S.tf.ok++; else S.tf.miss.push(S.tf.order[S.tf.i]); }
  else if(d.mctfnext){ S.tf.i++; delete S.tf.a; }
  re(); });
 app.addEventListener("input", function(e){ var k = e.target.dataset && (e.target.dataset.mci || e.target.dataset.mct); if(!k) return; var p = k.split("|"); cur(p[0]).ans[p[1]] = e.target.value; save(); });
}
window.MCP = {view:view, after:after, T:T, TF:TF};
})();
